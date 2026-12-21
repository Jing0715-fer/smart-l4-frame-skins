import { type WallpaperTone } from './wallpaperMeta.js';
export type AppearanceThemeMode = 'host' | 'preset' | 'character' | 'custom';
export type CanvasBackgroundType = 'default' | 'preset' | 'character-wallpaper' | 'custom-image';
export type CanvasBackgroundScope = 'canvas' | 'global';
export type CanvasGridStyle = 'grid' | 'dots' | 'none';
export type WallpaperToneMode = 'auto' | WallpaperTone;
export type WallpaperSlideshowScope = 'series' | 'favorites' | 'all';
export interface WallpaperSlideshowConfig {
    enabled: boolean;
    intervalMinutes: number;
    scope: WallpaperSlideshowScope;
}
export interface AppearanceThemeConfig {
    mode: AppearanceThemeMode;
    presetId: string;
    characterId: string;
    customHex: string;
}
export interface CanvasBackgroundConfig {
    type: CanvasBackgroundType;
    presetId: string;
    /** 当 type === 'character-wallpaper' 时生效的角色 ID */
    characterId: string;
    scope: CanvasBackgroundScope;
    gridStyle: CanvasGridStyle;
    imageUrl: string;
    opacity: number;
    blur: number;
    scrim: number;
    /** 深浅主题自适应融合（边缘羽化 + 分区可读遮罩 + 明暗动态调色） */
    adaptiveBlend: boolean;
    /** 壁纸明暗模式：auto 时自动采用上传分析或角色元数据 */
    imageTone: WallpaperToneMode;
    /** 上传或路径推断出的壁纸明暗分级 */
    detectedTone?: WallpaperTone;
    /** 边缘主色（可选） */
    edgeColor?: string;
    /** 焦点定位，例如 50% 24% 避免裁切人物面部 */
    focalPosition?: string;
    /** 动态壁纸自动轮播设置 */
    slideshow?: WallpaperSlideshowConfig;
}
export interface AppearanceConfig {
    theme: AppearanceThemeConfig;
    background: CanvasBackgroundConfig;
}
export interface ThemePresetSpec {
    id: string;
    name: string;
    nameEn: string;
    tagline: string;
    taglineEn: string;
    swatch: string;
    accentLight: string;
    accentDark: string;
    ctaFromLight: string;
    ctaViaLight: string;
    ctaToLight: string;
    ctaFromDark: string;
    ctaViaDark: string;
    ctaToDark: string;
    /** 可选：温和调整画布与表面底色，形成完整氛围 */
    canvasLight?: string;
    canvasDark?: string;
    cardLight?: string;
    cardDark?: string;
    sidebarLight?: string;
    sidebarDark?: string;
}
export interface BackgroundPresetSpec {
    id: string;
    name: string;
    nameEn: string;
    tagline: string;
    taglineEn: string;
    previewLight: string;
    previewDark: string;
    /** 支持 `{{accent}}` 占位符，运行时替换为当前生效强调色 */
    cssImageLight: string;
    cssImageDark: string;
    defaultOpacity: number;
    defaultScrim: number;
}
export declare const DEFAULT_APPEARANCE_CONFIG: AppearanceConfig;
export declare const THEME_PRESETS: readonly ThemePresetSpec[];
export declare const BACKGROUND_PRESETS: readonly BackgroundPresetSpec[];
export declare function isValidHexColor(value: unknown): value is string;
export declare function getThemePreset(id: string): ThemePresetSpec;
export declare function getBackgroundPreset(id: string): BackgroundPresetSpec;
export declare function cloneDefaultAppearance(): AppearanceConfig;
export declare function sanitizeAppearanceConfig(raw: unknown): AppearanceConfig;
export declare function isCustomAppearanceActive(config: AppearanceConfig): boolean;
export declare function isSafeBackgroundUrl(url: string): boolean;
export declare function applyAppearanceConfig(config: AppearanceConfig, resolveCharacterAccent: (characterId: string) => string, resolveCharacterWallpaper?: (characterId: string) => string | undefined): void;
export interface AdaptiveBackgroundStyle {
    resolvedTone: WallpaperTone;
    filter: string;
    scrim: string;
    position: string;
}
/**
 * 按「当前主题明暗 × 壁纸明暗分级」计算自适应滤镜、边缘羽化与分区可读性遮罩。
 * 同时供 `applyAppearanceConfig` 与画廊实时预览调用，确保所见即所得。
 */
export declare function computeAdaptiveBackgroundStyle(params: {
    isDark: boolean;
    isPhoto: boolean;
    bg: CanvasBackgroundConfig;
    characterId?: string;
    blurScale?: number;
}): AdaptiveBackgroundStyle;
export interface CompressedImageWithMeta {
    dataUrl: string;
    luma: number;
    tone: WallpaperTone;
    edgeColor: string;
}
/** 压缩本地壁纸并实时分析亮度与边缘主色，供深浅主题自适应融合使用 */
export declare function compressImageFileWithMeta(file: File): Promise<CompressedImageWithMeta>;
/** 将用户选择的本地图片压缩为适合存入 localStorage 的 Data URL（上限 ~1.2MB） */
export declare function compressImageFileToDataUrl(file: File): Promise<string>;
