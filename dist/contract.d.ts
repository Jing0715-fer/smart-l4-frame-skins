import type { ComponentType } from 'react';
export type FlowMinimapHighlight = 'latest' | 'best-res' | 'both' | 'final-map';
export interface WireFrameInset {
    top: number;
    right: number;
    bottom: number;
    left: number;
}
export interface WireFrameCharBox {
    left: number;
    top: number;
    width: number;
    height: number;
}
export interface FlowGraphFrameGeometry {
    frameInset: WireFrameInset;
    portInset: WireFrameInset;
    charBoxes?: ReadonlyArray<WireFrameCharBox> | undefined;
    flatTopPorts?: boolean | undefined;
    layoutGaps?: {
        rowGap: number;
        columnGap: number;
        rootGap: number;
        wrapRowGap: number;
    } | undefined;
}
export type FlowGraphFrameMetrics = Partial<Record<FlowMinimapHighlight, FlowGraphFrameGeometry | null>>;
export interface JobFrameGalleryDialogHostProps<TSelection = unknown> {
    open: boolean;
    locale: 'zh' | 'en';
    selection: TSelection;
    onChange: (next: TSelection) => void;
    onClose: () => void;
}
export interface JobFrameSkinPlugin<TSelection = unknown> {
    readonly id: string;
    readonly version: string;
    readSelection(): TSelection;
    applySelection(selection: TSelection): void;
    saveSelection(selection: TSelection): void;
    selectionSummary(selection: TSelection, locale: 'zh' | 'en'): string;
    resolveFlowGraphMetrics(selection: TSelection): FlowGraphFrameMetrics;
    GalleryDialog: ComponentType<JobFrameGalleryDialogHostProps<TSelection>>;
}
