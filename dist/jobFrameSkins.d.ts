import type { FlowGraphFrameGeometry, FlowMinimapHighlight } from './contract.js';
export type JobFrameSlot = FlowMinimapHighlight;
export type JobFramePackId = 'classic' | 'animated';
export type FinalMapSeriesId = 'ai' | 'mygo' | 'avemujica';
export declare const JOB_FRAME_SKIN_STORAGE_KEY = "smart_l4.job-frame-skin.v1";
export declare const JOB_FRAME_CONFIG_STORAGE_KEY = "smart_l4.job-frame-config.v1";
export interface FinalMapThemeSpec {
    id: string;
    series: FinalMapSeriesId;
    name: string;
    nameEn: string;
    accent: string;
    classicUrl: string;
    animatedUrl: string;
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
export declare function selectionForPack(packId: JobFramePackId): JobFrameSelection;
export declare function unifiedPackIdOf(selection: JobFrameSelection): JobFramePackId | 'custom';
export declare function resolveFinalThemeVariant(theme: FinalMapThemeSpec, mode: JobFramePackId): JobFrameVariantStyle;
export declare function resolveJobFrameVariant(selection: JobFrameSelection, slot: JobFrameSlot): JobFrameVariantStyle;
export declare function resolveFlowGraphFrameMetrics(selection: JobFrameSelection): Record<JobFrameSlot, FlowGraphFrameGeometry | null>;
export declare function readJobFrameSelection(): JobFrameSelection;
export declare function applyJobFrameSelection(selection: JobFrameSelection): void;
export declare function saveJobFrameSelection(selection: JobFrameSelection): void;
