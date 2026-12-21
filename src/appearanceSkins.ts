import {
  classifyWallpaperTone,
  getCharacterWallpaperMeta,
  inferWallpaperMetaFromPath,
  type WallpaperTone,
} from './wallpaperMeta.js'

export type AppearanceThemeMode = 'host' | 'preset' | 'character' | 'custom'
export type CanvasBackgroundType = 'default' | 'preset' | 'character-wallpaper' | 'custom-image'
export type CanvasBackgroundScope = 'canvas' | 'global'
export type CanvasGridStyle = 'grid' | 'dots' | 'none'
export type WallpaperToneMode = 'auto' | WallpaperTone
export type WallpaperSlideshowScope = 'series' | 'favorites' | 'all'

export interface WallpaperSlideshowConfig {
  enabled: boolean
  intervalMinutes: number
  scope: WallpaperSlideshowScope
}

export interface AppearanceThemeConfig {
  mode: AppearanceThemeMode
  presetId: string
  characterId: string
  customHex: string
}

export interface CanvasBackgroundConfig {
  type: CanvasBackgroundType
  presetId: string
  /** 当 type === 'character-wallpaper' 时生效的角色 ID */
  characterId: string
  scope: CanvasBackgroundScope
  gridStyle: CanvasGridStyle
  imageUrl: string
  opacity: number
  blur: number
  scrim: number
  /** 深浅主题自适应融合（边缘羽化 + 分区可读遮罩 + 明暗动态调色） */
  adaptiveBlend: boolean
  /** 壁纸明暗模式：auto 时自动采用上传分析或角色元数据 */
  imageTone: WallpaperToneMode
  /** 上传或路径推断出的壁纸明暗分级 */
  detectedTone?: WallpaperTone
  /** 边缘主色（可选） */
  edgeColor?: string
  /** 焦点定位，例如 50% 24% 避免裁切人物面部 */
  focalPosition?: string
  /** 动态壁纸自动轮播设置 */
  slideshow?: WallpaperSlideshowConfig
}

export interface AppearanceConfig {
  theme: AppearanceThemeConfig
  background: CanvasBackgroundConfig
}

export interface ThemePresetSpec {
  id: string
  name: string
  nameEn: string
  tagline: string
  taglineEn: string
  swatch: string
  accentLight: string
  accentDark: string
  ctaFromLight: string
  ctaViaLight: string
  ctaToLight: string
  ctaFromDark: string
  ctaViaDark: string
  ctaToDark: string
  /** 可选：温和调整画布与表面底色，形成完整氛围 */
  canvasLight?: string
  canvasDark?: string
  cardLight?: string
  cardDark?: string
  sidebarLight?: string
  sidebarDark?: string
}

export interface BackgroundPresetSpec {
  id: string
  name: string
  nameEn: string
  tagline: string
  taglineEn: string
  previewLight: string
  previewDark: string
  /** 支持 `{{accent}}` 占位符，运行时替换为当前生效强调色 */
  cssImageLight: string
  cssImageDark: string
  defaultOpacity: number
  defaultScrim: number
}

export const DEFAULT_APPEARANCE_CONFIG: AppearanceConfig = {
  theme: {
    mode: 'host',
    presetId: 'cryo-aurora',
    characterId: 'ai-gemini',
    customHex: '#0D9488',
  },
  background: {
    type: 'default',
    presetId: 'aurora-mesh',
    characterId: 'ai-gemini',
    scope: 'canvas',
    gridStyle: 'grid',
    imageUrl: '',
    opacity: 0.55,
    blur: 0,
    scrim: 0.12,
    adaptiveBlend: true,
    imageTone: 'auto',
    slideshow: {
      enabled: false,
      intervalMinutes: 15,
      scope: 'series',
    },
  },
}

export const THEME_PRESETS: readonly ThemePresetSpec[] = [
  {
    id: 'cryo-aurora',
    name: '极光冰川',
    nameEn: 'Aurora Ice',
    tagline: '冰蓝冷调 · 清透科研感',
    taglineEn: 'Crisp glacier cyan & cool lab surfaces',
    swatch: '#0284C7',
    accentLight: '#0284C7',
    accentDark: '#38BDF8',
    ctaFromLight: '#0EA5E9',
    ctaViaLight: '#0284C7',
    ctaToLight: '#2DD4BF',
    ctaFromDark: '#0369A1',
    ctaViaDark: '#0284C7',
    ctaToDark: '#14B8A6',
    canvasLight: '#F1F7FC',
    canvasDark: '#060D16',
    cardLight: '#FFFFFF',
    cardDark: '#0D1724',
    sidebarLight: '#F8FBFF',
    sidebarDark: '#09111C',
  },
  {
    id: 'sakura-studio',
    name: '樱雪画室',
    nameEn: 'Sakura Studio',
    tagline: '柔粉暖白 · 轻盈二次元氛围',
    taglineEn: 'Soft blush pink & airy studio tones',
    swatch: '#EC4899',
    accentLight: '#DB2777',
    accentDark: '#F472B6',
    ctaFromLight: '#EC4899',
    ctaViaLight: '#F43F5E',
    ctaToLight: '#FB7185',
    ctaFromDark: '#BE185D',
    ctaViaDark: '#DB2777',
    ctaToDark: '#F472B6',
    canvasLight: '#FDF6F9',
    canvasDark: '#140A12',
    cardLight: '#FFFFFF',
    cardDark: '#1D101B',
    sidebarLight: '#FFF9FB',
    sidebarDark: '#170C15',
  },
  {
    id: 'cyber-midnight',
    name: '赛博午夜',
    nameEn: 'Cyber Midnight',
    tagline: '电光靛蓝 · 高能控制台',
    taglineEn: 'Electric indigo with sharp neon contrast',
    swatch: '#6366F1',
    accentLight: '#4F46E5',
    accentDark: '#818CF8',
    ctaFromLight: '#4F46E5',
    ctaViaLight: '#6366F1',
    ctaToLight: '#06B6D4',
    ctaFromDark: '#3730A3',
    ctaViaDark: '#4F46E5',
    ctaToDark: '#0891B2',
    canvasLight: '#F3F4FC',
    canvasDark: '#08091A',
    cardLight: '#FFFFFF',
    cardDark: '#11142B',
    sidebarLight: '#F8F8FE',
    sidebarDark: '#0C0E20',
  },
  {
    id: 'warm-parchment',
    name: '暖纸护眼',
    nameEn: 'Warm Paper',
    tagline: '琥珀米纸 · 长时间阅览舒适',
    taglineEn: 'Amber ink on gentle parchment surfaces',
    swatch: '#D97706',
    accentLight: '#B45309',
    accentDark: '#FBBF24',
    ctaFromLight: '#D97706',
    ctaViaLight: '#EA580C',
    ctaToLight: '#F59E0B',
    ctaFromDark: '#92400E',
    ctaViaDark: '#B45309',
    ctaToDark: '#D97706',
    canvasLight: '#FAF6EE',
    canvasDark: '#13100B',
    cardLight: '#FFFDF9',
    cardDark: '#1C1711',
    sidebarLight: '#FCF9F2',
    sidebarDark: '#17130D',
  },
  {
    id: 'forest-moss',
    name: '森系苔原',
    nameEn: 'Forest Moss',
    tagline: '翡翠松绿 · 沉静自然质感',
    taglineEn: 'Calm emerald green & organic balance',
    swatch: '#059669',
    accentLight: '#047857',
    accentDark: '#34D399',
    ctaFromLight: '#059669',
    ctaViaLight: '#10B981',
    ctaToLight: '#14B8A6',
    ctaFromDark: '#065F46',
    ctaViaDark: '#047857',
    ctaToDark: '#0D9488',
    canvasLight: '#F2F9F5',
    canvasDark: '#07120E',
    cardLight: '#FFFFFF',
    cardDark: '#0F1D17',
    sidebarLight: '#F7FCF9',
    sidebarDark: '#0A1611',
  },
  {
    id: 'amethyst-nebula',
    name: '紫晶星云',
    nameEn: 'Amethyst Nebula',
    tagline: '幻紫星光 · 梦幻通透层次',
    taglineEn: 'Luminous violet with soft nebula accents',
    swatch: '#9333EA',
    accentLight: '#7E22CE',
    accentDark: '#C084FC',
    ctaFromLight: '#7C3AED',
    ctaViaLight: '#9333EA',
    ctaToLight: '#EC4899',
    ctaFromDark: '#581C87',
    ctaViaDark: '#7E22CE',
    ctaToDark: '#BE185D',
    canvasLight: '#F8F5FD',
    canvasDark: '#0F0917',
    cardLight: '#FFFFFF',
    cardDark: '#181024',
    sidebarLight: '#FBF9FE',
    sidebarDark: '#130C1D',
  },
] as const

export const BACKGROUND_PRESETS: readonly BackgroundPresetSpec[] = [
  {
    id: 'character-glow',
    name: '主题应援光晕',
    nameEn: 'Theme Accent Glow',
    tagline: '随当前主题 / 角色色自动联动',
    taglineEn: 'Adapts dynamically to active theme or character color',
    previewLight:
      'radial-gradient(circle at 18% 22%, color-mix(in srgb, var(--theme-accent) 26%, transparent), transparent 56%), radial-gradient(circle at 82% 78%, color-mix(in srgb, var(--theme-accent) 18%, transparent), transparent 58%), linear-gradient(135deg, #f8fafc, #eef2ff)',
    previewDark:
      'radial-gradient(circle at 18% 22%, color-mix(in srgb, var(--theme-accent) 34%, transparent), transparent 56%), radial-gradient(circle at 82% 78%, color-mix(in srgb, var(--theme-accent) 24%, transparent), transparent 58%), linear-gradient(135deg, #070b12, #111827)',
    cssImageLight:
      'radial-gradient(64% 58% at 14% 16%, rgba({{accentRgb}}, 0.26), transparent 70%), radial-gradient(56% 52% at 86% 84%, rgba({{accentRgb}}, 0.20), transparent 72%), radial-gradient(48% 42% at 78% 14%, rgba({{accentRgb}}, 0.14), transparent 68%)',
    cssImageDark:
      'radial-gradient(64% 58% at 14% 16%, rgba({{accentRgb}}, 0.34), transparent 70%), radial-gradient(56% 52% at 86% 84%, rgba({{accentRgb}}, 0.24), transparent 72%), radial-gradient(48% 42% at 78% 14%, rgba({{accentRgb}}, 0.18), transparent 68%)',
    defaultOpacity: 0.9,
    defaultScrim: 0,
  },
  {
    id: 'aurora-mesh',
    name: '极光柔雾',
    nameEn: 'Aurora Mesh',
    tagline: '青蓝与星紫交织的流动极光',
    taglineEn: 'Flowing cyan, sky blue, and soft violet aurora',
    previewLight:
      'radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.36), transparent 55%), radial-gradient(circle at 84% 28%, rgba(168, 85, 247, 0.26), transparent 52%), radial-gradient(circle at 52% 88%, rgba(45, 212, 191, 0.32), transparent 56%), #f4f7fb',
    previewDark:
      'radial-gradient(circle at 15% 20%, rgba(14, 165, 233, 0.38), transparent 55%), radial-gradient(circle at 84% 28%, rgba(139, 92, 246, 0.32), transparent 52%), radial-gradient(circle at 52% 88%, rgba(20, 184, 166, 0.34), transparent 56%), #060b14',
    cssImageLight:
      'radial-gradient(56% 52% at 14% 18%, rgba(56, 189, 248, 0.32), transparent 68%), radial-gradient(50% 48% at 85% 22%, rgba(168, 85, 247, 0.24), transparent 68%), radial-gradient(60% 50% at 50% 92%, rgba(45, 212, 191, 0.28), transparent 70%)',
    cssImageDark:
      'radial-gradient(56% 52% at 14% 18%, rgba(14, 165, 233, 0.36), transparent 68%), radial-gradient(50% 48% at 85% 22%, rgba(139, 92, 246, 0.30), transparent 68%), radial-gradient(60% 50% at 50% 92%, rgba(20, 184, 166, 0.30), transparent 70%)',
    defaultOpacity: 0.85,
    defaultScrim: 0,
  },
  {
    id: 'sakura-mist',
    name: '樱粉晨雾',
    nameEn: 'Sakura Mist',
    tagline: '淡粉与晴空蓝的柔和渐变',
    taglineEn: 'Pastel cherry blossom with morning sky gradient',
    previewLight:
      'radial-gradient(circle at 20% 18%, rgba(244, 114, 182, 0.34), transparent 56%), radial-gradient(circle at 82% 76%, rgba(125, 211, 252, 0.32), transparent 58%), #fff7fa',
    previewDark:
      'radial-gradient(circle at 20% 18%, rgba(219, 39, 119, 0.36), transparent 56%), radial-gradient(circle at 82% 76%, rgba(56, 189, 248, 0.24), transparent 58%), #130912',
    cssImageLight:
      'radial-gradient(58% 54% at 18% 16%, rgba(244, 114, 182, 0.30), transparent 70%), radial-gradient(56% 52% at 84% 82%, rgba(125, 211, 252, 0.28), transparent 70%), linear-gradient(135deg, rgba(255, 241, 247, 0.72), rgba(240, 249, 255, 0.72))',
    cssImageDark:
      'radial-gradient(58% 54% at 18% 16%, rgba(219, 39, 119, 0.34), transparent 70%), radial-gradient(56% 52% at 84% 82%, rgba(56, 189, 248, 0.22), transparent 70%), linear-gradient(135deg, rgba(28, 12, 24, 0.7), rgba(10, 18, 30, 0.7))',
    defaultOpacity: 0.85,
    defaultScrim: 0,
  },
  {
    id: 'starlight-grid',
    name: '星夜深空',
    nameEn: 'Starlight Cosmos',
    tagline: '深邃靛蓝与细腻星芒光带',
    taglineEn: 'Deep indigo cosmos with luminous nebula glow',
    previewLight:
      'radial-gradient(circle at 26% 24%, rgba(99, 102, 241, 0.30), transparent 52%), radial-gradient(circle at 76% 74%, rgba(14, 165, 233, 0.28), transparent 56%), linear-gradient(160deg, #eef2ff, #e0f2fe)',
    previewDark:
      'radial-gradient(circle at 26% 24%, rgba(99, 102, 241, 0.42), transparent 52%), radial-gradient(circle at 76% 74%, rgba(56, 189, 248, 0.30), transparent 56%), linear-gradient(160deg, #070a19, #0c1428)',
    cssImageLight:
      'radial-gradient(54% 50% at 22% 20%, rgba(99, 102, 241, 0.26), transparent 68%), radial-gradient(58% 52% at 80% 78%, rgba(14, 165, 233, 0.24), transparent 70%), linear-gradient(160deg, rgba(238, 242, 255, 0.65), rgba(224, 242, 254, 0.55))',
    cssImageDark:
      'radial-gradient(54% 50% at 22% 20%, rgba(99, 102, 241, 0.40), transparent 68%), radial-gradient(58% 52% at 80% 78%, rgba(56, 189, 248, 0.28), transparent 70%), linear-gradient(160deg, rgba(8, 11, 28, 0.85), rgba(11, 20, 38, 0.85))',
    defaultOpacity: 0.88,
    defaultScrim: 0,
  },
  {
    id: 'ocean-depth',
    name: '深海微光',
    nameEn: 'Ocean Depth',
    tagline: '静谧青碧与海面折光',
    taglineEn: 'Tranquil teal depths with surface caustic glow',
    previewLight:
      'radial-gradient(circle at 70% 18%, rgba(20, 184, 166, 0.32), transparent 55%), radial-gradient(circle at 22% 84%, rgba(37, 99, 235, 0.24), transparent 58%), #f0fdfa',
    previewDark:
      'radial-gradient(circle at 70% 18%, rgba(20, 184, 166, 0.34), transparent 55%), radial-gradient(circle at 22% 84%, rgba(37, 99, 235, 0.32), transparent 58%), #041017',
    cssImageLight:
      'radial-gradient(58% 52% at 72% 16%, rgba(20, 184, 166, 0.28), transparent 68%), radial-gradient(56% 56% at 20% 86%, rgba(37, 99, 235, 0.20), transparent 70%), linear-gradient(180deg, rgba(240, 253, 250, 0.68), rgba(239, 246, 255, 0.68))',
    cssImageDark:
      'radial-gradient(58% 52% at 72% 16%, rgba(20, 184, 166, 0.32), transparent 68%), radial-gradient(56% 56% at 20% 86%, rgba(37, 99, 235, 0.28), transparent 70%), linear-gradient(180deg, rgba(5, 20, 28, 0.8), rgba(7, 15, 29, 0.8))',
    defaultOpacity: 0.85,
    defaultScrim: 0,
  },
  {
    id: 'sunset-amber',
    name: '落日余晖',
    nameEn: 'Sunset Amber',
    tagline: '温暖琥珀与晚霞玫金',
    taglineEn: 'Warm golden amber with rose dusk horizon',
    previewLight:
      'radial-gradient(circle at 80% 22%, rgba(251, 146, 60, 0.36), transparent 56%), radial-gradient(circle at 20% 80%, rgba(244, 63, 94, 0.24), transparent 56%), #fffaf0',
    previewDark:
      'radial-gradient(circle at 80% 22%, rgba(234, 88, 12, 0.34), transparent 56%), radial-gradient(circle at 20% 80%, rgba(225, 29, 72, 0.28), transparent 56%), #160c09',
    cssImageLight:
      'radial-gradient(58% 50% at 82% 18%, rgba(251, 146, 60, 0.30), transparent 68%), radial-gradient(52% 52% at 18% 82%, rgba(244, 63, 94, 0.20), transparent 70%), linear-gradient(135deg, rgba(255, 251, 235, 0.7), rgba(255, 241, 242, 0.6))',
    cssImageDark:
      'radial-gradient(58% 50% at 82% 18%, rgba(234, 88, 12, 0.32), transparent 68%), radial-gradient(52% 52% at 18% 82%, rgba(225, 29, 72, 0.26), transparent 70%), linear-gradient(135deg, rgba(26, 15, 10, 0.78), rgba(24, 10, 16, 0.78))',
    defaultOpacity: 0.82,
    defaultScrim: 0,
  },
  {
    id: 'prism-pastel',
    name: '棱镜柔彩',
    nameEn: 'Prism Pastel',
    tagline: '薄荷、薰衣草与淡桃三色晕染',
    taglineEn: 'Mint, lavender, and peach prism wash',
    previewLight:
      'radial-gradient(circle at 18% 80%, rgba(52, 211, 153, 0.28), transparent 52%), radial-gradient(circle at 50% 18%, rgba(192, 132, 252, 0.28), transparent 52%), radial-gradient(circle at 86% 74%, rgba(251, 191, 36, 0.26), transparent 54%), #fafafa',
    previewDark:
      'radial-gradient(circle at 18% 80%, rgba(16, 185, 129, 0.26), transparent 52%), radial-gradient(circle at 50% 18%, rgba(168, 85, 247, 0.30), transparent 52%), radial-gradient(circle at 86% 74%, rgba(245, 158, 11, 0.22), transparent 54%), #0c0d14',
    cssImageLight:
      'radial-gradient(52% 48% at 16% 82%, rgba(52, 211, 153, 0.24), transparent 68%), radial-gradient(52% 48% at 50% 14%, rgba(192, 132, 252, 0.24), transparent 68%), radial-gradient(50% 48% at 86% 76%, rgba(251, 191, 36, 0.22), transparent 68%)',
    cssImageDark:
      'radial-gradient(52% 48% at 16% 82%, rgba(16, 185, 129, 0.24), transparent 68%), radial-gradient(52% 48% at 50% 14%, rgba(168, 85, 247, 0.28), transparent 68%), radial-gradient(50% 48% at 86% 76%, rgba(245, 158, 11, 0.20), transparent 68%)',
    defaultOpacity: 0.85,
    defaultScrim: 0,
  },
  {
    id: 'blueprint-lab',
    name: '科研蓝图',
    nameEn: 'Cryo Blueprint',
    tagline: '精密工程图纸微光底纹',
    taglineEn: 'Precision scientific blueprint drafting backdrop',
    previewLight:
      'linear-gradient(to right, rgba(37, 99, 235, 0.11) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(to bottom, rgba(37, 99, 235, 0.11) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(160deg, #eff6ff, #dbeafe)',
    previewDark:
      'linear-gradient(to right, rgba(56, 189, 248, 0.14) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(160deg, #061326, #0a1f3d)',
    cssImageLight:
      'radial-gradient(70% 60% at 50% 0%, rgba(37, 99, 235, 0.16), transparent 72%), linear-gradient(180deg, rgba(239, 246, 255, 0.82), rgba(219, 234, 254, 0.56))',
    cssImageDark:
      'radial-gradient(70% 60% at 50% 0%, rgba(56, 189, 248, 0.22), transparent 72%), linear-gradient(180deg, rgba(7, 22, 44, 0.86), rgba(9, 28, 56, 0.78))',
    defaultOpacity: 0.85,
    defaultScrim: 0,
  },
] as const

const THEME_PRESET_MAP = new Map<string, ThemePresetSpec>(
  THEME_PRESETS.map((item) => [item.id, item]),
)

const BACKGROUND_PRESET_MAP = new Map<string, BackgroundPresetSpec>(
  BACKGROUND_PRESETS.map((item) => [item.id, item]),
)

const MANAGED_THEME_PROPS = [
  '--theme-accent',
  '--theme-accent-strong',
  '--theme-accent-ink',
  '--theme-accent-deep',
  '--theme-accent-bright',
  '--theme-accent-soft',
  '--theme-accent-surface',
  '--theme-accent-border',
  '--theme-accent-border-soft',
  '--theme-accent-border-strong',
  '--theme-accent-on',
  '--theme-cta-from',
  '--theme-cta-via',
  '--theme-cta-to',
  '--background',
  '--ws-canvas',
  '--bg-canvas',
  '--bg-app',
  '--card',
  '--ws-surface-1',
  '--bg-surface',
  '--sidebar',
  '--bg-rail',
  '--skin-grid-color',
] as const

const MANAGED_BG_PROPS = [
  '--skin-bg-image',
  '--skin-bg-size',
  '--skin-bg-position',
  '--skin-bg-opacity',
  '--skin-bg-blur',
  '--skin-bg-filter',
  '--skin-bg-scale',
  '--skin-bg-scrim',
] as const

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

export function isValidHexColor(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.trim())
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ]
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

function mixHex(hexA: string, hexB: string, weightA: number): string {
  const [r1, g1, b1] = hexToRgb(hexA)
  const [r2, g2, b2] = hexToRgb(hexB)
  const w = clamp(weightA, 0, 1)
  return rgbToHex(
    r1 * w + r2 * (1 - w),
    g1 * w + g2 * (1 - w),
    b1 * w + b2 * (1 - w),
  )
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}

/** 保证浅色/深色底上的强调色都具备清晰可读性 */
function deriveAccentPair(rawHex: string): { light: string; dark: string } {
  const safe = isValidHexColor(rawHex) ? rawHex.trim() : '#0D9488'
  const lum = relativeLuminance(safe)
  const light = lum > 0.42 ? mixHex(safe, '#0F172A', 0.62) : safe
  const dark = lum < 0.26 ? mixHex(safe, '#FFFFFF', 0.56) : mixHex(safe, '#FFFFFF', 0.78)
  return { light, dark }
}

export function getThemePreset(id: string): ThemePresetSpec {
  return THEME_PRESET_MAP.get(id) ?? THEME_PRESETS[0]!
}

export function getBackgroundPreset(id: string): BackgroundPresetSpec {
  return BACKGROUND_PRESET_MAP.get(id) ?? BACKGROUND_PRESETS[0]!
}

export function cloneDefaultAppearance(): AppearanceConfig {
  return {
    theme: { ...DEFAULT_APPEARANCE_CONFIG.theme },
    background: { ...DEFAULT_APPEARANCE_CONFIG.background },
  }
}

export function sanitizeAppearanceConfig(raw: unknown): AppearanceConfig {
  const fallback = cloneDefaultAppearance()
  if (!raw || typeof raw !== 'object') return fallback
  const obj = raw as Partial<{
    theme: Partial<AppearanceThemeConfig>
    background: Partial<CanvasBackgroundConfig>
  }>

  const t = obj.theme ?? {}
  const mode: AppearanceThemeMode =
    t.mode === 'host' || t.mode === 'preset' || t.mode === 'character' || t.mode === 'custom'
      ? t.mode
      : fallback.theme.mode
  const presetId = typeof t.presetId === 'string' && THEME_PRESET_MAP.has(t.presetId)
    ? t.presetId
    : fallback.theme.presetId
  const characterId = typeof t.characterId === 'string' && t.characterId.trim()
    ? t.characterId.trim()
    : fallback.theme.characterId
  const customHex = isValidHexColor(t.customHex) ? t.customHex.trim().toUpperCase() : fallback.theme.customHex

  const b = obj.background ?? {}
  const type: CanvasBackgroundType =
    b.type === 'default' || b.type === 'preset' || b.type === 'character-wallpaper' || b.type === 'custom-image'
      ? b.type
      : fallback.background.type
  const bgPresetId = typeof b.presetId === 'string' && BACKGROUND_PRESET_MAP.has(b.presetId)
    ? b.presetId
    : fallback.background.presetId
  const bgCharacterId = typeof b.characterId === 'string' && b.characterId.trim()
    ? b.characterId.trim()
    : fallback.background.characterId
  const scope: CanvasBackgroundScope = b.scope === 'global' ? 'global' : 'canvas'
  const gridStyle: CanvasGridStyle =
    b.gridStyle === 'dots' || b.gridStyle === 'none' ? b.gridStyle : 'grid'
  const imageUrl = typeof b.imageUrl === 'string' ? b.imageUrl.trim() : ''
  const opacity = clamp(typeof b.opacity === 'number' ? b.opacity : fallback.background.opacity, 0.1, 1)
  const blur = clamp(typeof b.blur === 'number' ? b.blur : fallback.background.blur, 0, 24)
  const scrim = clamp(typeof b.scrim === 'number' ? b.scrim : fallback.background.scrim, 0, 0.75)
  const adaptiveBlend = typeof b.adaptiveBlend === 'boolean' ? b.adaptiveBlend : fallback.background.adaptiveBlend
  const imageTone: WallpaperToneMode =
    b.imageTone === 'dark' || b.imageTone === 'mid' || b.imageTone === 'light' || b.imageTone === 'auto'
      ? b.imageTone
      : fallback.background.imageTone
  const detectedTone: WallpaperTone | undefined =
    b.detectedTone === 'dark' || b.detectedTone === 'mid' || b.detectedTone === 'light'
      ? b.detectedTone
      : undefined
  const edgeColor = isValidHexColor(b.edgeColor) ? b.edgeColor.trim() : undefined
  const focalPosition =
    typeof b.focalPosition === 'string' && b.focalPosition.trim().length > 0 && b.focalPosition.trim().length <= 24
      ? b.focalPosition.trim()
      : undefined
  const rawSlide = b.slideshow && typeof b.slideshow === 'object' ? b.slideshow : undefined
  const slideshow: WallpaperSlideshowConfig = {
    enabled: typeof rawSlide?.enabled === 'boolean' ? rawSlide.enabled : false,
    intervalMinutes: clamp(
      typeof rawSlide?.intervalMinutes === 'number' ? rawSlide.intervalMinutes : 15,
      1,
      240,
    ),
    scope:
      rawSlide?.scope === 'all' || rawSlide?.scope === 'favorites' || rawSlide?.scope === 'series'
        ? rawSlide.scope
        : 'series',
  }

  return {
    theme: { mode, presetId, characterId, customHex },
    background: {
      type,
      presetId: bgPresetId,
      characterId: bgCharacterId,
      scope,
      gridStyle,
      imageUrl,
      opacity,
      blur,
      scrim,
      adaptiveBlend,
      imageTone,
      ...(detectedTone ? { detectedTone } : {}),
      ...(edgeColor ? { edgeColor } : {}),
      ...(focalPosition ? { focalPosition } : {}),
      slideshow,
    },
  }
}

export function isCustomAppearanceActive(config: AppearanceConfig): boolean {
  return (
    config.theme.mode !== 'host'
    || config.background.type !== 'default'
    || config.background.gridStyle !== 'grid'
  )
}

function setAccentTokens(
  root: HTMLElement,
  isDark: boolean,
  accentLight: string,
  accentDark: string,
  cta?: {
    fromLight: string
    viaLight: string
    toLight: string
    fromDark: string
    viaDark: string
    toDark: string
  },
) {
  const pick = (lightVal: string, darkVal: string) => (isDark ? darkVal : lightVal)
  const strongLight = mixHex(accentLight, '#0F172A', 0.82)
  const strongDark = mixHex(accentDark, '#0F172A', 0.84)
  const inkLight = mixHex(accentLight, '#0F172A', 0.78)
  const inkDark = mixHex(accentDark, '#FFFFFF', 0.68)
  const deepLight = mixHex(accentLight, '#0F172A', 0.68)
  const brightLight = mixHex(accentLight, '#FFFFFF', 0.86)
  const softLight = mixHex(accentLight, '#FFFFFF', 0.18)
  const softDark = mixHex(accentDark, '#0B1220', 0.24)
  const surfaceLight = mixHex(accentLight, '#FFFFFF', 0.08)
  const surfaceDark = mixHex(accentDark, '#0B1220', 0.18)
  const borderLight = mixHex(accentLight, '#FFFFFF', 0.45)
  const borderDark = mixHex(accentDark, '#0F172A', 0.48)
  const borderSoftLight = mixHex(accentLight, '#FFFFFF', 0.28)
  const borderSoftDark = mixHex(accentDark, '#0F172A', 0.34)
  const onLight = relativeLuminance(accentLight) > 0.52 ? '#0F172A' : '#FFFFFF'
  const onDark = relativeLuminance(accentDark) > 0.45 ? '#071018' : '#FFFFFF'

  root.style.setProperty('--theme-accent', pick(accentLight, accentDark))
  root.style.setProperty('--theme-accent-strong', pick(strongLight, strongDark))
  root.style.setProperty('--theme-accent-ink', pick(inkLight, inkDark))
  root.style.setProperty('--theme-accent-deep', pick(deepLight, inkDark))
  root.style.setProperty('--theme-accent-bright', pick(brightLight, accentDark))
  root.style.setProperty('--theme-accent-soft', pick(softLight, softDark))
  root.style.setProperty('--theme-accent-surface', pick(surfaceLight, surfaceDark))
  root.style.setProperty('--theme-accent-border', pick(borderLight, borderDark))
  root.style.setProperty('--theme-accent-border-soft', pick(borderSoftLight, borderSoftDark))
  root.style.setProperty('--theme-accent-border-strong', pick(accentLight, borderDark))
  root.style.setProperty('--theme-accent-on', pick(onLight, onDark))

  const fromLight = cta?.fromLight ?? mixHex(accentLight, '#1D4ED8', 0.72)
  const viaLight = cta?.viaLight ?? accentLight
  const toLight = cta?.toLight ?? mixHex(accentLight, '#FFFFFF', 0.74)
  const fromDark = cta?.fromDark ?? mixHex(accentLight, '#0F172A', 0.72)
  const viaDark = cta?.viaDark ?? mixHex(accentLight, '#0F172A', 0.85)
  const toDark = cta?.toDark ?? accentLight

  root.style.setProperty('--theme-cta-from', pick(fromLight, fromDark))
  root.style.setProperty('--theme-cta-via', pick(viaLight, viaDark))
  root.style.setProperty('--theme-cta-to', pick(toLight, toDark))

  const [lr, lg, lb] = hexToRgb(accentLight)
  const [dr, dg, db] = hexToRgb(accentDark)
  root.style.setProperty(
    '--skin-grid-color',
    pick(`rgba(${lr}, ${lg}, ${lb}, 0.085)`, `rgba(${dr}, ${dg}, ${db}, 0.08)`),
  )
  root.dataset.skinGridColor = 'custom'
}

function escapeCssUrl(url: string): string {
  return url.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\r|\n/g, '')
}

export function isSafeBackgroundUrl(url: string): boolean {
  const trimmed = url.trim()
  if (!trimmed) return false
  return (
    trimmed.startsWith('data:image/')
    || trimmed.startsWith('https://')
    || trimmed.startsWith('http://')
    || trimmed.startsWith('/')
  )
}

export function applyAppearanceConfig(
  config: AppearanceConfig,
  resolveCharacterAccent: (characterId: string) => string,
  resolveCharacterWallpaper?: (characterId: string) => string | undefined,
) {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  for (const prop of MANAGED_THEME_PROPS) {
    root.style.removeProperty(prop)
  }
  for (const prop of MANAGED_BG_PROPS) {
    root.style.removeProperty(prop)
  }
  delete root.dataset.skinTheme
  delete root.dataset.skinGridColor
  delete root.dataset.skinGrid
  delete root.dataset.skinBg
  delete root.dataset.skinBgScope
  delete root.dataset.skinBgBlend

  const isDarkTheme = root.dataset.theme === 'dark'
  let activeAccentLight = '#0D9488'
  let activeAccentDark = '#2DD4BF'

  if (config.theme.mode === 'preset') {
    const preset = getThemePreset(config.theme.presetId)
    root.dataset.skinTheme = `preset:${preset.id}`
    activeAccentLight = preset.accentLight
    activeAccentDark = preset.accentDark
    setAccentTokens(root, isDarkTheme, preset.accentLight, preset.accentDark, {
      fromLight: preset.ctaFromLight,
      viaLight: preset.ctaViaLight,
      toLight: preset.ctaToLight,
      fromDark: preset.ctaFromDark,
      viaDark: preset.ctaViaDark,
      toDark: preset.ctaToDark,
    })
    if (preset.canvasLight && preset.canvasDark) {
      const canvasVal = isDarkTheme ? preset.canvasDark : preset.canvasLight
      root.style.setProperty('--background', canvasVal)
      root.style.setProperty('--ws-canvas', canvasVal)
      root.style.setProperty('--bg-canvas', canvasVal)
      root.style.setProperty('--bg-app', canvasVal)
    }
    if (preset.cardLight && preset.cardDark) {
      const cardVal = isDarkTheme ? preset.cardDark : preset.cardLight
      root.style.setProperty('--card', cardVal)
      root.style.setProperty('--ws-surface-1', cardVal)
      root.style.setProperty('--bg-surface', cardVal)
    }
    if (preset.sidebarLight && preset.sidebarDark) {
      const sideVal = isDarkTheme ? preset.sidebarDark : preset.sidebarLight
      root.style.setProperty('--sidebar', sideVal)
      root.style.setProperty('--bg-rail', sideVal)
    }
  } else if (config.theme.mode === 'character') {
    const rawAccent = resolveCharacterAccent(config.theme.characterId)
    const pair = deriveAccentPair(rawAccent)
    root.dataset.skinTheme = `character:${config.theme.characterId}`
    activeAccentLight = pair.light
    activeAccentDark = pair.dark
    setAccentTokens(root, isDarkTheme, pair.light, pair.dark)
  } else if (config.theme.mode === 'custom') {
    const pair = deriveAccentPair(config.theme.customHex)
    root.dataset.skinTheme = 'custom'
    activeAccentLight = pair.light
    activeAccentDark = pair.dark
    setAccentTokens(root, isDarkTheme, pair.light, pair.dark)
  }

  // 网格样式（即使未开背景图也生效）
  if (config.background.gridStyle !== 'grid') {
    root.dataset.skinGrid = config.background.gridStyle
  }

  // 画布 / 全站背景层
  const bg = config.background
  let bgImageCss: string | null = null
  let bgSize = 'cover'

  if (bg.type === 'preset') {
    const preset = getBackgroundPreset(bg.presetId)
    const lightRgb = hexToRgb(activeAccentLight).join(', ')
    const darkRgb = hexToRgb(activeAccentDark).join(', ')
    const lightImg = preset.cssImageLight
      .replace(/\{\{accent\}\}/g, activeAccentLight)
      .replace(/\{\{accentRgb\}\}/g, lightRgb)
    const darkImg = preset.cssImageDark
      .replace(/\{\{accent\}\}/g, activeAccentDark)
      .replace(/\{\{accentRgb\}\}/g, darkRgb)
    bgImageCss = isDarkTheme ? darkImg : lightImg
    bgSize = '100% 100%'
  } else if (bg.type === 'character-wallpaper') {
    const wpUrl = resolveCharacterWallpaper?.(bg.characterId)
    if (wpUrl) {
      bgImageCss = `url("${escapeCssUrl(wpUrl)}")`
      bgSize = 'cover'
    }
  } else if (bg.type === 'custom-image' && isSafeBackgroundUrl(bg.imageUrl)) {
    bgImageCss = `url("${escapeCssUrl(bg.imageUrl)}")`
    bgSize = 'cover'
  }

  if (bgImageCss) {
    const isDark = root.dataset.theme === 'dark'
    const isPhoto = bg.type === 'custom-image' || bg.type === 'character-wallpaper'
    const resolvedCharId =
      bg.type === 'character-wallpaper'
        ? bg.characterId
        : config.theme.mode === 'character'
          ? config.theme.characterId
          : undefined
    const computed = computeAdaptiveBackgroundStyle({
      isDark,
      isPhoto,
      bg,
      characterId: resolvedCharId,
    })
    root.dataset.skinBg = 'custom'
    root.dataset.skinBgScope = bg.scope
    root.dataset.skinBgBlend = bg.adaptiveBlend ? 'adaptive' : 'raw'
    root.style.setProperty('--skin-bg-image', bgImageCss)
    root.style.setProperty('--skin-bg-size', bgSize)
    root.style.setProperty('--skin-bg-position', computed.position)
    root.style.setProperty('--skin-bg-opacity', String(bg.opacity))
    root.style.setProperty('--skin-bg-blur', `${bg.blur}px`)
    root.style.setProperty('--skin-bg-filter', computed.filter)
    root.style.setProperty('--skin-bg-scale', bg.blur > 0 ? '1.05' : '1')
    root.style.setProperty('--skin-bg-scrim', computed.scrim)
  }
}

export interface AdaptiveBackgroundStyle {
  resolvedTone: WallpaperTone
  filter: string
  scrim: string
  position: string
}

/**
 * 按「当前主题明暗 × 壁纸明暗分级」计算自适应滤镜、边缘羽化与分区可读性遮罩。
 * 同时供 `applyAppearanceConfig` 与画廊实时预览调用，确保所见即所得。
 */
export function computeAdaptiveBackgroundStyle(params: {
  isDark: boolean
  isPhoto: boolean
  bg: CanvasBackgroundConfig
  characterId?: string
  blurScale?: number
}): AdaptiveBackgroundStyle {
  const { isDark, isPhoto, bg, characterId, blurScale = 1 } = params
  const isCharWallpaper = bg.type === 'character-wallpaper'
  const inferredMeta = isCharWallpaper ? undefined : inferWallpaperMetaFromPath(bg.imageUrl)
  const effectiveCharId = isCharWallpaper ? (characterId ?? bg.characterId) : characterId
  const charMeta = effectiveCharId ? getCharacterWallpaperMeta(effectiveCharId) : undefined
  const resolvedTone: WallpaperTone =
    bg.imageTone !== 'auto'
      ? bg.imageTone
      : isCharWallpaper
        ? (charMeta?.tone ?? 'mid')
        : (bg.detectedTone ?? inferredMeta?.tone ?? charMeta?.tone ?? 'mid')

  const blurPx = Math.round(clamp(bg.blur, 0, 24) * blurScale * 10) / 10
  const blurPart = blurPx > 0 ? `blur(${blurPx}px)` : ''
  const scrimAlpha = clamp(bg.scrim, 0, 0.75)
  const position = isPhoto ? (bg.focalPosition ?? inferredMeta?.focalPosition ?? charMeta?.focalPosition ?? '50% 24%') : 'center'

  if (!bg.adaptiveBlend || !isPhoto) {
    const rgb = isDark ? '6, 10, 18' : '248, 250, 252'
    return {
      resolvedTone,
      filter: blurPart || 'none',
      scrim: scrimAlpha > 0 ? `rgba(${rgb}, ${scrimAlpha.toFixed(3)})` : 'transparent',
      position,
    }
  }

  // 1. 按深浅主题 × 壁纸明暗动态调色，避免浅底暗图发脏或深底亮图刺眼
  let toneFilter = ''
  let opposingBoost = 0
  if (!isDark) {
    if (resolvedTone === 'dark') {
      toneFilter = 'brightness(1.12) contrast(0.88) saturate(0.84)'
      opposingBoost = 0.1
    } else if (resolvedTone === 'mid') {
      toneFilter = 'brightness(1.04) contrast(0.94) saturate(0.88)'
      opposingBoost = 0.03
    } else {
      toneFilter = 'brightness(1.0) contrast(0.96) saturate(0.92)'
    }
  } else {
    if (resolvedTone === 'light') {
      toneFilter = 'brightness(0.74) contrast(1.06) saturate(0.86)'
      opposingBoost = 0.1
    } else if (resolvedTone === 'mid') {
      toneFilter = 'brightness(0.86) contrast(1.03) saturate(0.92)'
      opposingBoost = 0.03
    } else {
      toneFilter = 'brightness(0.96) contrast(1.02) saturate(0.96)'
    }
  }

  const filter = [blurPart, toneFilter].filter(Boolean).join(' ') || 'none'

  // 2. 非均匀分区可读遮罩 + 四周径向羽化，让壁纸边缘自然融进主题底色
  const rgb = isDark ? '6, 10, 18' : '248, 250, 252'
  const aMid = clamp(scrimAlpha + opposingBoost * 0.5, 0, 0.78)
  const aLeft = clamp(aMid + 0.14, 0.12, 0.86)
  const aRight = clamp(aMid * 0.62, 0, 0.62)
  const aEdge = clamp(aMid + 0.24, 0.22, 0.9)

  const scrim = [
    `radial-gradient(ellipse 88% 82% at 54% 38%, rgba(${rgb}, 0) 34%, rgba(${rgb}, ${aEdge.toFixed(3)}) 100%)`,
    `linear-gradient(90deg, rgba(${rgb}, ${aLeft.toFixed(3)}) 0%, rgba(${rgb}, ${aMid.toFixed(3)}) 46%, rgba(${rgb}, ${aRight.toFixed(3)}) 100%)`,
  ].join(', ')

  return { resolvedTone, filter, scrim, position }
}

export interface CompressedImageWithMeta {
  dataUrl: string
  luma: number
  tone: WallpaperTone
  edgeColor: string
}

function analyzeCanvasTone(canvas: HTMLCanvasElement): { luma: number; tone: WallpaperTone; edgeColor: string } {
  const sampleW = 64
  const sampleH = 36
  const sample = document.createElement('canvas')
  sample.width = sampleW
  sample.height = sampleH
  const sctx = sample.getContext('2d')
  if (!sctx) return { luma: 0.45, tone: 'mid', edgeColor: '#64748b' }
  sctx.drawImage(canvas, 0, 0, sampleW, sampleH)
  const { data } = sctx.getImageData(0, 0, sampleW, sampleH)

  let lumaSum = 0
  let borderR = 0
  let borderG = 0
  let borderB = 0
  let borderCount = 0
  const total = sampleW * sampleH

  for (let y = 0; y < sampleH; y++) {
    for (let x = 0; x < sampleW; x++) {
      const i = (y * sampleW + x) * 4
      const r = data[i]! / 255
      const g = data[i + 1]! / 255
      const b = data[i + 2]! / 255
      lumaSum += 0.2126 * r + 0.7152 * g + 0.0722 * b
      if (x < 5 || x >= sampleW - 5 || y < 3 || y >= sampleH - 3) {
        borderR += data[i]!
        borderG += data[i + 1]!
        borderB += data[i + 2]!
        borderCount++
      }
    }
  }

  const luma = Math.round((lumaSum / total) * 1000) / 1000
  const edgeColor = borderCount > 0
    ? rgbToHex(borderR / borderCount, borderG / borderCount, borderB / borderCount)
    : '#64748b'
  return { luma, tone: classifyWallpaperTone(luma), edgeColor }
}

/** 压缩本地壁纸并实时分析亮度与边缘主色，供深浅主题自适应融合使用 */
export async function compressImageFileWithMeta(file: File): Promise<CompressedImageWithMeta> {
  if (!file.type.startsWith('image/')) {
    throw new Error('请选择图片文件（PNG / JPG / WebP）。')
  }
  const objectUrl = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image()
      el.onload = () => resolve(el)
      el.onerror = () => reject(new Error('图片读取失败'))
      el.src = objectUrl
    })

    const maxSide = 1920
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth || 1, img.naturalHeight || 1))
    const width = Math.max(1, Math.round(img.naturalWidth * scale))
    const height = Math.max(1, Math.round(img.naturalHeight * scale))

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('浏览器不支持画布压缩')
    ctx.drawImage(img, 0, 0, width, height)

    const meta = analyzeCanvasTone(canvas)

    let dataUrl = canvas.toDataURL('image/webp', 0.82)
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.82)
    }
    if (dataUrl.length > 1_800_000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.65)
    }
    return { dataUrl, ...meta }
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}

/** 将用户选择的本地图片压缩为适合存入 localStorage 的 Data URL（上限 ~1.2MB） */
export async function compressImageFileToDataUrl(file: File): Promise<string> {
  const { dataUrl } = await compressImageFileWithMeta(file)
  return dataUrl
}
