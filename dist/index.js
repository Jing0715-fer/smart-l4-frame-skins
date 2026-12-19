import { JobFrameGalleryDialog, jobFrameSelectionSummary } from './JobFrameGalleryDialog.js';
import { applyJobFrameSelection, readJobFrameSelection, resolveFlowGraphFrameMetrics, saveJobFrameSelection, } from './jobFrameSkins.js';
export { applyJobFrameSelection, FINAL_MAP_THEMES, getJobFramePack, isJobFrameFinalStyleId, isJobFramePackId, JOB_FRAME_CONFIG_STORAGE_KEY, JOB_FRAME_PACKS, JOB_FRAME_SKIN_STORAGE_KEY, makeFinalStyleId, parseFinalStyleId, readJobFrameSelection, resolveFinalThemeVariant, resolveFlowGraphFrameMetrics, resolveJobFrameVariant, saveJobFrameSelection, selectionForPack, unifiedPackIdOf, } from './jobFrameSkins.js';
export { JobFrameGalleryDialog, jobFrameSelectionSummary } from './JobFrameGalleryDialog.js';
export const jobFramePlugin = {
    id: 'smart-l4-frame-skins',
    version: '1.0.0',
    readSelection: readJobFrameSelection,
    applySelection: applyJobFrameSelection,
    saveSelection: saveJobFrameSelection,
    selectionSummary: jobFrameSelectionSummary,
    resolveFlowGraphMetrics: resolveFlowGraphFrameMetrics,
    GalleryDialog: JobFrameGalleryDialog,
};
export default jobFramePlugin;
