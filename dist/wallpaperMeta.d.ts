export type WallpaperTone = 'dark' | 'mid' | 'light';
export interface WallpaperBlendMeta {
    /** Perceptual average luminance (Rec. 709), 0..1 */
    luma: number;
    /** Classified luminance bucket for light/dark theme adaptation */
    tone: WallpaperTone;
    /** Border-averaged hex color for seamless edge feathering */
    edgeColor: string;
    /** Recommended CSS background-position anchor to keep character face framed */
    focalPosition: string;
}
/**
 * Offline-analyzed luminance, tone bucket, and border color for all 102 character wallpapers.
 * Keys match `CharacterFrameEntry.id` in `characterRoster.ts`.
 */
export declare const CHARACTER_WALLPAPER_META: Readonly<Record<string, WallpaperBlendMeta>>;
export declare function classifyWallpaperTone(luma: number): WallpaperTone;
export declare function getCharacterWallpaperMeta(characterId: string): WallpaperBlendMeta | undefined;
/**
 * Best-effort metadata lookup when a user pastes a URL or uploads a file
 * whose path/name contains a known character ID or slug (e.g. `09_wuwa/jinhsi.jpg`).
 */
export declare function inferWallpaperMetaFromPath(pathOrUrl: string): WallpaperBlendMeta | undefined;
