import type { FlowGraphFrameGeometry, FlowMinimapHighlight } from './contract.js'

const jobFrameLastUrl = new URL('../assets/job-frame-last.png', import.meta.url).href
const jobFrameBestUrl = new URL('../assets/job-frame-best.png', import.meta.url).href
const jobFrameBothUrl = new URL('../assets/job-frame-both.png', import.meta.url).href
const jobFrameFinalUrl = new URL('../assets/job-frame-final.png', import.meta.url).href

const jobFrameCharLastUrl = new URL('../assets/job-frame-character-last.webp', import.meta.url).href
const jobFrameCharBestUrl = new URL('../assets/job-frame-character-best.webp', import.meta.url).href
const jobFrameCharBothUrl = new URL('../assets/job-frame-animated.webp', import.meta.url).href
const jobFrameCharFinalUrl = new URL('../assets/job-frame-character-final.webp', import.meta.url).href

const finalAiGptClean = new URL('../assets/frames/final-ai-gpt-clean.png', import.meta.url).href
const finalAiGptAnim = new URL('../assets/frames/final-ai-gpt-animated.webp', import.meta.url).href
const finalAiQwenClean = new URL('../assets/frames/final-ai-qwen-clean.png', import.meta.url).href
const finalAiQwenAnim = new URL('../assets/frames/final-ai-qwen-animated.webp', import.meta.url).href
const finalAiDoubaoClean = new URL('../assets/frames/final-ai-doubao-clean.png', import.meta.url).href
const finalAiDoubaoAnim = new URL('../assets/frames/final-ai-doubao-animated.webp', import.meta.url).href
const finalAiGrokClean = new URL('../assets/frames/final-ai-grok-clean.png', import.meta.url).href
const finalAiGrokAnim = new URL('../assets/frames/final-ai-grok-animated.webp', import.meta.url).href
const finalAiGlmClean = new URL('../assets/frames/final-ai-glm-clean.png', import.meta.url).href
const finalAiGlmAnim = new URL('../assets/frames/final-ai-glm-animated.webp', import.meta.url).href

const finalMygoTomoriClean = new URL('../assets/frames/final-mygo-tomori-clean.png', import.meta.url).href
const finalMygoTomoriAnim = new URL('../assets/frames/final-mygo-tomori-animated.webp', import.meta.url).href
const finalMygoAnonClean = new URL('../assets/frames/final-mygo-anon-clean.png', import.meta.url).href
const finalMygoAnonAnim = new URL('../assets/frames/final-mygo-anon-animated.webp', import.meta.url).href
const finalMygoRaanaClean = new URL('../assets/frames/final-mygo-raana-clean.png', import.meta.url).href
const finalMygoRaanaAnim = new URL('../assets/frames/final-mygo-raana-animated.webp', import.meta.url).href
const finalMygoSoyoClean = new URL('../assets/frames/final-mygo-soyo-clean.png', import.meta.url).href
const finalMygoSoyoAnim = new URL('../assets/frames/final-mygo-soyo-animated.webp', import.meta.url).href
const finalMygoTakiClean = new URL('../assets/frames/final-mygo-taki-clean.png', import.meta.url).href
const finalMygoTakiAnim = new URL('../assets/frames/final-mygo-taki-animated.webp', import.meta.url).href

const finalAveUikaClean = new URL('../assets/frames/final-avemujica-uika-clean.png', import.meta.url).href
const finalAveUikaAnim = new URL('../assets/frames/final-avemujica-uika-animated.webp', import.meta.url).href
const finalAveMutsumiClean = new URL('../assets/frames/final-avemujica-mutsumi-clean.png', import.meta.url).href
const finalAveMutsumiAnim = new URL('../assets/frames/final-avemujica-mutsumi-animated.webp', import.meta.url).href
const finalAveUmiriClean = new URL('../assets/frames/final-avemujica-umiri-clean.png', import.meta.url).href
const finalAveUmiriAnim = new URL('../assets/frames/final-avemujica-umiri-animated.webp', import.meta.url).href
const finalAveNyamuClean = new URL('../assets/frames/final-avemujica-nyamu-clean.png', import.meta.url).href
const finalAveNyamuAnim = new URL('../assets/frames/final-avemujica-nyamu-animated.webp', import.meta.url).href
const finalAveSakikoClean = new URL('../assets/frames/final-avemujica-sakiko-clean.png', import.meta.url).href
const finalAveSakikoAnim = new URL('../assets/frames/final-avemujica-sakiko-animated.webp', import.meta.url).href

export type JobFrameSlot = FlowMinimapHighlight
export type JobFramePackId = 'classic' | 'animated'
export type FinalMapSeriesId = 'ai' | 'mygo' | 'avemujica'

export const JOB_FRAME_SKIN_STORAGE_KEY = 'smart_l4.job-frame-skin.v1'
export const JOB_FRAME_CONFIG_STORAGE_KEY = 'smart_l4.job-frame-config.v1'

export interface FinalMapThemeSpec {
  id: string
  series: FinalMapSeriesId
  name: string
  nameEn: string
  accent: string
  classicUrl: string
  animatedUrl: string
}

export const FINAL_MAP_THEMES: readonly FinalMapThemeSpec[] = [
  { id: 'ai-gemini', series: 'ai', name: 'Gemini', nameEn: 'Gemini', accent: '#9333EA', classicUrl: jobFrameFinalUrl, animatedUrl: jobFrameCharFinalUrl },
  { id: 'ai-gpt', series: 'ai', name: 'GPT', nameEn: 'GPT', accent: '#10A37F', classicUrl: finalAiGptClean, animatedUrl: finalAiGptAnim },
  { id: 'ai-qwen', series: 'ai', name: 'Qwen · 通义', nameEn: 'Qwen', accent: '#6366F1', classicUrl: finalAiQwenClean, animatedUrl: finalAiQwenAnim },
  { id: 'ai-doubao', series: 'ai', name: 'Doubao · 豆包', nameEn: 'Doubao', accent: '#3B82F6', classicUrl: finalAiDoubaoClean, animatedUrl: finalAiDoubaoAnim },
  { id: 'ai-grok', series: 'ai', name: 'Grok', nameEn: 'Grok', accent: '#64748B', classicUrl: finalAiGrokClean, animatedUrl: finalAiGrokAnim },
  { id: 'ai-glm', series: 'ai', name: 'GLM · 智谱', nameEn: 'GLM', accent: '#0EA5E9', classicUrl: finalAiGlmClean, animatedUrl: finalAiGlmAnim },
  { id: 'mygo-tomori', series: 'mygo', name: '高松灯', nameEn: 'Tomori', accent: '#77BBDD', classicUrl: finalMygoTomoriClean, animatedUrl: finalMygoTomoriAnim },
  { id: 'mygo-anon', series: 'mygo', name: '千早爱音', nameEn: 'Anon', accent: '#FF8899', classicUrl: finalMygoAnonClean, animatedUrl: finalMygoAnonAnim },
  { id: 'mygo-raana', series: 'mygo', name: '要乐奈', nameEn: 'Raana', accent: '#77DD77', classicUrl: finalMygoRaanaClean, animatedUrl: finalMygoRaanaAnim },
  { id: 'mygo-soyo', series: 'mygo', name: '长崎爽世', nameEn: 'Soyo', accent: '#FFDD88', classicUrl: finalMygoSoyoClean, animatedUrl: finalMygoSoyoAnim },
  { id: 'mygo-taki', series: 'mygo', name: '椎名立希', nameEn: 'Taki', accent: '#7777AA', classicUrl: finalMygoTakiClean, animatedUrl: finalMygoTakiAnim },
  { id: 'avemujica-uika', series: 'avemujica', name: '三角初华', nameEn: 'Uika', accent: '#BB9955', classicUrl: finalAveUikaClean, animatedUrl: finalAveUikaAnim },
  { id: 'avemujica-mutsumi', series: 'avemujica', name: '若叶睦', nameEn: 'Mutsumi', accent: '#779977', classicUrl: finalAveMutsumiClean, animatedUrl: finalAveMutsumiAnim },
  { id: 'avemujica-umiri', series: 'avemujica', name: '八幡海铃', nameEn: 'Umiri', accent: '#335566', classicUrl: finalAveUmiriClean, animatedUrl: finalAveUmiriAnim },
  { id: 'avemujica-nyamu', series: 'avemujica', name: '祐天寺若麦', nameEn: 'Nyamu', accent: '#AA4477', classicUrl: finalAveNyamuClean, animatedUrl: finalAveNyamuAnim },
  { id: 'avemujica-sakiko', series: 'avemujica', name: '丰川祥子', nameEn: 'Sakiko', accent: '#6688CC', classicUrl: finalAveSakikoClean, animatedUrl: finalAveSakikoAnim },
] as const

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
    description: '专属角色动图外框，支持 AI 娘、MyGO!!!!! 与 Ave Mujica 全系列。',
    descriptionEn: 'Animated chibi frames including AI-tan, MyGO!!!!!, and Ave Mujica.',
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

export function selectionForPack(packId: JobFramePackId): JobFrameSelection {
  return { latest: packId, 'best-res': packId, both: packId, 'final-map': packId }
}

export function unifiedPackIdOf(selection: JobFrameSelection): JobFramePackId | 'custom' {
  if (
    selection.latest === selection['best-res']
    && selection.latest === selection.both
    && selection.latest === selection['final-map']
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

export function resolveJobFrameVariant(
  selection: JobFrameSelection,
  slot: JobFrameSlot,
): JobFrameVariantStyle {
  if (slot === 'final-map') {
    const { theme, mode } = parseFinalStyleId(selection['final-map'])
    return resolveFinalThemeVariant(theme, mode)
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
      const parsed = JSON.parse(raw) as Partial<Record<'latest' | 'best-res' | 'both' | 'final-map', unknown>>
      if (
        isJobFramePackId(parsed.latest)
        && isJobFramePackId(parsed['best-res'])
        && isJobFramePackId(parsed.both)
      ) {
        return {
          latest: parsed.latest,
          'best-res': parsed['best-res'],
          both: parsed.both,
          'final-map': isJobFrameFinalStyleId(parsed['final-map']) ? parsed['final-map'] : parsed.both,
        }
      }
    }
    const legacy = window.localStorage.getItem(JOB_FRAME_SKIN_STORAGE_KEY)
    return selectionForPack(legacy === 'animated' ? 'animated' : 'classic')
  } catch {
    return selectionForPack('classic')
  }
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
}

export function saveJobFrameSelection(selection: JobFrameSelection) {
  try {
    window.localStorage.setItem(JOB_FRAME_CONFIG_STORAGE_KEY, JSON.stringify(selection))
    const unified = unifiedPackIdOf(selection)
    if (unified === 'classic' || unified === 'animated') {
      window.localStorage.setItem(JOB_FRAME_SKIN_STORAGE_KEY, unified)
    }
  } catch {
    // 忽略存储受限环境
  }
  applyJobFrameSelection(selection)
}
