import { type AppearanceConfig } from './appearanceSkins.js';
import { CHARACTER_ROSTER, CHARACTER_SERIES, getCharacterById, getCharacterSeries, getCharacterSlotUrl, type CharacterFrameEntry, type CharacterSeriesId, type CharacterSeriesSpec } from './characterRoster.js';
import type { FlowGraphFrameGeometry, FlowMinimapHighlight } from './contract.js';
export type JobFrameSlot = FlowMinimapHighlight;
export type JobFramePackId = 'classic' | 'animated';
export type FinalMapSeriesId = CharacterSeriesId;
export declare const JOB_FRAME_SKIN_STORAGE_KEY = "smart_l4.job-frame-skin.v1";
export declare const JOB_FRAME_CONFIG_STORAGE_KEY = "smart_l4.job-frame-config.v1";
export declare const FAVORITE_CHARACTERS_STORAGE_KEY = "smart_l4.favorite-characters.v1";
export { CHARACTER_ROSTER, CHARACTER_SERIES, getCharacterById, getCharacterSeries, getCharacterSlotUrl, type CharacterFrameEntry, type CharacterSeriesId, type CharacterSeriesSpec, };
export interface FinalMapThemeSpec {
    id: string;
    series: FinalMapSeriesId;
    name: string;
    nameEn: string;
    accent: string;
    classicUrl: string;
    animatedUrl: string;
    hasOwnClassic: boolean;
}
export declare const FINAL_MAP_THEMES: readonly FinalMapThemeSpec[];
export type JobFrameFinalStyleId = JobFramePackId | `${string}:${JobFramePackId}`;
export interface JobFrameVariantStyle {
    imageUrl: string | null;
    cssInset: string | null;
    gridMarginTop: number;
    geometry: FlowGraphFrameGeometry | null;
}
export interface JobFramePackSpec {
    id: JobFramePackId;
    name: string;
    nameEn: string;
    badge: string;
    badgeEn: string;
    description: string;
    descriptionEn: string;
    accent: string;
    previewSlot: JobFrameSlot;
    variants: Record<JobFrameSlot, JobFrameVariantStyle>;
}
export interface JobFrameSelection {
    latest: JobFramePackId;
    'best-res': JobFramePackId;
    both: JobFramePackId;
    'final-map': JobFrameFinalStyleId;
    /** Optional character ID for `latest` slot when mode is `animated` */
    latestCharId?: string;
    /** Optional character ID for `best-res` slot when mode is `animated` */
    bestResCharId?: string;
    appearance?: AppearanceConfig;
}
export declare const JOB_FRAME_PACKS: readonly JobFramePackSpec[];
export declare function isJobFramePackId(value: unknown): value is JobFramePackId;
export declare function isJobFrameFinalStyleId(value: unknown): value is JobFrameFinalStyleId;
export declare function parseFinalStyleId(styleId: JobFrameFinalStyleId): {
    theme: FinalMapThemeSpec;
    mode: JobFramePackId;
};
export declare function makeFinalStyleId(themeId: string, mode: JobFramePackId): JobFrameFinalStyleId;
export declare function getJobFramePack(id: JobFramePackId): JobFramePackSpec;
export declare function selectionForPack(packId: JobFramePackId, appearance?: AppearanceConfig): JobFrameSelection;
export declare function selectionWithCharacterAllSlots(selection: JobFrameSelection, charId: string): JobFrameSelection;
export declare function selectionWithCharacterFullBundle(selection: JobFrameSelection, charId: string): JobFrameSelection;
export interface CuratedBundleSpec {
    id: string;
    characterId: string;
    name: string;
    nameEn: string;
    tagline: string;
    taglineEn: string;
    scope: 'canvas' | 'global';
    gridStyle: 'grid' | 'dots' | 'none';
    opacity: number;
    scrim: number;
    blur: number;
    focalPosition: string;
}
export declare const CURATED_BUNDLES: readonly CuratedBundleSpec[];
export declare function selectionFromCuratedBundle(selection: JobFrameSelection, bundleId: string): JobFrameSelection;
export declare function readFavoriteCharacterIds(): string[];
export declare function saveFavoriteCharacterIds(ids: readonly string[]): string[];
export declare function toggleFavoriteCharacterId(charId: string): string[];
export declare function stepCharacterWallpaper(selection: JobFrameSelection, mode?: 'next' | 'random', favoriteIds?: readonly string[]): JobFrameSelection;
export declare function exportSelectionJson(selection: JobFrameSelection, options?: {
    includeDataUrl?: boolean;
}): string;
export declare function importSelectionJson(raw: string): JobFrameSelection | null;
export declare function getSelectionAppearance(selection: JobFrameSelection): AppearanceConfig;
export declare function resetThemeToHost(selection: JobFrameSelection): JobFrameSelection;
export declare function unifiedPackIdOf(selection: JobFrameSelection): JobFramePackId | 'custom';
export declare function resolveFinalThemeVariant(theme: FinalMapThemeSpec, mode: JobFramePackId): JobFrameVariantStyle;
export declare function resolveCharacterSlotVariant(char: CharacterFrameEntry, slot: 'latest' | 'best-res' | 'final-map', mode?: JobFramePackId): JobFrameVariantStyle;
export declare function resolveJobFrameVariant(selection: JobFrameSelection, slot: JobFrameSlot): JobFrameVariantStyle;
export declare function resolveFlowGraphFrameMetrics(selection: JobFrameSelection): Record<JobFrameSlot, FlowGraphFrameGeometry | null>;
export declare function readJobFrameSelection(): JobFrameSelection;
export declare function applyJobFrameSelection(selection: JobFrameSelection): void;
export declare function isCharacterWallpaperActive(selection: JobFrameSelection): boolean;
export declare function subscribeJobFrameSelectionChange(listener: (next: JobFrameSelection) => void): () => void;
export declare function saveJobFrameSelection(selection: JobFrameSelection): void;
