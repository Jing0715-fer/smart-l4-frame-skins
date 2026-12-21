import { JobFrameGalleryDialog, jobFrameSelectionSummary } from './JobFrameGalleryDialog.js';
import { applyJobFrameSelection, isCharacterWallpaperActive, readJobFrameSelection, resetThemeToHost, resolveFlowGraphFrameMetrics, saveJobFrameSelection, stepCharacterWallpaper, subscribeJobFrameSelectionChange, } from './jobFrameSkins.js';
export { applyAppearanceConfig, BACKGROUND_PRESETS, cloneDefaultAppearance, compressImageFileToDataUrl, compressImageFileWithMeta, computeAdaptiveBackgroundStyle, DEFAULT_APPEARANCE_CONFIG, getBackgroundPreset, getThemePreset, isCustomAppearanceActive, isSafeBackgroundUrl, isValidHexColor, sanitizeAppearanceConfig, THEME_PRESETS, } from './appearanceSkins.js';
export { CHARACTER_WALLPAPER_META, classifyWallpaperTone, getCharacterWallpaperMeta, inferWallpaperMetaFromPath, } from './wallpaperMeta.js';
export { applyJobFrameSelection, CHARACTER_ROSTER, CHARACTER_SERIES, CURATED_BUNDLES, exportSelectionJson, FAVORITE_CHARACTERS_STORAGE_KEY, FINAL_MAP_THEMES, getCharacterById, getCharacterSeries, getCharacterSlotUrl, getJobFramePack, getSelectionAppearance, importSelectionJson, isCharacterWallpaperActive, isJobFrameFinalStyleId, isJobFramePackId, JOB_FRAME_CONFIG_STORAGE_KEY, JOB_FRAME_PACKS, JOB_FRAME_SKIN_STORAGE_KEY, makeFinalStyleId, parseFinalStyleId, readFavoriteCharacterIds, readJobFrameSelection, resetThemeToHost, resolveCharacterSlotVariant, resolveFinalThemeVariant, resolveFlowGraphFrameMetrics, resolveJobFrameVariant, saveFavoriteCharacterIds, saveJobFrameSelection, selectionForPack, selectionFromCuratedBundle, selectionWithCharacterAllSlots, selectionWithCharacterFullBundle, stepCharacterWallpaper, subscribeJobFrameSelectionChange, toggleFavoriteCharacterId, unifiedPackIdOf, } from './jobFrameSkins.js';
export { JobFrameGalleryDialog, jobFrameSelectionSummary } from './JobFrameGalleryDialog.js';
export const jobFramePlugin = {
    id: 'smart-l4-frame-skins',
    version: '2.1.0',
    readSelection: readJobFrameSelection,
    applySelection: applyJobFrameSelection,
    saveSelection: saveJobFrameSelection,
    selectionSummary: jobFrameSelectionSummary,
    resolveFlowGraphMetrics: resolveFlowGraphFrameMetrics,
    onHostColorThemeChange: resetThemeToHost,
    subscribeSelectionChange: subscribeJobFrameSelectionChange,
    isCharacterWallpaperActive,
    stepWallpaper: (selection, mode) => stepCharacterWallpaper(selection, mode ?? 'random'),
    GalleryDialog: JobFrameGalleryDialog,
};
export default jobFramePlugin;
