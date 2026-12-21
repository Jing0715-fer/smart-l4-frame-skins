import {
  Bookmark,
  Check,
  Download,
  Grid3X3,
  Heart,
  Image as ImageIcon,
  Layers,
  Moon,
  Palette,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Timer,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import {
  BACKGROUND_PRESETS,
  cloneDefaultAppearance,
  compressImageFileWithMeta,
  computeAdaptiveBackgroundStyle,
  getBackgroundPreset,
  getThemePreset,
  isSafeBackgroundUrl,
  isValidHexColor,
  THEME_PRESETS,
  type AppearanceConfig,
  type CanvasBackgroundScope,
  type CanvasGridStyle,
  type WallpaperSlideshowScope,
  type WallpaperToneMode,
} from './appearanceSkins.js'
import { getCharacterWallpaperMeta, inferWallpaperMetaFromPath } from './wallpaperMeta.js'
import type { JobFrameGalleryDialogHostProps } from './contract.js'
import {
  CHARACTER_ROSTER,
  CHARACTER_SERIES,
  CURATED_BUNDLES,
  exportSelectionJson,
  FINAL_MAP_THEMES,
  getCharacterById,
  getCharacterSeries,
  getJobFramePack,
  getSelectionAppearance,
  importSelectionJson,
  JOB_FRAME_PACKS,
  makeFinalStyleId,
  parseFinalStyleId,
  readFavoriteCharacterIds,
  resolveCharacterSlotVariant,
  resolveJobFrameVariant,
  selectionForPack,
  selectionFromCuratedBundle,
  selectionWithCharacterAllSlots,
  selectionWithCharacterFullBundle,
  stepCharacterWallpaper,
  toggleFavoriteCharacterId,
  unifiedPackIdOf,
  type CharacterFrameEntry,
  type CharacterSeriesId,
  type JobFramePackId,
  type JobFrameSelection,
  type JobFrameSlot,
} from './jobFrameSkins.js'
import './jobFrameGallery.css'

type GalleryTabId = 'frames' | 'theme' | 'background'
type GalleryApplyTarget = 'full-bundle' | 'all3' | 'latest' | 'best-res' | 'final-map'

const MAX_SEARCH_RESULTS = 18

function scaledCssInset(cssInset: string | null, scale: number): string | undefined {
  if (!cssInset) return undefined
  return cssInset
    .split(/\s+/)
    .map((token) => {
      const value = Number.parseFloat(token)
      return Number.isFinite(value) ? `${(value * scale).toFixed(1)}px` : token
    })
    .join(' ')
}

function MiniFrameBox({
  imageUrl,
  cssInset,
  cardWidth = 114,
  cardHeight = 84,
}: {
  imageUrl: string | null
  cssInset: string | null
  cardWidth?: number
  cardHeight?: number
}) {
  const hasFrame = Boolean(imageUrl && cssInset)
  const scale = cardWidth / 300
  const frameInset = scaledCssInset(cssInset, scale)

  return (
    <div className="jfg-mini-card-wrap" style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}>
      {hasFrame && imageUrl ? (
        <div
          className="jfg-mini-frame"
          style={{
            inset: frameInset,
            backgroundImage: 'none',
          }}
          aria-hidden="true"
        >
          <img
            src={imageUrl}
            alt=""
            className="jfg-mini-frame-img"
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : null}
      <div className={`jfg-mini-card${hasFrame ? ' has-frame' : ''}`} aria-hidden="true">
        <div className="jfg-mini-card-head">
          <span className="jfg-mini-card-id">job078</span>
          <span className="jfg-mini-card-pill">3D</span>
        </div>
        <div className="jfg-mini-card-media" />
        <div className="jfg-mini-card-foot">
          <span className="jfg-mini-card-bar" />
          <span className="jfg-mini-card-status" />
        </div>
      </div>
    </div>
  )
}

function MiniSlotPreview({
  selection,
  slot,
  cardWidth = 114,
  cardHeight = 84,
}: {
  selection: JobFrameSelection
  slot: JobFrameSlot
  cardWidth?: number
  cardHeight?: number
}) {
  const variant = resolveJobFrameVariant(selection, slot)
  return (
    <MiniFrameBox
      imageUrl={variant.imageUrl}
      cssInset={variant.cssInset}
      cardWidth={cardWidth}
      cardHeight={cardHeight}
    />
  )
}

const STANDARD_SLOTS: ReadonlyArray<{
  id: 'latest' | 'best-res' | 'both'
  label: string
  labelEn: string
  hint: string
  hintEn: string
}> = [
  { id: 'latest', label: 'Last Job', labelEn: 'Last Job', hint: '最新任务外框', hintEn: 'Latest job frame' },
  { id: 'best-res', label: '最高分辨率', labelEn: 'Best Resolution', hint: '最佳分辨率外框', hintEn: 'Best resolution frame' },
  { id: 'both', label: '双冠叠加', labelEn: 'Dual Crown', hint: '同时满足两项', hintEn: 'Both Last & Best' },
]

function matchesQuery(char: CharacterFrameEntry, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    char.name.toLowerCase().includes(q)
    || char.nameEn.toLowerCase().includes(q)
    || char.id.toLowerCase().includes(q)
    || char.series.toLowerCase().includes(q)
  )
}

export function jobFrameSelectionSummary(selection: JobFrameSelection, locale: 'zh' | 'en'): string {
  const isEn = locale === 'en'
  const appearance = getSelectionAppearance(selection)
  const unified = unifiedPackIdOf(selection)

  let frameText: string
  if (unified !== 'custom') {
    const pack = getJobFramePack(unified)
    frameText = isEn ? pack.nameEn : pack.name
  } else {
    const { theme } = parseFinalStyleId(selection['final-map'])
    if (theme.id !== 'ai-gemini') {
      frameText = isEn ? theme.nameEn : theme.name
    } else if (selection.latestCharId) {
      const ch = getCharacterById(selection.latestCharId)
      frameText = ch ? (isEn ? ch.nameEn : ch.name) : (isEn ? 'Custom Mix' : '自定义搭配')
    } else {
      frameText = isEn ? 'Custom Mix' : '自定义搭配'
    }
  }

  const extras: string[] = []
  if (appearance.theme.mode === 'preset') {
    const preset = getThemePreset(appearance.theme.presetId)
    extras.push(isEn ? preset.nameEn : preset.name)
  } else if (appearance.theme.mode === 'character') {
    const charTheme = FINAL_MAP_THEMES.find((item) => item.id === appearance.theme.characterId)
    if (charTheme) extras.push(isEn ? charTheme.nameEn : charTheme.name)
  } else if (appearance.theme.mode === 'custom') {
    extras.push(appearance.theme.customHex)
  }

  if (appearance.background.type === 'preset') {
    const bgPreset = getBackgroundPreset(appearance.background.presetId)
    extras.push(isEn ? bgPreset.nameEn : bgPreset.name)
  } else if (appearance.background.type === 'character-wallpaper') {
    const wpChar = getCharacterById(appearance.background.characterId)
    extras.push(wpChar ? `${isEn ? wpChar.nameEn : wpChar.name} ${isEn ? 'WP' : '壁纸'}` : (isEn ? 'Wallpaper' : '角色壁纸'))
  } else if (appearance.background.type === 'custom-image' && appearance.background.imageUrl) {
    extras.push(isEn ? 'Wallpaper' : '自定义壁纸')
  }

  return extras.length > 0 ? `${frameText} · ${extras[0]}` : frameText
}

export function JobFrameGalleryDialog({
  open,
  locale,
  selection,
  onChange,
  onClose,
  theme: hostTheme,
  onToggleTheme,
}: JobFrameGalleryDialogHostProps<JobFrameSelection>) {
  const isEn = locale === 'en'
  const tr = (zh: string, en: string) => (isEn ? en : zh)
  const unifiedPack = unifiedPackIdOf(selection)
  const activeFinal = parseFinalStyleId(selection['final-map'])
  const appearance = getSelectionAppearance(selection)

  const initialSeries: CharacterSeriesId =
    getCharacterById(activeFinal.theme.id)?.series ?? 'ai'

  const [activeTab, setActiveTab] = useState<GalleryTabId>('frames')
  const [applyTarget, setApplyTarget] = useState<GalleryApplyTarget>('all3')
  const [seriesFilter, setSeriesFilter] = useState<CharacterSeriesId>(initialSeries)
  const [charSearch, setCharSearch] = useState('')
  const [themeSeriesFilter, setThemeSeriesFilter] = useState<CharacterSeriesId>(initialSeries)
  const [themeSearch, setThemeSearch] = useState('')
  const [bgSeriesFilter, setBgSeriesFilter] = useState<CharacterSeriesId>(
    getCharacterById(appearance.background.characterId)?.series ?? initialSeries,
  )
  const [bgSearch, setBgSearch] = useState('')
  const [bgOnlyFavorites, setBgOnlyFavorites] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readFavoriteCharacterIds())
  const [configNotice, setConfigNotice] = useState<string | null>(null)
  const [finalBrowseMode, setFinalBrowseMode] = useState<JobFramePackId>(activeFinal.mode)
  const [hexDraft, setHexDraft] = useState(appearance.theme.customHex)
  const [urlDraft, setUrlDraft] = useState(
    appearance.background.imageUrl.startsWith('data:') ? '' : appearance.background.imageUrl,
  )
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const configImportInputRef = useRef<HTMLInputElement>(null)

  const isDark =
    hostTheme === 'dark'
    || (hostTheme == null && typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    setFinalBrowseMode(activeFinal.mode)
  }, [activeFinal.mode])

  useEffect(() => {
    setHexDraft(appearance.theme.customHex)
  }, [appearance.theme.customHex])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const seriesCounts = useMemo(() => {
    const counts = new Map<CharacterSeriesId, number>()
    for (const c of CHARACTER_ROSTER) {
      counts.set(c.series, (counts.get(c.series) ?? 0) + 1)
    }
    return counts
  }, [])

  const filteredCharacters = useMemo(() => {
    const trimmed = charSearch.trim()
    if (trimmed) {
      return CHARACTER_ROSTER.filter((c) => matchesQuery(c, trimmed))
    }
    return CHARACTER_ROSTER.filter((c) => c.series === seriesFilter)
  }, [charSearch, seriesFilter])

  const visibleCharacters = filteredCharacters.slice(0, MAX_SEARCH_RESULTS)
  const hiddenCharCount = Math.max(0, filteredCharacters.length - visibleCharacters.length)

  const filteredThemeCharacters = useMemo(() => {
    const trimmed = themeSearch.trim()
    if (trimmed) {
      return CHARACTER_ROSTER.filter((c) => matchesQuery(c, trimmed))
    }
    return CHARACTER_ROSTER.filter((c) => c.series === themeSeriesFilter)
  }, [themeSearch, themeSeriesFilter])

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds])

  const filteredBgCharacters = useMemo(() => {
    const trimmed = bgSearch.trim()
    let list = trimmed
      ? CHARACTER_ROSTER.filter((c) => matchesQuery(c, trimmed))
      : bgOnlyFavorites
        ? CHARACTER_ROSTER.filter((c) => favoriteSet.has(c.id))
        : CHARACTER_ROSTER.filter((c) => c.series === bgSeriesFilter)
    if (trimmed && bgOnlyFavorites) {
      list = list.filter((c) => favoriteSet.has(c.id))
    }
    return list
  }, [bgSearch, bgOnlyFavorites, bgSeriesFilter, favoriteSet])

  if (!open || typeof document === 'undefined') return null

  const updateAppearance = (updater: (current: AppearanceConfig) => AppearanceConfig) => {
    const nextAppearance = updater(appearance)
    onChange({
      ...selection,
      appearance: nextAppearance,
    })
  }

  const applyCharacterToTarget = (char: CharacterFrameEntry) => {
    if (applyTarget === 'full-bundle') {
      onChange(selectionWithCharacterFullBundle(selection, char.id))
      return
    }
    if (applyTarget === 'all3') {
      onChange(selectionWithCharacterAllSlots(selection, char.id))
      return
    }
    if (applyTarget === 'latest') {
      onChange({ ...selection, latest: 'animated', latestCharId: char.id })
      return
    }
    if (applyTarget === 'best-res') {
      onChange({ ...selection, 'best-res': 'animated', bestResCharId: char.id })
      return
    }
    onChange({ ...selection, 'final-map': makeFinalStyleId(char.id, finalBrowseMode) })
  }

  const previewSlotForTarget: 'latest' | 'best-res' | 'final-map' =
    applyTarget === 'latest'
      ? 'latest'
      : applyTarget === 'best-res'
        ? 'best-res'
        : 'final-map'

  const previewModeForTarget: JobFramePackId =
    applyTarget === 'final-map' ? finalBrowseMode : 'animated'

  const handleUploadFile = async (file: File | undefined) => {
    if (!file) return
    setUploadError(null)
    setUploading(true)
    try {
      const { dataUrl, tone, edgeColor } = await compressImageFileWithMeta(file)
      setUrlDraft('')
      updateAppearance((curr) => ({
        ...curr,
        background: {
          ...curr.background,
          type: 'custom-image',
          imageUrl: dataUrl,
          imageTone: 'auto',
          detectedTone: tone,
          edgeColor,
          focalPosition: '50% 24%',
          opacity: curr.background.type === 'default' ? 0.48 : curr.background.opacity,
          scrim: curr.background.type === 'default' ? 0.18 : curr.background.scrim,
        },
      }))
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : tr('图片加载失败', 'Failed to load image'))
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const applyCustomUrl = () => {
    const trimmed = urlDraft.trim()
    if (!isSafeBackgroundUrl(trimmed)) {
      setUploadError(tr('请输入有效的图片地址（支持 http/https 或站内路径）', 'Enter a valid image URL (http/https or site path)'))
      return
    }
    const inferred = inferWallpaperMetaFromPath(trimmed)
    setUploadError(null)
    updateAppearance((curr) => ({
      ...curr,
      background: {
        ...curr.background,
        type: 'custom-image',
        imageUrl: trimmed,
        imageTone: 'auto',
        detectedTone: inferred?.tone,
        edgeColor: inferred?.edgeColor,
        focalPosition: inferred?.focalPosition ?? '50% 24%',
        opacity: curr.background.type === 'default' ? 0.48 : curr.background.opacity,
        scrim: curr.background.type === 'default' ? 0.18 : curr.background.scrim,
      },
    }))
  }

  const activeBgPreset = getBackgroundPreset(appearance.background.presetId)
  const isPhotoBg =
    appearance.background.type === 'custom-image' || appearance.background.type === 'character-wallpaper'
  const activeWpChar =
    appearance.background.type === 'character-wallpaper'
      ? getCharacterById(appearance.background.characterId)
      : undefined
  const previewBgImage =
    appearance.background.type === 'preset'
      ? (isDark ? activeBgPreset.previewDark : activeBgPreset.previewLight)
      : appearance.background.type === 'character-wallpaper' && activeWpChar
        ? `url("${activeWpChar.wallpaperUrl}")`
        : appearance.background.type === 'custom-image' && isSafeBackgroundUrl(appearance.background.imageUrl)
          ? `url("${appearance.background.imageUrl}")`
          : 'none'

  const previewAdaptiveStyle = computeAdaptiveBackgroundStyle({
    isDark,
    isPhoto: isPhotoBg,
    bg: appearance.background,
    characterId:
      appearance.background.type === 'character-wallpaper'
        ? appearance.background.characterId
        : appearance.theme.mode === 'character'
          ? appearance.theme.characterId
          : undefined,
    blurScale: 0.45,
  })

  return createPortal(
    <div
      className="jfg-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="jfg-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={tr('Job 标记框画廊', 'Job Frame Gallery')}
      >
        <header className="jfg-header">
          <div className="jfg-title-group">
            <span className="jfg-title-icon" aria-hidden="true">
              <Sparkles size={18} />
            </span>
            <div>
              <h2>{tr('外观与卡框画廊', 'Appearance & Frame Gallery')}</h2>
              <p>
                {tr(
                  `18 大系列 ${CHARACTER_ROSTER.length} 位角色 · 三格式卡框、整站配色主题与画布背景。`,
                  `${CHARACTER_ROSTER.length} characters across 18 series · 3-format frames, themes & canvas backgrounds.`,
                )}
              </p>
            </div>
          </div>
          <div className="jfg-header-actions">
            <input
              ref={configImportInputRef}
              type="file"
              accept=".json,application/json"
              className="jfg-sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (!file) return
                void file.text().then((txt) => {
                  const parsed = importSelectionJson(txt)
                  if (parsed) {
                    onChange(parsed)
                    setConfigNotice(tr('已导入外观配置', 'Config imported'))
                  } else {
                    setConfigNotice(tr('配置文件格式无效', 'Invalid config file'))
                  }
                  window.setTimeout(() => setConfigNotice(null), 2600)
                })
                e.target.value = ''
              }}
            />
            {configNotice ? (
              <span className="jfg-config-notice" role="status" aria-live="polite">
                {configNotice}
              </span>
            ) : null}
            <button
              type="button"
              className="jfg-theme-pill"
              title={tr('导出当前外观配置 JSON', 'Export appearance config JSON')}
              onClick={() => {
                const blob = new Blob([exportSelectionJson(selection)], { type: 'application/json' })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = 'smart-l4-skin-config.json'
                a.click()
                URL.revokeObjectURL(url)
                setConfigNotice(tr('已导出 JSON', 'Exported'))
                window.setTimeout(() => setConfigNotice(null), 2200)
              }}
            >
              <Download size={13} aria-hidden="true" />
              <span>{tr('导出', 'Export')}</span>
            </button>
            <button
              type="button"
              className="jfg-theme-pill"
              title={tr('导入外观配置 JSON', 'Import appearance config JSON')}
              onClick={() => configImportInputRef.current?.click()}
            >
              <Upload size={13} aria-hidden="true" />
              <span>{tr('导入', 'Import')}</span>
            </button>
            {onToggleTheme ? (
              <button
                type="button"
                className="jfg-theme-pill"
                onClick={onToggleTheme}
                title={isDark ? tr('切换到浅色模式', 'Switch to light mode') : tr('切换到深色模式', 'Switch to dark mode')}
              >
                {isDark ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
                <span>{isDark ? tr('深色', 'Dark') : tr('浅色', 'Light')}</span>
              </button>
            ) : null}
            <button
              type="button"
              className="jfg-close"
              aria-label={tr('关闭', 'Close')}
              onClick={onClose}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </header>

        <nav className="jfg-nav" role="tablist" aria-label={tr('外观分类', 'Appearance categories')}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'frames'}
            className="jfg-nav-tab"
            onClick={() => setActiveTab('frames')}
          >
            <Layers size={14} aria-hidden="true" />
            <span>{tr('Job 标记框', 'Job Frames')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'theme'}
            className="jfg-nav-tab"
            onClick={() => setActiveTab('theme')}
          >
            <Palette size={14} aria-hidden="true" />
            <span>{tr('整站主题', 'Theme')}</span>
            {appearance.theme.mode !== 'host' ? <span className="jfg-nav-dot" aria-hidden="true" /> : null}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'background'}
            className="jfg-nav-tab"
            onClick={() => setActiveTab('background')}
          >
            <ImageIcon size={14} aria-hidden="true" />
            <span>{tr('画布背景', 'Background')}</span>
            {appearance.background.type !== 'default' || appearance.background.gridStyle !== 'grid' ? (
              <span className="jfg-nav-dot" aria-hidden="true" />
            ) : null}
          </button>
        </nav>

        <div className="jfg-body">
          {activeTab === 'frames' ? (
            <>
              <section aria-label={tr('主题套装', 'Theme Packs')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <Layers size={14} aria-hidden="true" />
                    {tr('主题套装', 'Theme Packs')}
                  </span>
                  <span className="jfg-section-hint">
                    {unifiedPack === 'custom'
                      ? tr('当前为自定义混搭', 'Custom mix active')
                      : tr('点击立即同步全部标记槽位', 'Click to apply across all highlight slots')}
                  </span>
                </div>
                <div className="jfg-pack-grid">
                  {JOB_FRAME_PACKS.map((pack) => {
                    const active = unifiedPack === pack.id
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        className="jfg-pack-card"
                        style={{ ['--jfg-accent' as string]: pack.accent }}
                        aria-pressed={active}
                        onClick={() => onChange(selectionForPack(pack.id, appearance))}
                      >
                        <div className="jfg-pack-stage">
                          {active ? (
                            <span className="jfg-pack-check">
                              <Check size={12} aria-hidden="true" />
                              {tr('已启用', 'Active')}
                            </span>
                          ) : null}
                          <MiniFrameBox
                            imageUrl={pack.variants[pack.previewSlot].imageUrl}
                            cssInset={pack.variants[pack.previewSlot].cssInset}
                          />
                        </div>
                        <div className="jfg-pack-meta">
                          <div className="jfg-pack-title-row">
                            <strong>{isEn ? pack.nameEn : pack.name}</strong>
                            <span className="jfg-pack-badge">{isEn ? pack.badgeEn : pack.badge}</span>
                          </div>
                          <p className="jfg-pack-desc">{isEn ? pack.descriptionEn : pack.description}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section aria-label={tr('常规标记槽位', 'Standard Highlight Slots')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <SlidersHorizontal size={14} aria-hidden="true" />
                    {tr('常规标记槽位', 'Standard Highlight Slots')}
                  </span>
                  <span className="jfg-section-hint">
                    {tr('自由混搭 Last Job、最高分辨率与双冠外框', 'Mix and match Last Job, Best Resolution, and Dual Crown frames')}
                  </span>
                </div>
                <div className="jfg-slot-grid">
                  {STANDARD_SLOTS.map((slot) => {
                    const activePackId = selection[slot.id]
                    const assignedCharId =
                      slot.id === 'latest'
                        ? selection.latestCharId
                        : slot.id === 'best-res'
                          ? selection.bestResCharId
                          : undefined
                    const assignedChar = getCharacterById(assignedCharId)
                    return (
                      <div key={slot.id} className={`jfg-slot-card is-${slot.id}`}>
                        <div className="jfg-slot-stage">
                          <MiniSlotPreview selection={selection} slot={slot.id} cardWidth={108} cardHeight={79} />
                        </div>
                        <div className="jfg-slot-info">
                          <div className="jfg-slot-label">
                            <span>
                              {isEn ? slot.labelEn : slot.label}
                              {assignedChar && activePackId === 'animated' ? (
                                <span className="jfg-slot-char-name">
                                  {isEn ? assignedChar.nameEn : assignedChar.name}
                                </span>
                              ) : null}
                            </span>
                            <small>{isEn ? slot.hintEn : slot.hint}</small>
                          </div>
                          <div className="jfg-slot-options" role="group" aria-label={isEn ? slot.labelEn : slot.label}>
                            {JOB_FRAME_PACKS.map((pack) => (
                              <button
                                key={pack.id}
                                type="button"
                                className="jfg-slot-chip"
                                aria-pressed={activePackId === pack.id}
                                onClick={() => onChange({ ...selection, [slot.id]: pack.id })}
                              >
                                {isEn ? pack.badgeEn : pack.badge}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>

              <section aria-label={tr('全角色三格式卡框画廊', 'Character 3-Format Frame Gallery')}>
                <div className="jfg-section-head jfg-final-head">
                  <span className="jfg-section-title">
                    <Bookmark size={14} aria-hidden="true" style={{ color: activeFinal.theme.accent }} />
                    {tr('全角色卡框画廊', 'Character Frame Gallery')}
                    <span className="jfg-final-current">
                      {CHARACTER_ROSTER.length} {tr('角色', 'chars')} · {CHARACTER_SERIES.length} {tr('系列', 'series')}
                    </span>
                  </span>
                </div>

                <div className="jfg-char-toolbar">
                  <div className="jfg-target-switch" role="group" aria-label={tr('应用目标槽位', 'Target slot')}>
                    {(
                      [
                        { id: 'full-bundle', zh: '一键全套', en: 'Full Bundle' },
                        { id: 'all3', zh: '三框同步', en: 'All 3 Slots' },
                        { id: 'latest', zh: 'Last Job', en: 'Last Job' },
                        { id: 'best-res', zh: '最高分辨率', en: 'Best Res' },
                        { id: 'final-map', zh: 'Final Map', en: 'Final Map' },
                      ] as ReadonlyArray<{ id: GalleryApplyTarget; zh: string; en: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="jfg-target-btn"
                        aria-pressed={applyTarget === opt.id}
                        onClick={() => setApplyTarget(opt.id)}
                      >
                        {tr(opt.zh, opt.en)}
                      </button>
                    ))}
                  </div>

                  {applyTarget === 'final-map' ? (
                    <div className="jfg-mode-switch" role="group" aria-label={tr('Final Map 展示形态', 'Final Map frame style')}>
                      <button
                        type="button"
                        className="jfg-mode-btn"
                        aria-pressed={finalBrowseMode === 'classic'}
                        onClick={() => {
                          setFinalBrowseMode('classic')
                          onChange({
                            ...selection,
                            'final-map': makeFinalStyleId(activeFinal.theme.id, 'classic'),
                          })
                        }}
                      >
                        {tr('静框', 'Clean')}
                      </button>
                      <button
                        type="button"
                        className="jfg-mode-btn"
                        aria-pressed={finalBrowseMode === 'animated'}
                        onClick={() => {
                          setFinalBrowseMode('animated')
                          onChange({
                            ...selection,
                            'final-map': makeFinalStyleId(activeFinal.theme.id, 'animated'),
                          })
                        }}
                      >
                        {tr('动图', 'Animated')}
                      </button>
                    </div>
                  ) : null}

                  <div className="jfg-search-wrap">
                    <Search size={13} className="jfg-search-icon" aria-hidden="true" />
                    <input
                      type="search"
                      className="jfg-search-input"
                      value={charSearch}
                      onChange={(e) => setCharSearch(e.target.value)}
                      placeholder={tr('搜索角色名或系列…', 'Search character or series…')}
                      aria-label={tr('搜索角色', 'Search characters')}
                    />
                  </div>
                </div>

                {!charSearch.trim() ? (
                  <div className="jfg-series-strip" role="tablist" aria-label={tr('角色系列筛选', 'Filter by series')}>
                    {CHARACTER_SERIES.map((series) => (
                      <button
                        key={series.id}
                        type="button"
                        role="tab"
                        aria-selected={seriesFilter === series.id}
                        className="jfg-series-tab"
                        onClick={() => setSeriesFilter(series.id)}
                      >
                        <span>{isEn ? series.nameEn : series.name}</span>
                        <small>{seriesCounts.get(series.id) ?? 0}</small>
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="jfg-final-grid">
                  {visibleCharacters.map((char) => {
                    const isLatest = selection.latest === 'animated' && selection.latestCharId === char.id
                    const isBest = selection['best-res'] === 'animated' && selection.bestResCharId === char.id
                    const isFinal = activeFinal.theme.id === char.id && activeFinal.mode === finalBrowseMode
                    const isSelected =
                      applyTarget === 'all3'
                        ? isLatest && isBest && isFinal
                        : applyTarget === 'latest'
                          ? isLatest
                          : applyTarget === 'best-res'
                            ? isBest
                            : isFinal
                    const variant = resolveCharacterSlotVariant(char, previewSlotForTarget, previewModeForTarget)
                    const seriesSpec = getCharacterSeries(char.series)
                    return (
                      <button
                        key={`${char.id}-${previewSlotForTarget}-${previewModeForTarget}`}
                        type="button"
                        className="jfg-final-card"
                        style={{ ['--jfg-accent' as string]: char.accent }}
                        aria-pressed={isSelected}
                        onClick={() => applyCharacterToTarget(char)}
                      >
                        <div className={`jfg-final-stage${previewModeForTarget === 'animated' ? ' is-animated' : ''}`}>
                          {isSelected ? (
                            <span className="jfg-pack-check">
                              <Check size={11} aria-hidden="true" />
                              {tr('已启用', 'Active')}
                            </span>
                          ) : null}
                          <MiniFrameBox
                            imageUrl={variant.imageUrl}
                            cssInset={variant.cssInset}
                            cardWidth={102}
                            cardHeight={75}
                          />
                        </div>
                        <div className="jfg-final-meta">
                          <strong>{isEn ? char.nameEn : char.name}</strong>
                          <span className="jfg-final-series">{isEn ? seriesSpec.nameEn : seriesSpec.name}</span>
                          <span className="jfg-final-badges" aria-hidden="true">
                            <i className={`jfg-mini-slot-dot${isLatest ? ' is-on' : ''}`} title="Last Job">L</i>
                            <i className={`jfg-mini-slot-dot${isBest ? ' is-on' : ''}`} title="Best Resolution">B</i>
                            <i className={`jfg-mini-slot-dot${isFinal ? ' is-on' : ''}`} title="Final Map">F</i>
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
                {hiddenCharCount > 0 ? (
                  <p className="jfg-cap-note">
                    {tr(
                      `还有 ${hiddenCharCount} 位匹配角色未展示，请继续输入关键词缩小范围。`,
                      `${hiddenCharCount} more matches hidden — refine your search to narrow down.`,
                    )}
                  </p>
                ) : null}
              </section>
            </>
          ) : null}

          {activeTab === 'theme' ? (
            <>
              <section aria-label={tr('氛围主题预设', 'Workspace Theme Presets')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <Palette size={14} aria-hidden="true" />
                    {tr('整站氛围主题', 'Workspace Themes')}
                  </span>
                  <button
                    type="button"
                    className="jfg-action-btn"
                    aria-pressed={appearance.theme.mode === 'host'}
                    onClick={() =>
                      updateAppearance((curr) => ({
                        ...curr,
                        theme: { ...curr.theme, mode: 'host' },
                      }))
                    }
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    <span>{tr('跟随顶栏默认', 'Follow Top Bar')}</span>
                  </button>
                </div>
                <div className="jfg-theme-grid">
                  {THEME_PRESETS.map((preset) => {
                    const active = appearance.theme.mode === 'preset' && appearance.theme.presetId === preset.id
                    const canvasBg = isDark ? preset.canvasDark : preset.canvasLight
                    const cardBg = isDark ? preset.cardDark : preset.cardLight
                    const accent = isDark ? preset.accentDark : preset.accentLight
                    const ctaGrad = isDark
                      ? `linear-gradient(90deg, ${preset.ctaFromDark}, ${preset.ctaViaDark}, ${preset.ctaToDark})`
                      : `linear-gradient(90deg, ${preset.ctaFromLight}, ${preset.ctaViaLight}, ${preset.ctaToLight})`
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className="jfg-theme-card"
                        style={{ ['--jfg-accent' as string]: preset.swatch }}
                        aria-pressed={active}
                        onClick={() =>
                          updateAppearance((curr) => ({
                            ...curr,
                            theme: { ...curr.theme, mode: 'preset', presetId: preset.id },
                          }))
                        }
                      >
                        <div className="jfg-theme-swatch-stage" style={{ background: canvasBg }}>
                          {active ? (
                            <span className="jfg-pack-check">
                              <Check size={11} aria-hidden="true" />
                              {tr('已启用', 'Active')}
                            </span>
                          ) : null}
                          <div className="jfg-theme-mini-ui" style={{ background: cardBg }}>
                            <span className="jfg-theme-mini-cta" style={{ background: ctaGrad }} />
                            <div className="jfg-theme-mini-bars">
                              <span style={{ background: accent, width: '58%' }} />
                              <span style={{ background: accent, opacity: 0.35, width: '36%' }} />
                            </div>
                          </div>
                        </div>
                        <div className="jfg-theme-meta">
                          <strong>{isEn ? preset.nameEn : preset.name}</strong>
                          <small>{isEn ? preset.taglineEn : preset.tagline}</small>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section aria-label={tr('角色应援色联动', 'Character Accent Sync')}>
                <div className="jfg-section-head jfg-final-head">
                  <span className="jfg-section-title">
                    <Sparkles size={14} aria-hidden="true" />
                    {tr('角色应援色联动', 'Character Accent Sync')}
                  </span>
                  <div className="jfg-search-wrap">
                    <Search size={13} className="jfg-search-icon" aria-hidden="true" />
                    <input
                      type="search"
                      className="jfg-search-input"
                      value={themeSearch}
                      onChange={(e) => setThemeSearch(e.target.value)}
                      placeholder={tr('搜索角色应援色…', 'Search character color…')}
                      aria-label={tr('搜索角色应援色', 'Search character accent')}
                    />
                  </div>
                  <button
                    type="button"
                    className="jfg-action-btn is-primary"
                    onClick={() =>
                      updateAppearance((curr) => ({
                        ...curr,
                        theme: {
                          ...curr.theme,
                          mode: 'character',
                          characterId: activeFinal.theme.id,
                        },
                      }))
                    }
                  >
                    <Bookmark size={12} aria-hidden="true" />
                    <span>
                      {tr(
                        `同步当前 Final Map（${activeFinal.theme.name}）`,
                        `Sync Final Map (${activeFinal.theme.nameEn})`,
                      )}
                    </span>
                  </button>
                </div>

                {!themeSearch.trim() ? (
                  <div className="jfg-series-strip" role="tablist" aria-label={tr('应援色系列筛选', 'Filter accent series')}>
                    {CHARACTER_SERIES.map((series) => (
                      <button
                        key={series.id}
                        type="button"
                        role="tab"
                        aria-selected={themeSeriesFilter === series.id}
                        className="jfg-series-tab"
                        onClick={() => setThemeSeriesFilter(series.id)}
                      >
                        <span>{isEn ? series.nameEn : series.name}</span>
                        <small>{seriesCounts.get(series.id) ?? 0}</small>
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="jfg-char-accent-grid">
                  {filteredThemeCharacters.map((item) => {
                    const active =
                      appearance.theme.mode === 'character' && appearance.theme.characterId === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="jfg-char-pill"
                        style={{ ['--jfg-accent' as string]: item.accent }}
                        aria-pressed={active}
                        onClick={() =>
                          updateAppearance((curr) => ({
                            ...curr,
                            theme: { ...curr.theme, mode: 'character', characterId: item.id },
                          }))
                        }
                      >
                        <span className="jfg-char-dot" style={{ background: item.accent }} aria-hidden="true" />
                        <span>{isEn ? item.nameEn : item.name}</span>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section aria-label={tr('自定义强调色', 'Custom Accent Color')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <SlidersHorizontal size={14} aria-hidden="true" />
                    {tr('自定义主强调色', 'Custom Accent Color')}
                  </span>
                  <span className="jfg-section-hint">
                    {tr('自动推导浅/深双模式高对比度色阶', 'Auto-derives light & dark accessible shades')}
                  </span>
                </div>
                <div className="jfg-custom-color-row">
                  <label className="jfg-color-picker-wrap">
                    <input
                      type="color"
                      value={appearance.theme.customHex}
                      onChange={(e) => {
                        const nextHex = e.target.value.toUpperCase()
                        setHexDraft(nextHex)
                        updateAppearance((curr) => ({
                          ...curr,
                          theme: { ...curr.theme, mode: 'custom', customHex: nextHex },
                        }))
                      }}
                    />
                    <span className="jfg-color-preview" style={{ background: appearance.theme.customHex }} />
                    <span>{tr('选色器', 'Pick')}</span>
                  </label>
                  <input
                    type="text"
                    className="jfg-text-input"
                    value={hexDraft}
                    maxLength={7}
                    placeholder="#0D9488"
                    aria-label={tr('自定义 HEX 色值', 'Custom HEX color')}
                    onChange={(e) => {
                      const val = e.target.value.toUpperCase()
                      setHexDraft(val)
                      if (isValidHexColor(val)) {
                        updateAppearance((curr) => ({
                          ...curr,
                          theme: { ...curr.theme, mode: 'custom', customHex: val },
                        }))
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="jfg-action-btn"
                    aria-pressed={appearance.theme.mode === 'custom'}
                    onClick={() => {
                      if (isValidHexColor(hexDraft)) {
                        updateAppearance((curr) => ({
                          ...curr,
                          theme: { ...curr.theme, mode: 'custom', customHex: hexDraft.toUpperCase() },
                        }))
                      }
                    }}
                  >
                    {tr('应用自定义色', 'Apply Color')}
                  </button>
                </div>
              </section>
            </>
          ) : null}

          {activeTab === 'background' ? (
            <>
              <section aria-label={tr('画布实时预览', 'Canvas Live Preview')}>
                <div className="jfg-bg-preview-shell">
                  <div
                    className={`jfg-bg-preview-stage is-grid-${appearance.background.gridStyle}${isPhotoBg && appearance.background.adaptiveBlend ? ' is-adaptive' : ''}`}
                    style={{ backgroundColor: 'var(--ws-canvas)' }}
                  >
                    {previewBgImage !== 'none' ? (
                      <div
                        className="jfg-bg-preview-layer"
                        style={{
                          backgroundImage: previewBgImage,
                          backgroundSize: isPhotoBg ? 'cover' : '100% 100%',
                          backgroundPosition: previewAdaptiveStyle.position,
                          opacity: appearance.background.opacity,
                          filter: previewAdaptiveStyle.filter,
                          transform: appearance.background.blur > 0 ? 'scale(1.06)' : 'none',
                        }}
                        aria-hidden="true"
                      />
                    ) : null}
                    {appearance.background.type !== 'default' && previewAdaptiveStyle.scrim !== 'transparent' ? (
                      <div
                        className="jfg-bg-preview-scrim"
                        style={{
                          background: previewAdaptiveStyle.scrim,
                        }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="jfg-bg-preview-nodes" aria-hidden="true">
                      <div className="jfg-bg-preview-card">
                        <span className="jfg-bg-preview-badge">Import</span>
                        <i />
                      </div>
                      <span className="jfg-bg-preview-wire" />
                      <div className="jfg-bg-preview-card is-accent">
                        <span className="jfg-bg-preview-badge">Refine3D</span>
                        <i />
                      </div>
                    </div>
                    {activeWpChar ? (
                      <span className="jfg-bg-preview-caption">
                        <span className="jfg-series-dot" style={{ background: activeWpChar.accent }} />
                        <span>{isEn ? activeWpChar.nameEn : activeWpChar.name}</span>
                      </span>
                    ) : null}
                  </div>
                  <div className="jfg-bg-preview-controls">
                    <div className="jfg-control-row">
                      <span className="jfg-control-label">{tr('生效范围', 'Scope')}</span>
                      <div className="jfg-mode-switch" role="group" aria-label={tr('背景生效范围', 'Background scope')}>
                        {(
                          [
                            { id: 'canvas', zh: '仅画布区', en: 'Canvas Only' },
                            { id: 'global', zh: '全站毛玻璃', en: 'Full App Glass' },
                          ] as ReadonlyArray<{ id: CanvasBackgroundScope; zh: string; en: string }>
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            className="jfg-mode-btn"
                            aria-pressed={appearance.background.scope === item.id}
                            onClick={() =>
                              updateAppearance((curr) => ({
                                ...curr,
                                background: { ...curr.background, scope: item.id },
                              }))
                            }
                          >
                            {tr(item.zh, item.en)}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="jfg-control-row">
                      <span className="jfg-control-label">
                        <Grid3X3 size={12} aria-hidden="true" />
                        {tr('坐标网格', 'Canvas Grid')}
                      </span>
                      <div className="jfg-mode-switch" role="group" aria-label={tr('画布网格样式', 'Canvas grid style')}>
                        {(
                          [
                            { id: 'grid', zh: '科学网格', en: 'Grid' },
                            { id: 'dots', zh: '精密点阵', en: 'Dots' },
                            { id: 'none', zh: '隐藏', en: 'None' },
                          ] as ReadonlyArray<{ id: CanvasGridStyle; zh: string; en: string }>
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            className="jfg-mode-btn"
                            aria-pressed={appearance.background.gridStyle === item.id}
                            onClick={() =>
                              updateAppearance((curr) => ({
                                ...curr,
                                background: { ...curr.background, gridStyle: item.id },
                              }))
                            }
                          >
                            {tr(item.zh, item.en)}
                          </button>
                        ))}
                      </div>
                    </div>
                    {isPhotoBg ? (
                      <div className="jfg-control-row">
                        <span className="jfg-control-label">{tr('深浅融合', 'Theme Blend')}</span>
                        <div className="jfg-mode-switch" role="group" aria-label={tr('深浅主题自适应融合', 'Adaptive theme blend')}>
                          {(
                            [
                              { id: true, zh: '自适应融合', en: 'Adaptive' },
                              { id: false, zh: '原图直出', en: 'Raw' },
                            ] as ReadonlyArray<{ id: boolean; zh: string; en: string }>
                          ).map((item) => (
                            <button
                              key={String(item.id)}
                              type="button"
                              className="jfg-mode-btn"
                              aria-pressed={appearance.background.adaptiveBlend === item.id}
                              onClick={() =>
                                updateAppearance((curr) => ({
                                  ...curr,
                                  background: { ...curr.background, adaptiveBlend: item.id },
                                }))
                              }
                            >
                              {tr(item.zh, item.en)}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    {isPhotoBg && appearance.background.adaptiveBlend ? (
                      <div className="jfg-control-row">
                        <span className="jfg-control-label">{tr('壁纸明暗', 'Image Tone')}</span>
                        <div className="jfg-mode-switch" role="group" aria-label={tr('壁纸明暗分级', 'Wallpaper tone')}>
                          {(
                            [
                              {
                                id: 'auto',
                                zh: `自动(${previewAdaptiveStyle.resolvedTone === 'dark' ? '暗' : previewAdaptiveStyle.resolvedTone === 'light' ? '亮' : '中'})`,
                                en: `Auto (${previewAdaptiveStyle.resolvedTone})`,
                              },
                              { id: 'dark', zh: '暗调', en: 'Dark' },
                              { id: 'mid', zh: '中性', en: 'Mid' },
                              { id: 'light', zh: '亮调', en: 'Light' },
                            ] as ReadonlyArray<{ id: WallpaperToneMode; zh: string; en: string }>
                          ).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              className="jfg-mode-btn"
                              aria-pressed={appearance.background.imageTone === item.id}
                              onClick={() =>
                                updateAppearance((curr) => ({
                                  ...curr,
                                  background: { ...curr.background, imageTone: item.id },
                                }))
                              }
                            >
                              {tr(item.zh, item.en)}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    {isPhotoBg ? (
                      <div className="jfg-control-row">
                        <span className="jfg-control-label">{tr('焦点定位', 'Focal Point')}</span>
                        <div className="jfg-mode-switch" role="group" aria-label={tr('壁纸焦点定位', 'Wallpaper focal point')}>
                          {(
                            [
                              { id: '50% 24%', zh: '护脸偏上', en: 'Upper' },
                              { id: '50% 50%', zh: '居中', en: 'Center' },
                              { id: '68% 24%', zh: '偏右让位', en: 'Right' },
                            ] as ReadonlyArray<{ id: string; zh: string; en: string }>
                          ).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              className="jfg-mode-btn"
                              aria-pressed={(appearance.background.focalPosition ?? '50% 24%') === item.id}
                              onClick={() =>
                                updateAppearance((curr) => ({
                                  ...curr,
                                  background: { ...curr.background, focalPosition: item.id },
                                }))
                              }
                            >
                              {tr(item.zh, item.en)}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    {appearance.background.type === 'character-wallpaper' ? (
                      <div className="jfg-control-row">
                        <span className="jfg-control-label">
                          <Timer size={12} aria-hidden="true" />
                          {tr('自动轮播', 'Slideshow')}
                        </span>
                        <div className="jfg-mode-switch" role="group" aria-label={tr('壁纸自动轮播间隔', 'Wallpaper rotation interval')}>
                          {(
                            [
                              { id: 0, zh: '关闭', en: 'Off' },
                              { id: 5, zh: '5分', en: '5m' },
                              { id: 15, zh: '15分', en: '15m' },
                              { id: 30, zh: '30分', en: '30m' },
                              { id: 60, zh: '1时', en: '1h' },
                            ] as const
                          ).map((item) => {
                            const slide = appearance.background.slideshow
                            const active = item.id === 0 ? !slide?.enabled : Boolean(slide?.enabled && slide.intervalMinutes === item.id)
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className="jfg-mode-btn"
                                aria-pressed={active}
                                onClick={() =>
                                  updateAppearance((curr) => ({
                                    ...curr,
                                    background: {
                                      ...curr.background,
                                      slideshow: {
                                        enabled: item.id > 0,
                                        intervalMinutes: item.id > 0 ? item.id : (curr.background.slideshow?.intervalMinutes ?? 15),
                                        scope: curr.background.slideshow?.scope ?? 'series',
                                      },
                                    },
                                  }))
                                }
                              >
                                {tr(item.zh, item.en)}
                              </button>
                            )
                          })}
                        </div>
                        {appearance.background.slideshow?.enabled ? (
                          <div className="jfg-mode-switch" role="group" aria-label={tr('轮播范围', 'Slideshow scope')}>
                            {(
                              [
                                { id: 'series', zh: '当前系列', en: 'Series' },
                                { id: 'favorites', zh: `收藏(${favoriteIds.length})`, en: `Favs(${favoriteIds.length})` },
                                { id: 'all', zh: '全部102', en: 'All 102' },
                              ] as ReadonlyArray<{ id: WallpaperSlideshowScope; zh: string; en: string }>
                            ).map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                className="jfg-mode-btn"
                                aria-pressed={(appearance.background.slideshow?.scope ?? 'series') === item.id}
                                onClick={() =>
                                  updateAppearance((curr) => ({
                                    ...curr,
                                    background: {
                                      ...curr.background,
                                      slideshow: {
                                        enabled: true,
                                        intervalMinutes: curr.background.slideshow?.intervalMinutes ?? 15,
                                        scope: item.id,
                                      },
                                    },
                                  }))
                                }
                              >
                                {tr(item.zh, item.en)}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                    <div className="jfg-bg-btn-row">
                      {appearance.background.type === 'character-wallpaper' ? (
                        <button
                          type="button"
                          className="jfg-action-btn"
                          onClick={() => onChange(stepCharacterWallpaper(selection, 'random', favoriteIds))}
                        >
                          <Shuffle size={12} aria-hidden="true" />
                          <span>{tr('随机换一张', 'Shuffle')}</span>
                        </button>
                      ) : null}
                      <button
                        type="button"
                        className="jfg-action-btn"
                        disabled={appearance.background.type === 'default' && appearance.background.gridStyle === 'grid'}
                        onClick={() =>
                          updateAppearance((curr) => ({
                            ...curr,
                            background: { ...cloneDefaultAppearance().background },
                          }))
                        }
                      >
                        <RotateCcw size={12} aria-hidden="true" />
                        <span>{tr('恢复原生背景', 'Reset Background')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <section aria-label={tr('精选一键套装', 'Curated Showcase Bundles')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <Sparkles size={14} aria-hidden="true" />
                    {tr('精选一键套装', 'Curated Bundles')}
                  </span>
                  <span className="jfg-section-hint">
                    {tr('三框动图 + 角色主题色 + 专属壁纸与遮罩预调', 'Animated frames + accent + pre-tuned wallpaper')}
                  </span>
                </div>
                <div className="jfg-bundle-grid">
                  {CURATED_BUNDLES.map((bundle) => {
                    const char = getCharacterById(bundle.characterId)
                    const active =
                      appearance.background.type === 'character-wallpaper'
                      && appearance.background.characterId === bundle.characterId
                      && appearance.theme.mode === 'character'
                      && appearance.theme.characterId === bundle.characterId
                    return (
                      <button
                        key={bundle.id}
                        type="button"
                        className="jfg-bundle-card"
                        aria-pressed={active}
                        onClick={() => onChange(selectionFromCuratedBundle(selection, bundle.id))}
                      >
                        <div
                          className="jfg-bundle-thumb"
                          style={char ? { background: `linear-gradient(135deg, ${char.accent}33, var(--ws-canvas))` } : undefined}
                        >
                          {char ? (
                            <img
                              src={char.wallpaperThumbUrl}
                              alt={isEn ? bundle.nameEn : bundle.name}
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none'
                              }}
                            />
                          ) : null}
                          {active ? (
                            <span className="jfg-pack-check">
                              <Check size={11} aria-hidden="true" />
                            </span>
                          ) : null}
                        </div>
                        <div className="jfg-bundle-meta">
                          <div className="jfg-bundle-title">
                            <span className="jfg-series-dot" style={{ background: char?.accent ?? 'var(--primary)' }} />
                            <strong>{isEn ? bundle.nameEn : bundle.name}</strong>
                          </div>
                          <small>{isEn ? bundle.taglineEn : bundle.tagline}</small>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section aria-label={tr('角色专属壁纸', 'Character Wallpapers')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <ImageIcon size={14} aria-hidden="true" />
                    {tr(`角色专属壁纸 (${CHARACTER_ROSTER.length})`, `Character Wallpapers (${CHARACTER_ROSTER.length})` )}
                  </span>
                  <div className="jfg-wp-toolbar">
                    <div className="jfg-search-wrap">
                      <Search size={13} className="jfg-search-icon" aria-hidden="true" />
                      <input
                        type="search"
                        className="jfg-search-input"
                        value={bgSearch}
                        placeholder={tr('搜索角色 / 系列…', 'Search character or series…')}
                        aria-label={tr('搜索角色壁纸', 'Search character wallpapers')}
                        onChange={(e) => setBgSearch(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      className="jfg-action-btn"
                      aria-pressed={bgOnlyFavorites}
                      onClick={() => setBgOnlyFavorites((v) => !v)}
                    >
                      <Heart size={12} aria-hidden="true" fill={bgOnlyFavorites ? 'currentColor' : 'none'} />
                      <span>{tr(`收藏 (${favoriteIds.length})`, `Favs (${favoriteIds.length})`)}</span>
                    </button>
                  </div>
                </div>
                {!bgSearch.trim() && !bgOnlyFavorites ? (
                  <div className="jfg-series-strip" role="tablist" aria-label={tr('壁纸系列筛选', 'Wallpaper series filter')}>
                    {CHARACTER_SERIES.map((series) => (
                      <button
                        key={series.id}
                        type="button"
                        role="tab"
                        className="jfg-series-tab"
                        aria-selected={bgSeriesFilter === series.id}
                        onClick={() => setBgSeriesFilter(series.id)}
                      >
                        <span className="jfg-series-dot" style={{ background: series.accent }} />
                        <span>{isEn ? series.nameEn : series.name}</span>
                        <span className="jfg-series-count">{seriesCounts.get(series.id) ?? 0}</span>
                      </button>
                    ))}
                  </div>
                ) : null}
                {filteredBgCharacters.length === 0 ? (
                  <p className="jfg-cap-note">
                    {bgOnlyFavorites
                      ? tr('还没有收藏角色，点击壁纸右上角爱心即可加入轮播收藏夹。', 'No favorites yet. Click the heart on any wallpaper to add it.')
                      : tr('未找到匹配的角色壁纸。', 'No matching character wallpapers found.')}
                  </p>
                ) : (
                  <div className="jfg-wp-grid">
                    {filteredBgCharacters.map((char) => {
                      const active =
                        appearance.background.type === 'character-wallpaper'
                        && appearance.background.characterId === char.id
                      const isFav = favoriteSet.has(char.id)
                      const meta = getCharacterWallpaperMeta(char.id)
                      const toneLabel =
                        meta?.tone === 'dark'
                          ? tr('暗', 'D')
                          : meta?.tone === 'light'
                            ? tr('亮', 'L')
                            : tr('中', 'M')
                      return (
                        <div key={char.id} className="jfg-wp-card" data-active={active ? 'true' : 'false'}>
                          <button
                            type="button"
                            className="jfg-wp-select-btn"
                            aria-pressed={active}
                            onClick={() =>
                              updateAppearance((curr) => ({
                                ...curr,
                                background: {
                                  ...curr.background,
                                  type: 'character-wallpaper',
                                  characterId: char.id,
                                  imageTone: 'auto',
                                  adaptiveBlend: true,
                                  focalPosition: meta?.focalPosition ?? '50% 24%',
                                  opacity: curr.background.type === 'default' ? 0.48 : curr.background.opacity,
                                  scrim: curr.background.type === 'default' ? 0.18 : curr.background.scrim,
                                },
                              }))
                            }
                          >
                            <div
                              className="jfg-wp-thumb"
                              style={{ background: `linear-gradient(135deg, ${char.accent}33, var(--ws-canvas))` }}
                            >
                              <img
                                src={char.wallpaperThumbUrl}
                                alt={isEn ? char.nameEn : char.name}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none'
                                }}
                              />
                              <span className={`jfg-wp-tone-badge is-${meta?.tone ?? 'mid'}`}>{toneLabel}</span>
                              {active ? (
                                <span className="jfg-pack-check">
                                  <Check size={11} aria-hidden="true" />
                                </span>
                              ) : null}
                            </div>
                            <div className="jfg-wp-meta">
                              <span className="jfg-series-dot" style={{ background: char.accent }} />
                              <strong>{isEn ? char.nameEn : char.name}</strong>
                            </div>
                          </button>
                          <button
                            type="button"
                            className="jfg-wp-fav-btn"
                            aria-pressed={isFav}
                            aria-label={isFav ? tr('取消收藏', 'Remove favorite') : tr('加入收藏', 'Add favorite')}
                            onClick={() => setFavoriteIds(toggleFavoriteCharacterId(char.id))}
                          >
                            <Heart size={12} aria-hidden="true" fill={isFav ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </section>

              <section aria-label={tr('内置氛围背景', 'Built-in Background Presets')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <ImageIcon size={14} aria-hidden="true" />
                    {tr('氛围背景预设', 'Atmosphere Presets')}
                  </span>
                  <span className="jfg-section-hint">
                    {tr('自动适配浅色 / 深色模式', 'Adapts to light & dark modes')}
                  </span>
                </div>
                <div className="jfg-bg-grid">
                  <button
                    type="button"
                    className="jfg-bg-card"
                    aria-pressed={appearance.background.type === 'default'}
                    onClick={() =>
                      updateAppearance((curr) => ({
                        ...curr,
                        background: { ...curr.background, type: 'default' },
                      }))
                    }
                  >
                    <div className="jfg-bg-thumb is-default">
                      {appearance.background.type === 'default' ? (
                        <span className="jfg-pack-check">
                          <Check size={11} aria-hidden="true" />
                        </span>
                      ) : null}
                      <span>{tr('原生画布', 'Default')}</span>
                    </div>
                    <div className="jfg-bg-meta">
                      <strong>{tr('默认纯色画布', 'Default Canvas')}</strong>
                      <small>{tr('零叠加，清爽科研底色', 'Clean native backdrop')}</small>
                    </div>
                  </button>

                  {BACKGROUND_PRESETS.map((preset) => {
                    const active =
                      appearance.background.type === 'preset' && appearance.background.presetId === preset.id
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        className="jfg-bg-card"
                        aria-pressed={active}
                        onClick={() =>
                          updateAppearance((curr) => ({
                            ...curr,
                            background: {
                              ...curr.background,
                              type: 'preset',
                              presetId: preset.id,
                              opacity: preset.defaultOpacity,
                              scrim: preset.defaultScrim,
                            },
                          }))
                        }
                      >
                        <div
                          className="jfg-bg-thumb"
                          style={{ background: isDark ? preset.previewDark : preset.previewLight }}
                        >
                          {active ? (
                            <span className="jfg-pack-check">
                              <Check size={11} aria-hidden="true" />
                            </span>
                          ) : null}
                        </div>
                        <div className="jfg-bg-meta">
                          <strong>{isEn ? preset.nameEn : preset.name}</strong>
                          <small>{isEn ? preset.taglineEn : preset.tagline}</small>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section aria-label={tr('自定义背景图片', 'Custom Wallpaper Image')}>
                <div className="jfg-section-head">
                  <span className="jfg-section-title">
                    <Upload size={14} aria-hidden="true" />
                    {tr('自定义壁纸图片', 'Custom Wallpaper')}
                  </span>
                  <span className="jfg-section-hint">
                    {tr('支持本地上传（自动压缩）或图片链接', 'Upload local image (auto-compressed) or paste URL')}
                  </span>
                </div>
                <div className="jfg-upload-row">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="jfg-sr-only"
                    onChange={(e) => void handleUploadFile(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    className="jfg-action-btn is-primary"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={13} aria-hidden="true" />
                    <span>{uploading ? tr('处理中…', 'Processing…') : tr('上传本地图片', 'Upload Image')}</span>
                  </button>
                  <input
                    type="url"
                    className="jfg-text-input jfg-url-input"
                    value={urlDraft}
                    placeholder={tr('输入图片 URL 地址', 'Paste image URL')}
                    aria-label={tr('背景图片链接', 'Wallpaper URL')}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') applyCustomUrl()
                    }}
                  />
                  <button type="button" className="jfg-action-btn" onClick={applyCustomUrl}>
                    {tr('应用链接', 'Use URL')}
                  </button>
                  {appearance.background.type === 'custom-image' && appearance.background.imageUrl ? (
                    <button
                      type="button"
                      className="jfg-action-btn"
                      onClick={() => {
                        setUrlDraft('')
                        updateAppearance((curr) => ({
                          ...curr,
                          background: { ...curr.background, type: 'default', imageUrl: '' },
                        }))
                      }}
                    >
                      {tr('清除', 'Clear')}
                    </button>
                  ) : null}
                </div>
                {uploadError ? <p className="jfg-error-text" role="alert">{uploadError}</p> : null}

                {appearance.background.type !== 'default' ? (
                  <div className="jfg-sliders-grid">
                    <label className="jfg-slider-item">
                      <div>
                        <span>{tr('背景强度', 'Opacity')}</span>
                        <strong>{Math.round(appearance.background.opacity * 100)}%</strong>
                      </div>
                      <input
                        type="range"
                        min={0.1}
                        max={1}
                        step={0.05}
                        value={appearance.background.opacity}
                        onChange={(e) =>
                          updateAppearance((curr) => ({
                            ...curr,
                            background: { ...curr.background, opacity: Number.parseFloat(e.target.value) },
                          }))
                        }
                      />
                    </label>
                    <label className="jfg-slider-item">
                      <div>
                        <span>{tr('模糊虚化', 'Blur')}</span>
                        <strong>{appearance.background.blur}px</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        step={1}
                        value={appearance.background.blur}
                        onChange={(e) =>
                          updateAppearance((curr) => ({
                            ...curr,
                            background: { ...curr.background, blur: Number.parseInt(e.target.value, 10) },
                          }))
                        }
                      />
                    </label>
                    <label className="jfg-slider-item">
                      <div>
                        <span>{tr('可读性遮罩', 'Scrim')}</span>
                        <strong>{Math.round(appearance.background.scrim * 100)}%</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={0.75}
                        step={0.05}
                        value={appearance.background.scrim}
                        onChange={(e) =>
                          updateAppearance((curr) => ({
                            ...curr,
                            background: { ...curr.background, scrim: Number.parseFloat(e.target.value) },
                          }))
                        }
                      />
                    </label>
                  </div>
                ) : null}
              </section>
            </>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  )
}
