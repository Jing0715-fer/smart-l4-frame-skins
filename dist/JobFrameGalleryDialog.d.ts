import type { JobFrameGalleryDialogHostProps } from './contract.js';
import { type JobFrameSelection } from './jobFrameSkins.js';
import './jobFrameGallery.css';
export declare function jobFrameSelectionSummary(selection: JobFrameSelection, locale: 'zh' | 'en'): string;
export declare function JobFrameGalleryDialog({ open, locale, selection, onChange, onClose, theme: hostTheme, onToggleTheme, }: JobFrameGalleryDialogHostProps<JobFrameSelection>): import("react").ReactPortal | null;
