import { Bookmark, Check, Layers, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import type { JobFrameGalleryDialogHostProps } from './contract.js'
import {
  FINAL_MAP_THEMES,
  getJobFramePack,
  JOB_FRAME_PACKS,
  makeFinalStyleId,
  parseFinalStyleId,
  resolveFinalThemeVariant,
  resolveJobFrameVariant,
  selectionForPack,
  unifiedPackIdOf,
  type FinalMapSeriesId,
  type FinalMapThemeSpec,
  type JobFramePackId,
  type JobFrameSelection,
  type JobFrameSlot,
} from './jobFrameSkins.js'
import './jobFrameGallery.css'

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
      {hasFrame ? (
        <div
          className="jfg-mini-frame"
          style={{
            inset: frameInset,
            backgroundImage: `url("${imageUrl}")`,
          }}
          aria-hidden="true"
        />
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

function MiniFramePreview({
  packId,
  slot,
  cardWidth = 114,
  cardHeight = 84,
}: {
  packId: JobFramePackId
  slot: JobFrameSlot
  cardWidth?: number
  cardHeight?: number
}) {
  const variant = getJobFramePack(packId).variants[slot]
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

const SERIES_TABS: ReadonlyArray<{
  id: 'all' | FinalMapSeriesId
  label: string
  labelEn: string
}> = [
  { id: 'all', label: '全部', labelEn: 'All' },
  { id: 'ai', label: 'AI 娘', labelEn: 'AI-tan' },
  { id: 'mygo', label: 'MyGO!!!!!', labelEn: 'MyGO!!!!!' },
  { id: 'avemujica', label: 'Ave Mujica', labelEn: 'Ave Mujica' },
]

function seriesLabel(series: FinalMapSeriesId, isEn: boolean): string {
  if (series === 'ai') return isEn ? 'AI-tan' : 'AI 娘'
  if (series === 'mygo') return 'MyGO!!!!!'
  return 'Ave Mujica'
}

export function jobFrameSelectionSummary(selection: JobFrameSelection, locale: 'zh' | 'en'): string {
  const isEn = locale === 'en'
  const unified = unifiedPackIdOf(selection)
  if (unified !== 'custom') {
    const pack = getJobFramePack(unified)
    return isEn ? pack.nameEn : pack.name
  }
  const { theme } = parseFinalStyleId(selection['final-map'])
  if (theme.id !== 'ai-gemini') {
    return isEn ? theme.nameEn : theme.name
  }
  return isEn ? 'Custom Mix' : '自定义搭配'
}

export function JobFrameGalleryDialog({
  open,
  locale,
  selection,
  onChange,
  onClose,
}: JobFrameGalleryDialogHostProps<JobFrameSelection>) {
  const isEn = locale === 'en'
  const tr = (zh: string, en: string) => (isEn ? en : zh)
  const unifiedPack = unifiedPackIdOf(selection)
  const activeFinal = parseFinalStyleId(selection['final-map'])
  const [seriesFilter, setSeriesFilter] = useState<'all' | FinalMapSeriesId>('all')
  const [finalBrowseMode, setFinalBrowseMode] = useState<JobFramePackId>(activeFinal.mode)

  useEffect(() => {
    setFinalBrowseMode(activeFinal.mode)
  }, [activeFinal.mode])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open || typeof document === 'undefined') return null

  const filteredFinalThemes: readonly FinalMapThemeSpec[] =
    seriesFilter === 'all'
      ? FINAL_MAP_THEMES
      : FINAL_MAP_THEMES.filter((item) => item.series === seriesFilter)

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
              <h2>{tr('Job 标记框画廊', 'Job Frame Gallery')}</h2>
              <p>
                {tr(
                  '一键切换整套主题外框，或为 Last Job / 最高分辨率 / 双冠 / Final Map 单独挑选样式。',
                  'Apply a full frame pack in one click, or customize Last Job, Best Resolution, Dual Crown, and Final Map independently.',
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="jfg-close"
            aria-label={tr('关闭', 'Close')}
            onClick={onClose}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="jfg-body">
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
                    onClick={() => onChange(selectionForPack(pack.id))}
                  >
                    <div className="jfg-pack-stage">
                      {active ? (
                        <span className="jfg-pack-check">
                          <Check size={12} aria-hidden="true" />
                          {tr('已启用', 'Active')}
                        </span>
                      ) : null}
                      <MiniFramePreview packId={pack.id} slot={pack.previewSlot} />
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
                const variant = resolveJobFrameVariant(selection, slot.id)
                return (
                  <div key={slot.id} className={`jfg-slot-card is-${slot.id}`}>
                    <div className="jfg-slot-stage">
                      <MiniFramePreview packId={activePackId} slot={slot.id} cardWidth={108} cardHeight={79} />
                    </div>
                    <div className="jfg-slot-info">
                      <div className="jfg-slot-label">
                        <span>{isEn ? slot.labelEn : slot.label}</span>
                        <small>{variant.geometry ? (isEn ? slot.hintEn : slot.hint) : tr('已隐藏外框', 'Frame hidden')}</small>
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

          <section aria-label={tr('Final Map 专属画廊', 'Final Map Gallery')}>
            <div className="jfg-section-head jfg-final-head">
              <span className="jfg-section-title">
                <Bookmark size={14} aria-hidden="true" style={{ color: activeFinal.theme.accent }} />
                {tr('Final Map 专属画廊', 'Final Map Gallery')}
                <span className="jfg-final-current">
                  {isEn ? activeFinal.theme.nameEn : activeFinal.theme.name}
                  {' · '}
                  {activeFinal.mode === 'animated' ? tr('角色动图', 'Animated Chibi') : tr('无人物静框', 'Clean Frame')}
                </span>
              </span>
              <div className="jfg-final-controls">
                <div className="jfg-series-tabs" role="tablist" aria-label={tr('Final Map 系列筛选', 'Filter Final Map series')}>
                  {SERIES_TABS.map((tab) => {
                    const count =
                      tab.id === 'all'
                        ? FINAL_MAP_THEMES.length
                        : FINAL_MAP_THEMES.filter((item) => item.series === tab.id).length
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={seriesFilter === tab.id}
                        className="jfg-series-tab"
                        onClick={() => setSeriesFilter(tab.id)}
                      >
                        <span>{isEn ? tab.labelEn : tab.label}</span>
                        <small>{count}</small>
                      </button>
                    )
                  })}
                </div>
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
                    {tr('无人物静框', 'Clean Frame')}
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
                    {tr('角色动图', 'Animated Chibi')}
                  </button>
                </div>
              </div>
            </div>

            <div className="jfg-final-grid">
              {filteredFinalThemes.map((theme) => {
                const targetStyleId = makeFinalStyleId(theme.id, finalBrowseMode)
                const isSelected = activeFinal.theme.id === theme.id && activeFinal.mode === finalBrowseMode
                const variant = resolveFinalThemeVariant(theme, finalBrowseMode)
                return (
                  <button
                    key={`${theme.id}-${finalBrowseMode}`}
                    type="button"
                    className="jfg-final-card"
                    style={{ ['--jfg-accent' as string]: theme.accent }}
                    aria-pressed={isSelected}
                    onClick={() => onChange({ ...selection, 'final-map': targetStyleId })}
                  >
                    <div className={`jfg-final-stage${finalBrowseMode === 'animated' ? ' is-animated' : ''}`}>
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
                      <strong>{isEn ? theme.nameEn : theme.name}</strong>
                      <span className="jfg-final-series">{seriesLabel(theme.series, isEn)}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </div>,
    document.body,
  )
}
