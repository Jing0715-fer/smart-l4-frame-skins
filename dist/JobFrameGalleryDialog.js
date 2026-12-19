import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bookmark, Check, Layers, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FINAL_MAP_THEMES, getJobFramePack, JOB_FRAME_PACKS, makeFinalStyleId, parseFinalStyleId, resolveFinalThemeVariant, resolveJobFrameVariant, selectionForPack, unifiedPackIdOf, } from './jobFrameSkins.js';
import './jobFrameGallery.css';
function scaledCssInset(cssInset, scale) {
    if (!cssInset)
        return undefined;
    return cssInset
        .split(/\s+/)
        .map((token) => {
        const value = Number.parseFloat(token);
        return Number.isFinite(value) ? `${(value * scale).toFixed(1)}px` : token;
    })
        .join(' ');
}
function MiniFrameBox({ imageUrl, cssInset, cardWidth = 114, cardHeight = 84, }) {
    const hasFrame = Boolean(imageUrl && cssInset);
    const scale = cardWidth / 300;
    const frameInset = scaledCssInset(cssInset, scale);
    return (_jsxs("div", { className: "jfg-mini-card-wrap", style: { width: `${cardWidth}px`, height: `${cardHeight}px` }, children: [hasFrame ? (_jsx("div", { className: "jfg-mini-frame", style: {
                    inset: frameInset,
                    backgroundImage: `url("${imageUrl}")`,
                }, "aria-hidden": "true" })) : null, _jsxs("div", { className: `jfg-mini-card${hasFrame ? ' has-frame' : ''}`, "aria-hidden": "true", children: [_jsxs("div", { className: "jfg-mini-card-head", children: [_jsx("span", { className: "jfg-mini-card-id", children: "job078" }), _jsx("span", { className: "jfg-mini-card-pill", children: "3D" })] }), _jsx("div", { className: "jfg-mini-card-media" }), _jsxs("div", { className: "jfg-mini-card-foot", children: [_jsx("span", { className: "jfg-mini-card-bar" }), _jsx("span", { className: "jfg-mini-card-status" })] })] })] }));
}
function MiniFramePreview({ packId, slot, cardWidth = 114, cardHeight = 84, }) {
    const variant = getJobFramePack(packId).variants[slot];
    return (_jsx(MiniFrameBox, { imageUrl: variant.imageUrl, cssInset: variant.cssInset, cardWidth: cardWidth, cardHeight: cardHeight }));
}
const STANDARD_SLOTS = [
    { id: 'latest', label: 'Last Job', labelEn: 'Last Job', hint: '最新任务外框', hintEn: 'Latest job frame' },
    { id: 'best-res', label: '最高分辨率', labelEn: 'Best Resolution', hint: '最佳分辨率外框', hintEn: 'Best resolution frame' },
    { id: 'both', label: '双冠叠加', labelEn: 'Dual Crown', hint: '同时满足两项', hintEn: 'Both Last & Best' },
];
const SERIES_TABS = [
    { id: 'all', label: '全部', labelEn: 'All' },
    { id: 'ai', label: 'AI 娘', labelEn: 'AI-tan' },
    { id: 'mygo', label: 'MyGO!!!!!', labelEn: 'MyGO!!!!!' },
    { id: 'avemujica', label: 'Ave Mujica', labelEn: 'Ave Mujica' },
];
function seriesLabel(series, isEn) {
    if (series === 'ai')
        return isEn ? 'AI-tan' : 'AI 娘';
    if (series === 'mygo')
        return 'MyGO!!!!!';
    return 'Ave Mujica';
}
export function jobFrameSelectionSummary(selection, locale) {
    const isEn = locale === 'en';
    const unified = unifiedPackIdOf(selection);
    if (unified !== 'custom') {
        const pack = getJobFramePack(unified);
        return isEn ? pack.nameEn : pack.name;
    }
    const { theme } = parseFinalStyleId(selection['final-map']);
    if (theme.id !== 'ai-gemini') {
        return isEn ? theme.nameEn : theme.name;
    }
    return isEn ? 'Custom Mix' : '自定义搭配';
}
export function JobFrameGalleryDialog({ open, locale, selection, onChange, onClose, }) {
    const isEn = locale === 'en';
    const tr = (zh, en) => (isEn ? en : zh);
    const unifiedPack = unifiedPackIdOf(selection);
    const activeFinal = parseFinalStyleId(selection['final-map']);
    const [seriesFilter, setSeriesFilter] = useState('all');
    const [finalBrowseMode, setFinalBrowseMode] = useState(activeFinal.mode);
    useEffect(() => {
        setFinalBrowseMode(activeFinal.mode);
    }, [activeFinal.mode]);
    useEffect(() => {
        if (!open)
            return;
        const onKeyDown = (event) => {
            if (event.key === 'Escape')
                onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);
    if (!open || typeof document === 'undefined')
        return null;
    const filteredFinalThemes = seriesFilter === 'all'
        ? FINAL_MAP_THEMES
        : FINAL_MAP_THEMES.filter((item) => item.series === seriesFilter);
    return createPortal(_jsx("div", { className: "jfg-backdrop", role: "presentation", onMouseDown: (event) => {
            if (event.target === event.currentTarget)
                onClose();
        }, children: _jsxs("div", { className: "jfg-dialog", role: "dialog", "aria-modal": "true", "aria-label": tr('Job 标记框画廊', 'Job Frame Gallery'), children: [_jsxs("header", { className: "jfg-header", children: [_jsxs("div", { className: "jfg-title-group", children: [_jsx("span", { className: "jfg-title-icon", "aria-hidden": "true", children: _jsx(Sparkles, { size: 18 }) }), _jsxs("div", { children: [_jsx("h2", { children: tr('Job 标记框画廊', 'Job Frame Gallery') }), _jsx("p", { children: tr('一键切换整套主题外框，或为 Last Job / 最高分辨率 / 双冠 / Final Map 单独挑选样式。', 'Apply a full frame pack in one click, or customize Last Job, Best Resolution, Dual Crown, and Final Map independently.') })] })] }), _jsx("button", { type: "button", className: "jfg-close", "aria-label": tr('关闭', 'Close'), onClick: onClose, children: _jsx(X, { size: 16, "aria-hidden": "true" }) })] }), _jsxs("div", { className: "jfg-body", children: [_jsxs("section", { "aria-label": tr('主题套装', 'Theme Packs'), children: [_jsxs("div", { className: "jfg-section-head", children: [_jsxs("span", { className: "jfg-section-title", children: [_jsx(Layers, { size: 14, "aria-hidden": "true" }), tr('主题套装', 'Theme Packs')] }), _jsx("span", { className: "jfg-section-hint", children: unifiedPack === 'custom'
                                                ? tr('当前为自定义混搭', 'Custom mix active')
                                                : tr('点击立即同步全部标记槽位', 'Click to apply across all highlight slots') })] }), _jsx("div", { className: "jfg-pack-grid", children: JOB_FRAME_PACKS.map((pack) => {
                                        const active = unifiedPack === pack.id;
                                        return (_jsxs("button", { type: "button", className: "jfg-pack-card", style: { ['--jfg-accent']: pack.accent }, "aria-pressed": active, onClick: () => onChange(selectionForPack(pack.id)), children: [_jsxs("div", { className: "jfg-pack-stage", children: [active ? (_jsxs("span", { className: "jfg-pack-check", children: [_jsx(Check, { size: 12, "aria-hidden": "true" }), tr('已启用', 'Active')] })) : null, _jsx(MiniFramePreview, { packId: pack.id, slot: pack.previewSlot })] }), _jsxs("div", { className: "jfg-pack-meta", children: [_jsxs("div", { className: "jfg-pack-title-row", children: [_jsx("strong", { children: isEn ? pack.nameEn : pack.name }), _jsx("span", { className: "jfg-pack-badge", children: isEn ? pack.badgeEn : pack.badge })] }), _jsx("p", { className: "jfg-pack-desc", children: isEn ? pack.descriptionEn : pack.description })] })] }, pack.id));
                                    }) })] }), _jsxs("section", { "aria-label": tr('常规标记槽位', 'Standard Highlight Slots'), children: [_jsxs("div", { className: "jfg-section-head", children: [_jsxs("span", { className: "jfg-section-title", children: [_jsx(SlidersHorizontal, { size: 14, "aria-hidden": "true" }), tr('常规标记槽位', 'Standard Highlight Slots')] }), _jsx("span", { className: "jfg-section-hint", children: tr('自由混搭 Last Job、最高分辨率与双冠外框', 'Mix and match Last Job, Best Resolution, and Dual Crown frames') })] }), _jsx("div", { className: "jfg-slot-grid", children: STANDARD_SLOTS.map((slot) => {
                                        const activePackId = selection[slot.id];
                                        const variant = resolveJobFrameVariant(selection, slot.id);
                                        return (_jsxs("div", { className: `jfg-slot-card is-${slot.id}`, children: [_jsx("div", { className: "jfg-slot-stage", children: _jsx(MiniFramePreview, { packId: activePackId, slot: slot.id, cardWidth: 108, cardHeight: 79 }) }), _jsxs("div", { className: "jfg-slot-info", children: [_jsxs("div", { className: "jfg-slot-label", children: [_jsx("span", { children: isEn ? slot.labelEn : slot.label }), _jsx("small", { children: variant.geometry ? (isEn ? slot.hintEn : slot.hint) : tr('已隐藏外框', 'Frame hidden') })] }), _jsx("div", { className: "jfg-slot-options", role: "group", "aria-label": isEn ? slot.labelEn : slot.label, children: JOB_FRAME_PACKS.map((pack) => (_jsx("button", { type: "button", className: "jfg-slot-chip", "aria-pressed": activePackId === pack.id, onClick: () => onChange({ ...selection, [slot.id]: pack.id }), children: isEn ? pack.badgeEn : pack.badge }, pack.id))) })] })] }, slot.id));
                                    }) })] }), _jsxs("section", { "aria-label": tr('Final Map 专属画廊', 'Final Map Gallery'), children: [_jsxs("div", { className: "jfg-section-head jfg-final-head", children: [_jsxs("span", { className: "jfg-section-title", children: [_jsx(Bookmark, { size: 14, "aria-hidden": "true", style: { color: activeFinal.theme.accent } }), tr('Final Map 专属画廊', 'Final Map Gallery'), _jsxs("span", { className: "jfg-final-current", children: [isEn ? activeFinal.theme.nameEn : activeFinal.theme.name, ' · ', activeFinal.mode === 'animated' ? tr('角色动图', 'Animated Chibi') : tr('无人物静框', 'Clean Frame')] })] }), _jsxs("div", { className: "jfg-final-controls", children: [_jsx("div", { className: "jfg-series-tabs", role: "tablist", "aria-label": tr('Final Map 系列筛选', 'Filter Final Map series'), children: SERIES_TABS.map((tab) => {
                                                        const count = tab.id === 'all'
                                                            ? FINAL_MAP_THEMES.length
                                                            : FINAL_MAP_THEMES.filter((item) => item.series === tab.id).length;
                                                        return (_jsxs("button", { type: "button", role: "tab", "aria-selected": seriesFilter === tab.id, className: "jfg-series-tab", onClick: () => setSeriesFilter(tab.id), children: [_jsx("span", { children: isEn ? tab.labelEn : tab.label }), _jsx("small", { children: count })] }, tab.id));
                                                    }) }), _jsxs("div", { className: "jfg-mode-switch", role: "group", "aria-label": tr('Final Map 展示形态', 'Final Map frame style'), children: [_jsx("button", { type: "button", className: "jfg-mode-btn", "aria-pressed": finalBrowseMode === 'classic', onClick: () => {
                                                                setFinalBrowseMode('classic');
                                                                onChange({
                                                                    ...selection,
                                                                    'final-map': makeFinalStyleId(activeFinal.theme.id, 'classic'),
                                                                });
                                                            }, children: tr('无人物静框', 'Clean Frame') }), _jsx("button", { type: "button", className: "jfg-mode-btn", "aria-pressed": finalBrowseMode === 'animated', onClick: () => {
                                                                setFinalBrowseMode('animated');
                                                                onChange({
                                                                    ...selection,
                                                                    'final-map': makeFinalStyleId(activeFinal.theme.id, 'animated'),
                                                                });
                                                            }, children: tr('角色动图', 'Animated Chibi') })] })] })] }), _jsx("div", { className: "jfg-final-grid", children: filteredFinalThemes.map((theme) => {
                                        const targetStyleId = makeFinalStyleId(theme.id, finalBrowseMode);
                                        const isSelected = activeFinal.theme.id === theme.id && activeFinal.mode === finalBrowseMode;
                                        const variant = resolveFinalThemeVariant(theme, finalBrowseMode);
                                        return (_jsxs("button", { type: "button", className: "jfg-final-card", style: { ['--jfg-accent']: theme.accent }, "aria-pressed": isSelected, onClick: () => onChange({ ...selection, 'final-map': targetStyleId }), children: [_jsxs("div", { className: `jfg-final-stage${finalBrowseMode === 'animated' ? ' is-animated' : ''}`, children: [isSelected ? (_jsxs("span", { className: "jfg-pack-check", children: [_jsx(Check, { size: 11, "aria-hidden": "true" }), tr('已启用', 'Active')] })) : null, _jsx(MiniFrameBox, { imageUrl: variant.imageUrl, cssInset: variant.cssInset, cardWidth: 102, cardHeight: 75 })] }), _jsxs("div", { className: "jfg-final-meta", children: [_jsx("strong", { children: isEn ? theme.nameEn : theme.name }), _jsx("span", { className: "jfg-final-series", children: seriesLabel(theme.series, isEn) })] })] }, `${theme.id}-${finalBrowseMode}`));
                                    }) })] })] })] }) }), document.body);
}
