import {
  applyAppearanceConfig,
  cloneDefaultAppearance,
  sanitizeAppearanceConfig,
  type AppearanceConfig,
} from './appearanceSkins.js'
import {
  CHARACTER_MAP,
  CHARACTER_ROSTER,
  CHARACTER_SERIES,
  getCharacterById,
  getCharacterSeries,
  getCharacterSlotUrl,
  type CharacterFrameEntry,
  type CharacterSeriesId,
  type CharacterSeriesSpec,
} from './characterRoster.js'
import type { FlowGraphFrameGeometry, FlowMinimapHighlight } from './contract.js'

const jobFrameLastUrl = new URL('../assets/job-frame-last.png', import.meta.url).href
const jobFrameBestUrl = new URL('../assets/job-frame-best.png', import.meta.url).href
const jobFrameBothUrl = new URL('../assets/job-frame-both.png', import.meta.url).href
const jobFrameFinalUrl = new URL('../assets/job-frame-final.png', import.meta.url).href

const jobFrameCharLastUrl = new URL('../assets/job-frame-character-last.webp', import.meta.url).href
const jobFrameCharBestUrl = new URL('../assets/job-frame-character-best.webp', import.meta.url).href
const jobFrameCharBothUrl = new URL('../assets/job-frame-animated.webp', import.meta.url).href
const jobFrameCharFinalUrl = new URL('../assets/job-frame-character-final.webp', import.meta.url).href

export type JobFrameSlot = FlowMinimapHighlight
export type JobFramePackId = 'classic' | 'animated'
export type FinalMapSeriesId = CharacterSeriesId

export const JOB_FRAME_SKIN_STORAGE_KEY = 'smart_l4.job-frame-skin.v1'
export const JOB_FRAME_CONFIG_STORAGE_KEY = 'smart_l4.job-frame-config.v1'
export const FAVORITE_CHARACTERS_STORAGE_KEY = 'smart_l4.favorite-characters.v1'

export {
  CHARACTER_ROSTER,
  CHARACTER_SERIES,
  getCharacterById,
  getCharacterSeries,
  getCharacterSlotUrl,
  type CharacterFrameEntry,
  type CharacterSeriesId,
  type CharacterSeriesSpec,
}

export interface FinalMapThemeSpec {
  id: string
  series: FinalMapSeriesId
  name: string
  nameEn: string
  accent: string
  classicUrl: string
  animatedUrl: string
  hasOwnClassic: boolean
}

export const FINAL_MAP_THEMES: readonly FinalMapThemeSpec[] = CHARACTER_ROSTER.map((char) => ({
  id: char.id,
  series: char.series,
  name: char.name,
  nameEn: char.nameEn,
  accent: char.accent,
  classicUrl: char.classicFinalUrl ?? jobFrameFinalUrl,
  animatedUrl: char.finalMapUrl,
  hasOwnClassic: Boolean(char.classicFinalUrl),
}))

const FINAL_THEME_MAP = new Map<string, FinalMapThemeSpec>(
  FINAL_MAP_THEMES.map((theme) => [theme.id, theme]),
)

export type JobFrameFinalStyleId = JobFramePackId | `${string}:${JobFramePackId}`

export interface JobFrameVariantStyle {
  imageUrl: string | null
  cssInset: string | null
  gridMarginTop: number
  geometry: FlowGraphFrameGeometry | null
}

export interface JobFramePackSpec {
  id: JobFramePackId
  name: string
  nameEn: string
  badge: string
  badgeEn: string
  description: string
  descriptionEn: string
  accent: string
  previewSlot: JobFrameSlot
  variants: Record<JobFrameSlot, JobFrameVariantStyle>
}

export interface JobFrameSelection {
  latest: JobFramePackId
  'best-res': JobFramePackId
  both: JobFramePackId
  'final-map': JobFrameFinalStyleId
  /** Optional character ID for `latest` slot when mode is `animated` */
  latestCharId?: string
  /** Optional character ID for `best-res` slot when mode is `animated` */
  bestResCharId?: string
  appearance?: AppearanceConfig
}

const CLASSIC_GEOMETRY: FlowGraphFrameGeometry = {
  frameInset: { top: 48, right: 19, bottom: 16, left: 19 },
  portInset: { top: 19, right: 9, bottom: 11, left: 10 },
  flatTopPorts: true,
}

const CHARACTER_LAYOUT_GAPS = {
  rowGap: 136,
  columnGap: 40,
  rootGap: 136,
  wrapRowGap: 136,
} as const

const CHARACTER_LAST_GEOMETRY: FlowGraphFrameGeometry = {
  frameInset: { top: 122, right: 18, bottom: 18, left: 19 },
  portInset: { top: 19, right: 9, bottom: 11, left: 10 },
  charBoxes: [{ left: 204, top: -124, width: 110, height: 106 }],
  flatTopPorts: true,
  layoutGaps: CHARACTER_LAYOUT_GAPS,
}

const CHARACTER_BEST_GEOMETRY: FlowGraphFrameGeometry = {
  frameInset: { top: 126, right: 19, bottom: 16, left: 19 },
  portInset: { top: 19, right: 9, bottom: 11, left: 10 },
  charBoxes: [{ left: -8, top: -126, width: 124, height: 108 }],
  flatTopPorts: true,
  layoutGaps: CHARACTER_LAYOUT_GAPS,
}

const CHARACTER_BOTH_GEOMETRY: FlowGraphFrameGeometry = {
  frameInset: { top: 123, right: 15, bottom: 14, left: 15 },
  portInset: { top: 18, right: 8, bottom: 11, left: 10 },
  charBoxes: [
    { left: -6, top: -124, width: 108, height: 106 },
    { left: 198, top: -124, width: 118, height: 106 },
  ],
  flatTopPorts: true,
  layoutGaps: CHARACTER_LAYOUT_GAPS,
}

const CHARACTER_FINAL_GEOMETRY: FlowGraphFrameGeometry = {
  frameInset: { top: 131, right: 19, bottom: 16, left: 19 },
  portInset: { top: 19, right: 9, bottom: 11, left: 10 },
  charBoxes: [{ left: -6, top: -127, width: 124, height: 108 }],
  flatTopPorts: true,
  layoutGaps: CHARACTER_LAYOUT_GAPS,
}

export const JOB_FRAME_PACKS: readonly JobFramePackSpec[] = [
  {
    id: 'classic',
    name: '经典科技框',
    nameEn: 'Classic Tech',
    badge: '经典',
    badgeEn: 'Classic',
    description: '高辨识度科技相框，轻量无遮挡。',
    descriptionEn: 'High-contrast tech frames with minimal footprint.',
    accent: '#0284C7',
    previewSlot: 'both',
    variants: {
      latest: { imageUrl: jobFrameLastUrl, cssInset: '-48px -19px -16px -19px', gridMarginTop: 48, geometry: CLASSIC_GEOMETRY },
      'best-res': { imageUrl: jobFrameBestUrl, cssInset: '-48px -19px -16px -19px', gridMarginTop: 48, geometry: CLASSIC_GEOMETRY },
      both: { imageUrl: jobFrameBothUrl, cssInset: '-48px -19px -16px -19px', gridMarginTop: 48, geometry: CLASSIC_GEOMETRY },
      'final-map': { imageUrl: jobFrameFinalUrl, cssInset: '-48px -19px -16px -19px', gridMarginTop: 48, geometry: CLASSIC_GEOMETRY },
    },
  },
  {
    id: 'animated',
    name: '萌系角色框',
    nameEn: 'Character Edition',
    badge: '角色皮肤',
    badgeEn: 'Character',
    description: '18 大系列 103 位角色，支持三格式（Last / Best / Final）自由切换。',
    descriptionEn: '103 animated characters across 18 series with Last / Best / Final frame formats.',
    accent: '#F59E0B',
    previewSlot: 'both',
    variants: {
      latest: { imageUrl: jobFrameCharLastUrl, cssInset: '-131px -18px -18px -19px', gridMarginTop: 131, geometry: CHARACTER_LAST_GEOMETRY },
      'best-res': { imageUrl: jobFrameCharBestUrl, cssInset: '-126px -19px -16px -19px', gridMarginTop: 126, geometry: CHARACTER_BEST_GEOMETRY },
      both: { imageUrl: jobFrameCharBothUrl, cssInset: '-123px -15px -14px -15px', gridMarginTop: 123, geometry: CHARACTER_BOTH_GEOMETRY },
      'final-map': { imageUrl: jobFrameCharFinalUrl, cssInset: '-131px -19px -16px -19px', gridMarginTop: 131, geometry: CHARACTER_FINAL_GEOMETRY },
    },
  },
] as const

const PACK_MAP = new Map<JobFramePackId, JobFramePackSpec>(
  JOB_FRAME_PACKS.map((pack) => [pack.id, pack]),
)

export function isJobFramePackId(value: unknown): value is JobFramePackId {
  return typeof value === 'string' && PACK_MAP.has(value as JobFramePackId)
}

export function isJobFrameFinalStyleId(value: unknown): value is JobFrameFinalStyleId {
  if (isJobFramePackId(value)) return true
  if (typeof value !== 'string') return false
  const colon = value.lastIndexOf(':')
  if (colon <= 0) return false
  const themeId = value.slice(0, colon)
  const mode = value.slice(colon + 1)
  return FINAL_THEME_MAP.has(themeId) && isJobFramePackId(mode)
}

export function parseFinalStyleId(styleId: JobFrameFinalStyleId): {
  theme: FinalMapThemeSpec
  mode: JobFramePackId
} {
  if (styleId === 'classic' || styleId === 'animated') {
    return { theme: FINAL_MAP_THEMES[0]!, mode: styleId }
  }
  const colon = styleId.lastIndexOf(':')
  const themeId = colon > 0 ? styleId.slice(0, colon) : ''
  const mode = colon > 0 ? styleId.slice(colon + 1) : 'classic'
  return {
    theme: FINAL_THEME_MAP.get(themeId) ?? FINAL_MAP_THEMES[0]!,
    mode: isJobFramePackId(mode) ? mode : 'classic',
  }
}

export function makeFinalStyleId(themeId: string, mode: JobFramePackId): JobFrameFinalStyleId {
  if (themeId === 'ai-gemini' || !FINAL_THEME_MAP.has(themeId)) return mode
  return `${themeId}:${mode}`
}

export function getJobFramePack(id: JobFramePackId): JobFramePackSpec {
  return PACK_MAP.get(id) ?? JOB_FRAME_PACKS[0]!
}

export function selectionForPack(packId: JobFramePackId, appearance?: AppearanceConfig): JobFrameSelection {
  return {
    latest: packId,
    'best-res': packId,
    both: packId,
    'final-map': packId,
    appearance: appearance ? sanitizeAppearanceConfig(appearance) : cloneDefaultAppearance(),
  }
}

export function selectionWithCharacterAllSlots(
  selection: JobFrameSelection,
  charId: string,
): JobFrameSelection {
  const char = CHARACTER_MAP.get(charId)
  if (!char) return selection
  return {
    ...selection,
    latest: 'animated',
    'best-res': 'animated',
    'final-map': makeFinalStyleId(char.id, 'animated'),
    latestCharId: char.id,
    bestResCharId: char.id,
  }
}

export function selectionWithCharacterFullBundle(
  selection: JobFrameSelection,
  charId: string,
): JobFrameSelection {
  const char = CHARACTER_MAP.get(charId)
  if (!char) return selection
  const appearance = getSelectionAppearance(selection)
  return {
    ...selectionWithCharacterAllSlots(selection, char.id),
    appearance: {
      ...appearance,
      theme: {
        ...appearance.theme,
        mode: 'character',
        characterId: char.id,
      },
      background: {
        ...appearance.background,
        type: 'character-wallpaper',
        characterId: char.id,
        imageTone: 'auto',
        adaptiveBlend: true,
        opacity: appearance.background.type === 'default' ? 0.48 : appearance.background.opacity,
        scrim: appearance.background.type === 'default' ? 0.18 : appearance.background.scrim,
      },
    },
  }
}

export interface CuratedBundleSpec {
  id: string
  characterId: string
  name: string
  nameEn: string
  tagline: string
  taglineEn: string
  scope: 'canvas' | 'global'
  gridStyle: 'grid' | 'dots' | 'none'
  opacity: number
  scrim: number
  blur: number
  focalPosition: string
}

export const CURATED_BUNDLES: readonly CuratedBundleSpec[] = [
  {
    id: 'mygo-starlight',
    characterId: 'mygo-tomori',
    name: '星空 Livehouse',
    nameEn: 'Starlight Livehouse',
    tagline: '高松灯全套 · 柔雾星空画布',
    taglineEn: 'Tomori full set · twilight livehouse backdrop',
    scope: 'canvas',
    gridStyle: 'dots',
    opacity: 0.5,
    scrim: 0.16,
    blur: 0,
    focalPosition: '50% 24%',
  },
  {
    id: 'avemujica-masquerade',
    characterId: 'avemujica-sakiko',
    name: '哥特假面舞台',
    nameEn: 'Gothic Masquerade',
    tagline: '丰川祥子全套 · 深邃酒红毛玻璃',
    taglineEn: 'Sakiko full set · velvet glass stage',
    scope: 'global',
    gridStyle: 'none',
    opacity: 0.46,
    scrim: 0.22,
    blur: 2,
    focalPosition: '50% 24%',
  },
  {
    id: 'frieren-meadow',
    characterId: 'frieren-frieren',
    name: '苍月草花海',
    nameEn: 'Blue-Moon Meadow',
    tagline: '芙莉莲全套 · 清透水彩科研风',
    taglineEn: 'Frieren full set · airy watercolor lab',
    scope: 'canvas',
    gridStyle: 'grid',
    opacity: 0.45,
    scrim: 0.14,
    blur: 0,
    focalPosition: '50% 24%',
  },
  {
    id: 'ai-cryo-lab',
    characterId: 'ai-gemini',
    name: '极光科研室',
    nameEn: 'Aurora Cryo Lab',
    tagline: 'Gemini 娘全套 · 精密点阵画布',
    taglineEn: 'Gemini-tan full set · precision studio dots',
    scope: 'canvas',
    gridStyle: 'dots',
    opacity: 0.48,
    scrim: 0.16,
    blur: 0,
    focalPosition: '50% 24%',
  },
  {
    id: 'wuwa-jinzhou',
    characterId: 'wuwa-jinhsi',
    name: '今州云海',
    nameEn: 'Jinzhou Sea of Clouds',
    tagline: '今汐全套 · 苍白水墨微光',
    taglineEn: 'Jinhsi full set · ethereal ink-wash glow',
    scope: 'global',
    gridStyle: 'dots',
    opacity: 0.44,
    scrim: 0.2,
    blur: 1,
    focalPosition: '50% 24%',
  },
  {
    id: 'fsn-fuyuki',
    characterId: 'fsn-saber_artoria',
    name: '冬木月夜',
    nameEn: 'Fuyuki Moonlit Bridge',
    tagline: '阿尔托莉雅全套 · 皇家蓝金粒子',
    taglineEn: 'Saber full set · royal blue & golden mana',
    scope: 'canvas',
    gridStyle: 'grid',
    opacity: 0.5,
    scrim: 0.18,
    blur: 0,
    focalPosition: '50% 24%',
  },
] as const

export function selectionFromCuratedBundle(
  selection: JobFrameSelection,
  bundleId: string,
): JobFrameSelection {
  const bundle = CURATED_BUNDLES.find((item) => item.id === bundleId)
  if (!bundle) return selection
  const base = selectionWithCharacterFullBundle(selection, bundle.characterId)
  const appearance = getSelectionAppearance(base)
  return {
    ...base,
    appearance: {
      ...appearance,
      background: {
        ...appearance.background,
        scope: bundle.scope,
        gridStyle: bundle.gridStyle,
        opacity: bundle.opacity,
        scrim: bundle.scrim,
        blur: bundle.blur,
        focalPosition: bundle.focalPosition,
      },
    },
  }
}

export function readFavoriteCharacterIds(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITE_CHARACTERS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string' && CHARACTER_MAP.has(id))
  } catch {
    return []
  }
}

export function saveFavoriteCharacterIds(ids: readonly string[]): string[] {
  const unique = Array.from(new Set(ids.filter((id) => CHARACTER_MAP.has(id))))
  try {
    window.localStorage.setItem(FAVORITE_CHARACTERS_STORAGE_KEY, JSON.stringify(unique))
  } catch {
    // 忽略受限存储环境
  }
  return unique
}

export function toggleFavoriteCharacterId(charId: string): string[] {
  if (!CHARACTER_MAP.has(charId)) return readFavoriteCharacterIds()
  const current = readFavoriteCharacterIds()
  const next = current.includes(charId)
    ? current.filter((id) => id !== charId)
    : [...current, charId]
  return saveFavoriteCharacterIds(next)
}

export function stepCharacterWallpaper(
  selection: JobFrameSelection,
  mode: 'next' | 'random' = 'next',
  favoriteIds?: readonly string[],
): JobFrameSelection {
  const appearance = getSelectionAppearance(selection)
  const currentId = appearance.background.characterId
  const currentChar = CHARACTER_MAP.get(currentId) ?? CHARACTER_ROSTER[0]!
  const scope = appearance.background.slideshow?.scope ?? 'series'

  let pool: readonly CharacterFrameEntry[] = CHARACTER_ROSTER
  if (scope === 'series') {
    pool = CHARACTER_ROSTER.filter((c) => c.series === currentChar.series)
  } else if (scope === 'favorites') {
    const favs = (favoriteIds ?? readFavoriteCharacterIds())
      .map((id) => CHARACTER_MAP.get(id))
      .filter((c): c is CharacterFrameEntry => Boolean(c))
    if (favs.length > 0) pool = favs
  }
  if (pool.length === 0) pool = CHARACTER_ROSTER

  let target: CharacterFrameEntry
  if (pool.length === 1) {
    target = pool[0]!
  } else if (mode === 'random') {
    const candidates = pool.filter((c) => c.id !== currentChar.id)
    target = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0]!
  } else {
    const idx = pool.findIndex((c) => c.id === currentChar.id)
    target = pool[(idx + 1) % pool.length]!
  }

  return {
    ...selection,
    appearance: {
      ...appearance,
      theme:
        appearance.theme.mode === 'character'
          ? { ...appearance.theme, characterId: target.id }
          : appearance.theme,
      background: {
        ...appearance.background,
        type: 'character-wallpaper',
        characterId: target.id,
        imageTone: 'auto',
        adaptiveBlend: true,
        opacity: appearance.background.type === 'default' ? 0.48 : appearance.background.opacity,
        scrim: appearance.background.type === 'default' ? 0.18 : appearance.background.scrim,
      },
    },
  }
}

export function exportSelectionJson(
  selection: JobFrameSelection,
  options?: { includeDataUrl?: boolean },
): string {
  const appearance = getSelectionAppearance(selection)
  const includeDataUrl = options?.includeDataUrl ?? false
  const sanitized: JobFrameSelection = {
    ...selection,
    appearance: {
      ...appearance,
      background: {
        ...appearance.background,
        imageUrl:
          !includeDataUrl && appearance.background.imageUrl.startsWith('data:')
            ? ''
            : appearance.background.imageUrl,
      },
    },
  }
  return JSON.stringify(sanitized, null, 2)
}

export function importSelectionJson(raw: string): JobFrameSelection | null {
  try {
    const parsed = JSON.parse(raw) as Partial<
      Record<'latest' | 'best-res' | 'both' | 'final-map' | 'latestCharId' | 'bestResCharId' | 'appearance', unknown>
    >
    if (
      !parsed
      || typeof parsed !== 'object'
      || !isJobFramePackId(parsed.latest)
      || !isJobFramePackId(parsed['best-res'])
      || !isJobFramePackId(parsed.both)
    ) {
      return null
    }
    const latestCharId =
      typeof parsed.latestCharId === 'string' && CHARACTER_MAP.has(parsed.latestCharId)
        ? parsed.latestCharId
        : undefined
    const bestResCharId =
      typeof parsed.bestResCharId === 'string' && CHARACTER_MAP.has(parsed.bestResCharId)
        ? parsed.bestResCharId
        : undefined
    return {
      latest: parsed.latest,
      'best-res': parsed['best-res'],
      both: parsed.both,
      'final-map': isJobFrameFinalStyleId(parsed['final-map']) ? parsed['final-map'] : parsed.both,
      ...(latestCharId ? { latestCharId } : {}),
      ...(bestResCharId ? { bestResCharId } : {}),
      appearance: sanitizeAppearanceConfig(parsed.appearance),
    }
  } catch {
    return null
  }
}

export function getSelectionAppearance(selection: JobFrameSelection): AppearanceConfig {
  return sanitizeAppearanceConfig(selection.appearance)
}

export function resetThemeToHost(selection: JobFrameSelection): JobFrameSelection {
  const appearance = getSelectionAppearance(selection)
  if (appearance.theme.mode === 'host') return selection
  return {
    ...selection,
    appearance: {
      ...appearance,
      theme: {
        ...appearance.theme,
        mode: 'host',
      },
    },
  }
}

export function unifiedPackIdOf(selection: JobFrameSelection): JobFramePackId | 'custom' {
  if (
    selection.latest === selection['best-res']
    && selection.latest === selection.both
    && selection.latest === selection['final-map']
    && !selection.latestCharId
    && !selection.bestResCharId
  ) {
    return selection.latest
  }
  return 'custom'
}

export function resolveFinalThemeVariant(
  theme: FinalMapThemeSpec,
  mode: JobFramePackId,
): JobFrameVariantStyle {
  if (mode === 'animated') {
    return {
      imageUrl: theme.animatedUrl,
      cssInset: '-131px -19px -16px -19px',
      gridMarginTop: 131,
      geometry: CHARACTER_FINAL_GEOMETRY,
    }
  }
  return {
    imageUrl: theme.classicUrl,
    cssInset: '-48px -19px -16px -19px',
    gridMarginTop: 48,
    geometry: CLASSIC_GEOMETRY,
  }
}

export function resolveCharacterSlotVariant(
  char: CharacterFrameEntry,
  slot: 'latest' | 'best-res' | 'final-map',
  mode: JobFramePackId = 'animated',
): JobFrameVariantStyle {
  if (slot === 'final-map') {
    const theme = FINAL_THEME_MAP.get(char.id)
    if (theme) return resolveFinalThemeVariant(theme, mode)
    return {
      imageUrl: mode === 'animated' ? char.finalMapUrl : (char.classicFinalUrl ?? jobFrameFinalUrl),
      cssInset: mode === 'animated' ? '-131px -19px -16px -19px' : '-48px -19px -16px -19px',
      gridMarginTop: mode === 'animated' ? 131 : 48,
      geometry: mode === 'animated' ? CHARACTER_FINAL_GEOMETRY : CLASSIC_GEOMETRY,
    }
  }
  if (mode === 'classic') {
    return getJobFramePack('classic').variants[slot]
  }
  if (slot === 'latest') {
    return {
      imageUrl: char.latestUrl,
      cssInset: '-131px -18px -18px -19px',
      gridMarginTop: 131,
      geometry: CHARACTER_LAST_GEOMETRY,
    }
  }
  return {
    imageUrl: char.bestResUrl,
    cssInset: '-126px -19px -16px -19px',
    gridMarginTop: 126,
    geometry: CHARACTER_BEST_GEOMETRY,
  }
}

export function resolveJobFrameVariant(
  selection: JobFrameSelection,
  slot: JobFrameSlot,
): JobFrameVariantStyle {
  if (slot === 'final-map') {
    const { theme, mode } = parseFinalStyleId(selection['final-map'])
    return resolveFinalThemeVariant(theme, mode)
  }
  if (slot === 'latest' && selection.latest === 'animated' && selection.latestCharId) {
    const char = CHARACTER_MAP.get(selection.latestCharId)
    if (char) return resolveCharacterSlotVariant(char, 'latest', 'animated')
  }
  if (slot === 'best-res' && selection['best-res'] === 'animated' && selection.bestResCharId) {
    const char = CHARACTER_MAP.get(selection.bestResCharId)
    if (char) return resolveCharacterSlotVariant(char, 'best-res', 'animated')
  }
  return getJobFramePack(selection[slot]).variants[slot]
}

export function resolveFlowGraphFrameMetrics(
  selection: JobFrameSelection,
): Record<JobFrameSlot, FlowGraphFrameGeometry | null> {
  return {
    latest: resolveJobFrameVariant(selection, 'latest').geometry,
    'best-res': resolveJobFrameVariant(selection, 'best-res').geometry,
    both: resolveJobFrameVariant(selection, 'both').geometry,
    'final-map': resolveJobFrameVariant(selection, 'final-map').geometry,
  }
}

export function readJobFrameSelection(): JobFrameSelection {
  try {
    const raw = window.localStorage.getItem(JOB_FRAME_CONFIG_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<
        Record<'latest' | 'best-res' | 'both' | 'final-map' | 'latestCharId' | 'bestResCharId' | 'appearance', unknown>
      >
      if (
        isJobFramePackId(parsed.latest)
        && isJobFramePackId(parsed['best-res'])
        && isJobFramePackId(parsed.both)
      ) {
        const latestCharId =
          typeof parsed.latestCharId === 'string' && CHARACTER_MAP.has(parsed.latestCharId)
            ? parsed.latestCharId
            : undefined
        const bestResCharId =
          typeof parsed.bestResCharId === 'string' && CHARACTER_MAP.has(parsed.bestResCharId)
            ? parsed.bestResCharId
            : undefined
        return {
          latest: parsed.latest,
          'best-res': parsed['best-res'],
          both: parsed.both,
          'final-map': isJobFrameFinalStyleId(parsed['final-map']) ? parsed['final-map'] : parsed.both,
          ...(latestCharId ? { latestCharId } : {}),
          ...(bestResCharId ? { bestResCharId } : {}),
          appearance: sanitizeAppearanceConfig(parsed.appearance),
        }
      }
    }
    const legacy = window.localStorage.getItem(JOB_FRAME_SKIN_STORAGE_KEY)
    return selectionForPack(legacy === 'animated' ? 'animated' : 'classic')
  } catch {
    return selectionForPack('classic')
  }
}

let lastAppliedAppearance: AppearanceConfig | null = null
let lastAppliedSelection: JobFrameSelection | null = null
let themeObserverInstalled = false
let slideshowTimerId: number | null = null
let slideshowTimerKey = ''

function resolveCharacterAccentById(characterId: string): string {
  return FINAL_THEME_MAP.get(characterId)?.accent ?? FINAL_MAP_THEMES[0]!.accent
}

function resolveCharacterWallpaperById(characterId: string): string | undefined {
  return CHARACTER_MAP.get(characterId)?.wallpaperUrl
}

function preloadWallpaperAndApply(nextSelection: JobFrameSelection) {
  const nextAppearance = getSelectionAppearance(nextSelection)
  const url = resolveCharacterWallpaperById(nextAppearance.background.characterId)
  if (!url || typeof Image === 'undefined') {
    saveJobFrameSelection(nextSelection)
    return
  }
  const img = new Image()
  let settled = false
  const commit = () => {
    if (settled) return
    settled = true
    saveJobFrameSelection(nextSelection)
  }
  img.onload = commit
  img.onerror = commit
  img.src = url
  if (img.complete) commit()
}

function syncWallpaperSlideshowTimer(selection: JobFrameSelection) {
  if (typeof window === 'undefined') return
  const appearance = getSelectionAppearance(selection)
  const slide = appearance.background.slideshow
  const active = appearance.background.type === 'character-wallpaper' && Boolean(slide?.enabled)
  const nextKey = active ? `${slide!.intervalMinutes}:${slide!.scope}` : ''
  if (nextKey === slideshowTimerKey) return
  if (slideshowTimerId !== null) {
    window.clearInterval(slideshowTimerId)
    slideshowTimerId = null
  }
  slideshowTimerKey = nextKey
  if (!active || !slide) return
  const intervalMs = Math.max(60_000, Math.round(slide.intervalMinutes * 60_000))
  slideshowTimerId = window.setInterval(() => {
    if (typeof document !== 'undefined' && document.hidden) return
    if (!lastAppliedSelection) return
    const next = stepCharacterWallpaper(lastAppliedSelection, 'next', readFavoriteCharacterIds())
    preloadWallpaperAndApply(next)
  }, intervalMs)
}

function ensureThemeObserver() {
  if (themeObserverInstalled || typeof document === 'undefined' || typeof MutationObserver === 'undefined') {
    return
  }
  themeObserverInstalled = true
  const observer = new MutationObserver(() => {
    if (lastAppliedAppearance) {
      applyAppearanceConfig(lastAppliedAppearance, resolveCharacterAccentById, resolveCharacterWallpaperById)
    }
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
}

export function applyJobFrameSelection(selection: JobFrameSelection) {
  const root = document.documentElement
  const unified = unifiedPackIdOf(selection)
  root.dataset.jobFrameSkin = unified
  root.dataset.jobFrameLatest = selection.latest
  root.dataset.jobFrameBest = selection['best-res']
  root.dataset.jobFrameBoth = selection.both
  root.dataset.jobFrameFinal = parseFinalStyleId(selection['final-map']).mode

  const latestStyle = resolveJobFrameVariant(selection, 'latest')
  const bestStyle = resolveJobFrameVariant(selection, 'best-res')
  const bothStyle = resolveJobFrameVariant(selection, 'both')
  const finalStyle = resolveJobFrameVariant(selection, 'final-map')

  const setSlotVars = (prefix: string, style: JobFrameVariantStyle) => {
    if (style.imageUrl && style.cssInset) {
      root.style.setProperty(`--job-frame-${prefix}-img`, `url("${style.imageUrl}")`)
      root.style.setProperty(`--job-frame-${prefix}-inset`, style.cssInset)
    } else {
      root.style.removeProperty(`--job-frame-${prefix}-img`)
      root.style.removeProperty(`--job-frame-${prefix}-inset`)
    }
  }
  setSlotVars('latest', latestStyle)
  setSlotVars('best', bestStyle)
  setSlotVars('both', bothStyle)
  setSlotVars('final', finalStyle)

  root.style.setProperty('--job-frame-grid-margin-top', `${bestStyle.gridMarginTop}px`)
  root.style.setProperty('--job-frame-grid-final-margin-top', `${finalStyle.gridMarginTop}px`)

  const appearance = getSelectionAppearance(selection)
  lastAppliedSelection = selection
  lastAppliedAppearance = appearance
  ensureThemeObserver()
  applyAppearanceConfig(appearance, resolveCharacterAccentById, resolveCharacterWallpaperById)
  syncWallpaperSlideshowTimer(selection)
}

const selectionListeners = new Set<(next: JobFrameSelection) => void>()
let storageSyncInstalled = false

function notifySelectionListeners(next: JobFrameSelection) {
  for (const listener of selectionListeners) {
    try {
      listener(next)
    } catch {
      // 单个监听异常不影响其余订阅者
    }
  }
}

function ensureStorageSyncListener() {
  if (storageSyncInstalled || typeof window === 'undefined') return
  storageSyncInstalled = true
  window.addEventListener('storage', (event) => {
    if (event.key !== JOB_FRAME_CONFIG_STORAGE_KEY) return
    const next = readJobFrameSelection()
    applyJobFrameSelection(next)
    notifySelectionListeners(next)
  })
}

export function isCharacterWallpaperActive(selection: JobFrameSelection): boolean {
  return getSelectionAppearance(selection).background.type === 'character-wallpaper'
}

export function subscribeJobFrameSelectionChange(
  listener: (next: JobFrameSelection) => void,
): () => void {
  selectionListeners.add(listener)
  ensureStorageSyncListener()
  return () => {
    selectionListeners.delete(listener)
  }
}

export function saveJobFrameSelection(selection: JobFrameSelection) {
  try {
    window.localStorage.setItem(JOB_FRAME_CONFIG_STORAGE_KEY, JSON.stringify(selection))
    const unified = unifiedPackIdOf(selection)
    if (unified === 'classic' || unified === 'animated') {
      window.localStorage.setItem(JOB_FRAME_SKIN_STORAGE_KEY, unified)
    }
  } catch {
    // 忽略存储受限或图片超配额环境
  }
  applyJobFrameSelection(selection)
  notifySelectionListeners(selection)
}
