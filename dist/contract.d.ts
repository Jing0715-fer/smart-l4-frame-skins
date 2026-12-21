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
    theme?: 'light' | 'dark';
    onToggleTheme?: () => void;
}
export interface JobFrameSkinPlugin<TSelection = unknown> {
    readonly id: string;
    readonly version: string;
    readSelection(): TSelection;
    applySelection(selection: TSelection): void;
    saveSelection(selection: TSelection): void;
    selectionSummary(selection: TSelection, locale: 'zh' | 'en'): string;
    resolveFlowGraphMetrics(selection: TSelection): FlowGraphFrameMetrics;
    onHostColorThemeChange?: (selection: TSelection) => TSelection;
    /** 订阅插件内部触发的选择变化（如壁纸自动轮播或跨标签页同步），返回取消订阅函数 */
    subscribeSelectionChange?: (listener: (next: TSelection) => void) => () => void;
    /** 是否已启用角色专属壁纸 */
    isCharacterWallpaperActive?: (selection: TSelection) => boolean;
    /** 快速切换下一张或随机一张角色壁纸 */
    stepWallpaper?: (selection: TSelection, mode?: 'next' | 'random') => TSelection;
    GalleryDialog: ComponentType<JobFrameGalleryDialogHostProps<TSelection>>;
}
