import React, { useCallback, useState, useEffect } from 'react';
import { toast } from 'sonner';
import { DragEndEvent } from '@dnd-kit/core';
import {
    Save, Download, Undo2, Redo2, Monitor, Smartphone, Repeat,
    ChevronLeft, Palette, Layout, ChevronDown, Check, MousePointer2,
    Type, Image as ImageIcon, QrCode, ShieldHalf, Shapes, AlignLeft, Eye, EyeOff,
    Square, AlignCenter, AlignRight, AlignVerticalJustifyCenter, AlignVerticalJustifyStart, AlignVerticalJustifyEnd,
    User, List, Minus, PlusCircle, Mail, Phone, Info, Globe, RotateCcw, Layers, Plus, ArrowUpRight
} from 'lucide-react';
import { BuilderSidebar } from './BuilderSidebar';
import { LayerEditorPanel } from './LayerEditorPanel';
import { CanvasPreview } from './CanvasPreview';
import { useTemplateState } from './hooks/useTemplateState';
import type { Layer, CardData, CanvasConfig, ImageLayer, TextLayer, ShapeLayer, LinkGroupLayer, DividerLayer, BackgroundLayer, IconLayer } from './types/template';
import { CardBack } from '../business-cards/CardBack';
import type { CardSide } from '../../types/card';

const API_BASE = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_URL) || 'http://localhost:3001';


function AlignDropdown({ onAlign, disabled }: { onAlign: (type: string) => void, disabled: boolean }) {
    const [open, setOpen] = useState(false);
    const options = [
        { id: 'left', label: 'Left', icon: <AlignLeft className="w-4 h-4" /> },
        { id: 'center', label: 'Center', icon: <AlignCenter className="w-4 h-4" /> },
        { id: 'right', label: 'Right', icon: <AlignRight className="w-4 h-4" /> },
        { id: 'top', label: 'Top', icon: <AlignVerticalJustifyStart className="w-4 h-4" /> },
        { id: 'middle', label: 'Middle', icon: <AlignVerticalJustifyCenter className="w-4 h-4" /> },
        { id: 'bottom', label: 'Bottom', icon: <AlignVerticalJustifyEnd className="w-4 h-4" /> },
    ];

    return (
        <div className="relative" onMouseLeave={() => setOpen(false)}>
            <ToolbarButton
                icon={<AlignLeft className={`w-5 h-5 transition-transform ${open ? 'scale-110' : ''}`} />}
                label="Align"
                onClick={() => setOpen(!open)}
                disabled={disabled}
                active={open}
            />
            {open && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-40 bg-white border border-slate-200 rounded-2xl shadow-2xl z-[100] py-2 animate-in fade-in zoom-in-95 duration-200">
                    <p className="px-4 py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Align Element</p>
                    {options.map(o => (
                        <button
                            key={o.id}
                            onClick={() => { onAlign(o.id); setOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            <div className="shrink-0 opacity-70">{o.icon}</div>
                            <span className="text-[11px] font-bold">{o.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

// ...

// ─── Demo card data (for canvas preview) ─────────────────────────────────────
const DEMO_DATA: CardData = {
    full_name: 'Alex Jordan',
    job_title: 'CEO',
    company: 'Google',
    email: 'alex@example.com',
    phone: '+1 555 123 4567',
    avatar_url: 'https://i.pravatar.cc/150?u=123',
    logo_url: 'https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg'
};

// ─── Toolbar Item Component ──────────────────────────────────────────────────
function ToolbarButton({ icon, label, onClick, disabled = false, active = false }: { icon: React.ReactNode, label: string, onClick: () => void, disabled?: boolean, active?: boolean }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`flex flex-col items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all ${active ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                } disabled:opacity-30`}
        >
            <div className="shrink-0">{icon}</div>
            <span className="text-[9px] font-bold uppercase tracking-wider">{label}</span>
        </button>
    );
}

function ToolbarGroup({ label, children }: { label: string, children: React.ReactNode }) {
    return (
        <div className="flex flex-col items-center px-4 border-r border-slate-200 last:border-r-0">
            <div className="flex items-center gap-1 mb-2">
                {children}
            </div>
            <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em] leading-none">{label}</span>
        </div>
    );
}

// ─── Preview Modal ──────────────────────────────────────────────────────────
function PreviewModal({
    isOpen,
    onClose,
    template,
    palette,
    data
}: {
    isOpen: boolean;
    onClose: () => void;
    template: any;
    palette: any;
    data: CardData;
}) {
    if (!isOpen) return null;

    const landscape = template.landscape || { layers: [], canvas: { width: 340, height: 200 } };
    const isLandscapeOk = landscape.layers.length > 0;
    const landscapeLayers = landscape.layers || [];

    return (
        <div className="fixed inset-0 z-[999] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-8 animate-in fade-in duration-300">
            <div className="absolute inset-0" onClick={onClose} />
            <div className="relative bg-white rounded-[32px] w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col">
                <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between shrink-0">
                    <div>
                        <h2 className="text-2xl font-black text-slate-800 tracking-tight">Design Preview</h2>
                        <p className="text-sm font-medium text-slate-400 mt-1">Final verification of your 340x200 landscape card</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-slate-100 hover:bg-slate-200 rounded-2xl text-slate-600 font-black text-[10px] uppercase tracking-widest transition-all"
                    >
                        Close Preview
                    </button>
                </div>

                <div className="p-12 bg-slate-50/50 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-3 mb-6">
                        <span className={`w-2.5 h-2.5 rounded-full ${isLandscapeOk ? 'bg-green-500' : 'bg-red-500'} `} />
                        <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">Landscape (340x200)</h3>
                    </div>
                    
                    <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100 flex items-center justify-center">
                        {isLandscapeOk ? (
                            <div className="overflow-hidden rounded-2xl shadow-sm border border-slate-200" style={{ width: 340, height: 200 }}>
                                <CanvasPreview
                                    template={template}
                                    activeSideData={landscape}
                                    layers={landscapeLayers}
                                    data={data}
                                    palette={palette}
                                    selectedLayerId={null}
                                    viewMode="desktop"
                                    isBuilderMode={false}
                                    onLayerClick={() => { }}
                                    onLayerMove={() => { }}
                                />
                            </div>
                        ) : (
                            <div className="w-[340px] h-[200px] bg-slate-100 rounded-xl flex items-center justify-center text-slate-300">
                                <ImageIcon className="w-8 h-8 opacity-20" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Toolbar Dropdowns ──────────────────────────────────────────────────────

function ShapeDropdown({ onAdd }: { onAdd: (shape: string) => void }) {
    const [open, setOpen] = useState(false);
    const shapes = [
        { id: 'rect', label: 'Rectangle', icon: <Square className="w-4 h-4" /> },
        { id: 'circle', label: 'Circle', icon: <div className="w-4 h-4 rounded-full border-2 border-current" /> },
        { id: 'line', label: 'Line', icon: <Minus className="w-4 h-4" /> },
        { id: 'gradient', label: 'Gradient', icon: <div className="w-4 h-4 rounded border-2 border-current bg-gradient-to-br from-slate-400 to-slate-100" /> },
        { id: 'divider', label: 'Thin Divider', icon: <Minus className="w-4 h-1 opacity-50" /> },
        { id: 'background', label: 'Background Layer', icon: <Layout className="w-4 h-4" /> },
    ];

    return (
        <div className="relative" onMouseLeave={() => setOpen(false)}>
            <ToolbarButton
                icon={<Shapes className={`w-5 h-5 transition-transform ${open ? 'scale-110' : ''} `} />}
                label="Shapes"
                onClick={() => setOpen(!open)}
                active={open}
            />
            {open && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-2xl z-[100] py-2 animate-in fade-in zoom-in-95 duration-200">
                    <p className="px-4 py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Select Element</p>
                    {shapes.map(s => (
                        <button
                            key={s.id}
                            onClick={() => { onAdd(s.id); setOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            <div className="shrink-0 opacity-70">{s.icon}</div>
                            <span className="text-[11px] font-bold">{s.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function AddMoreDropdown({
    onAddLinkGroup,
    onAddContactRow,
    onAddIcon
}: {
    onAddLinkGroup: () => void,
    onAddContactRow: (field: string) => void,
    onAddIcon: () => void
}) {
    const [open, setOpen] = useState(false);
    const options = [
        { id: 'link_group', label: 'Social Link Group', icon: <List className="w-4 h-4" />, onClick: onAddLinkGroup },
        { id: 'contact_email', label: 'Email with Icon', icon: <Mail className="w-4 h-4" />, onClick: () => onAddContactRow('email') },
        { id: 'contact_phone', label: 'Phone with Icon', icon: <Phone className="w-4 h-4" />, onClick: () => onAddContactRow('phone') },
        { id: 'icon', label: 'Custom Icon', icon: <PlusCircle className="w-4 h-4" />, onClick: onAddIcon },
    ];

    return (
        <div className="relative" onMouseLeave={() => setOpen(false)}>
            <ToolbarButton
                icon={<PlusCircle className={`w-5 h-5 transition-transform ${open ? 'scale-110' : ''} `} />}
                label="More"
                onClick={() => setOpen(!open)}
                active={open}
            />
            {open && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white border border-slate-200 rounded-2xl shadow-2xl z-[100] py-2 animate-in fade-in zoom-in-95 duration-200">
                    <p className="px-4 py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Advanced Layers</p>
                    {options.map(opt => (
                        <button
                            key={opt.id}
                            onClick={() => { opt.onClick(); setOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            <div className="shrink-0 opacity-70">{opt.icon}</div>
                            <span className="text-[11px] font-bold">{opt.label}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

function PaletteDropdown({
    palettes,
    activeId,
    onSelect
}: {
    palettes: any[],
    activeId?: string,
    onSelect: (p: any) => void
}) {
    const [open, setOpen] = useState(false);
    const active = palettes.find(p => p.id === activeId);

    return (
        <div className="relative" onMouseLeave={() => setOpen(false)}>
            <ToolbarButton
                icon={<Palette className={`w-5 h-5 transition-transform ${open ? 'scale-110' : ''} `} />}
                label="Colors"
                onClick={() => setOpen(!open)}
                active={open}
            />
            {open && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl z-[100] py-2 animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                    <p className="px-4 py-2 text-[9px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Theme Palettes</p>
                    <div className="max-h-[300px] overflow-y-auto py-1">
                        {palettes.map(p => {
                            const colors = Object.values(p.palette_json || {}) as string[];
                            const isSelected = p.id === activeId;
                            return (
                                <button
                                    key={p.id}
                                    onClick={() => { onSelect(p); setOpen(false); }}
                                    className={`w-full flex flex-col gap-2 px-4 py-3 hover:bg-slate-50 transition-colors ${isSelected ? 'bg-blue-50/50' : ''} `}
                                >
                                    <div className="flex items-center justify-between pointer-events-none">
                                        <span className={`text-[11px] font-bold ${isSelected ? 'text-blue-600' : 'text-slate-700'} `}>{p.name}</span>
                                        {isSelected && <Check className="w-3.5 h-3.5 text-blue-600" />}
                                    </div>
                                    <div className="flex h-1.5 rounded-full overflow-hidden ring-1 ring-slate-100 pointer-events-none">
                                        {colors.slice(0, 6).map((c, i) => (
                                            <div key={i} className="flex-1" style={{ backgroundColor: c }} />
                                        ))}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── Save Modal ──────────────────────────────────────────────────────────────
function SaveTemplateModal({
    isOpen,
    onClose,
    onSave,
    isSaving,
    templateName,
    setTemplateName,
    selectedCategories,
    setSelectedCategories
}: {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
    isSaving: boolean;
    templateName: string;
    setTemplateName: (name: string) => void;
    selectedCategories: string[];
    setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
}) {
    if (!isOpen) return null;
    const CATEGORIES = ['Professional', 'Corporate', 'Creative', 'Minimal', 'Dark'];

    return (
        <div className="fixed inset-0 z-[1000] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-8 animate-in fade-in duration-200">
            <div className="absolute inset-0" onClick={onClose} />
            <div className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-lg font-black text-slate-800 tracking-tight">Save & Categorize</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">Template Name</label>
                        <input
                            type="text"
                            value={templateName}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTemplateName(e.target.value)}
                            className="w-full h-10 px-4 text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                            placeholder="e.g. Modern Professional Blue"
                        />
                    </div>
                    <div>
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">Categories</label>
                        <div className="flex flex-wrap gap-2">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategories((prev: string[]) => prev.includes(cat) ? prev.filter((c: string) => c !== cat) : [...prev, cat])}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${selectedCategories.includes(cat)
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                                        : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
                                        } `}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                    <button
                        onClick={onSave}
                        disabled={isSaving || !templateName}
                        className="w-full h-12 bg-slate-900 hover:bg-black text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <Save className="w-4 h-4" />
                        {isSaving ? 'Publishing...' : 'Publish Template'}
                    </button>
                </div>
            </div>
        </div>
    );
}

interface TemplateBuilderProps {
    initialTemplate?: any;
    onClearInitial?: () => void;
}

export function TemplateBuilder({ initialTemplate, onClearInitial }: TemplateBuilderProps) {
    const [palettes, setPalettes] = useState<any[]>([]);
    const [layouts, setLayouts] = useState<any[]>([]);
    const [templates, setTemplates] = useState<any[]>([]);
    const {
        template,
        activeOrientation,
        activeOrientationData,
        selectedLayerId,
        selectedLayer,
        mergedLayers,
        activePalette,
        activePaletteJson,
        canUndo,
        canRedo,
        setTemplate,
        updateCanvas,
        addTextLayer,
        addImageLayer,
        addShapeLayer,
        addQRLayer,
        addLinkGroupLayer,
        addContactRowLayer,
        addDividerLayer,
        addBackgroundLayer,
        addIconLayer,
        updateLayer,
        removeLayer,
        duplicateLayer,
        reorderLayers,
        moveLayer,
        toggleVisibility,
        selectLayer,
        undo,
        redo,
        commitStylesToPalette,
        setLayout,
        setPalette
    } = useTemplateState(palettes);

    const [activeSidebarTab, setActiveSidebarTab] = useState<'layers' | 'templates' | 'library' | 'palette'>('layers');
    const [cardSide, setCardSide] = useState<CardSide>('front');
    const [showPreview, setShowPreview] = useState(false);
    const [showSaveModal, setShowSaveModal] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [isSaving, setIsSaving] = useState(false);

    const { canvas = { width: 340, height: 200, background: '#fff' } } = activeOrientationData || {};
    const layers = mergedLayers;

    // ─── Filtering Logic (V2 Grouping) ───────────────────────────────────────
    const activeLayout = layouts.find(l => l.id === template.layoutId);
    const currentLayoutFamily = activeLayout?.layout_category || 'general';

    const compatiblePalettes = palettes.filter(p => {
        const compCats = Array.isArray(p.compatible_categories) ? p.compatible_categories : [];
        return compCats.includes(currentLayoutFamily);
    });

    // Fallback if no specific palettes match, show all (to prevent empty UI)
    const displayedPalettes = compatiblePalettes.length > 0 ? compatiblePalettes : palettes;

    // ─── Alignment Logic ──────────────────────────────────────────────────────
    const handleDragEnd = useCallback((event: DragEndEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        if (!selectedLayer || !('x' in selectedLayer) || !('y' in selectedLayer) || !('width' in selectedLayer)) return;

        // Assuming the drag event provides new x, y coordinates
        // This part of the logic is incomplete in the provided snippet,
        // but we'll assume `active.rect.current.translated` or similar
        // would provide the new position. For now, we'll just use the existing x, y
        // as the snippet only provided the start of the function.
        let newX = selectedLayer.x;
        let newY = selectedLayer.y;

        const lWidth = selectedLayer.width;

        // Placeholder for actual drag end logic, which would update newX, newY
        // based on the drag event's final position.
        // For example:
        // if (active.rect.current.translated) {
        //     newX = active.rect.current.translated.left;
        //     newY = active.rect.current.translated.top;
        // }

        // updateLayer(selectedLayer.id, { x: newX, y: newY }); // Uncomment and implement when full drag logic is available
    }, [selectedLayer, updateLayer]); // Dependencies for useCallback

    const handleAlign = useCallback((type: string) => {
        if (!selectedLayer || !('width' in selectedLayer)) return;

        let newX = selectedLayer.x;
        let newY = selectedLayer.y;

        const lWidth = selectedLayer.width;
        const lHeight = 'height' in selectedLayer ? selectedLayer.height : 0;

        switch (type) {
            case 'left': newX = 0; break;
            case 'center-h': newX = (canvas.width - lWidth) / 2; break;
            case 'right': newX = canvas.width - lWidth; break;
            case 'top': newY = 0; break;
            case 'center-v': newY = (canvas.height - lHeight) / 2; break;
            case 'bottom': newY = canvas.height - lHeight; break;
        }

        updateLayer(selectedLayer.id, { x: newX, y: newY });
    }, [selectedLayer, canvas, updateLayer]);

    // ─── Initial Fetch ───────────────────────────────────────────────────────
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [lRes, pRes, tRes] = await Promise.all([
                    fetch(`${API_BASE}/api/layouts`).then(r => r.json()),
                    fetch(`${API_BASE}/api/palettes`).then(r => r.json()),
                    fetch(`${API_BASE}/api/templates`).then(r => r.json())
                ]);
                const safeParse = (str: any) => {
                    if (typeof str === 'string') {
                        try { return JSON.parse(str); } catch (e) { return {}; }
                    }
                    return str || {};
                };

                const cleanLayouts = (Array.isArray(lRes) ? lRes : []).map(l => ({ ...l, layout_json: safeParse(l.layout_json) }));
                const cleanPalettes = (Array.isArray(pRes) ? pRes : []).map(p => ({ ...p, palette_json: safeParse(p.palette_json) }));
                const cleanTemplates = (Array.isArray(tRes) ? tRes : []).map(t => ({ ...t, layout_json: safeParse(t.layout_json) }));

                setLayouts(cleanLayouts);
                setPalettes(cleanPalettes);
                setTemplates(cleanTemplates);

                if (cleanLayouts.length > 0 && !template.layoutId) {
                    const firstLayout = cleanLayouts[0];
                    const json = firstLayout.layout_json;
                    const landscape = json.landscape || json.front || json;
                    setLayout(firstLayout.id, landscape, firstLayout.layout_category || firstLayout.family);
                }
                if (cleanPalettes.length > 0 && !template.paletteId) {
                    setPalette(cleanPalettes[0].id);
                }
            } catch (e) {
                console.error('Builder fetch failed:', e);
            }
        };
        fetchData();
    }, []);

    // ─── Load Initial Template (Deep Link from Pairings) ────────────────────
    useEffect(() => {
        if (initialTemplate) {
            setTemplate(initialTemplate);
            
            // Clear the initial template from parent so it doesn't re-trigger
            onClearInitial?.();
            toast.success(`Loaded Template: ${initialTemplate.name}`);
        }
    }, [initialTemplate, setTemplate, onClearInitial]);

    const handleSelectLayout = useCallback((item: any) => {
        // item can be a layout or a template (which has a layout and overrides)
        const layoutJson = item.layout_json || item.layout?.json;
        const overrides = item.layout_json || item.overrides;
        const layoutId = item.layout_id || item.id;

        const json = overrides || layoutJson;
        const isHorizontal = (item.orientation === 'horizontal' || item.orientation === 'landscape');

        let pLayout, lLayout;
        if (json.portrait || json.landscape) {
            pLayout = json.portrait;
            lLayout = json.landscape;
        } else if (json.front || json.back) {
            if (isHorizontal) {
                lLayout = json.front;
                pLayout = json.back || null;
            } else {
                pLayout = json.front;
                lLayout = json.back || null;
            }
        } else {
            if (isHorizontal) {
                lLayout = { layers: json.layers || [], canvas: json.canvas || {} };
                pLayout = null;
            } else {
                pLayout = { layers: json.layers || [], canvas: json.canvas || {} };
                lLayout = null;
            }
        }

        setLayout(layoutId, lLayout as any);

        if (!template.paletteId && palettes.length > 0) {
            setPalette(palettes[0].id);
        }
    }, [setLayout, setPalette, template.paletteId, palettes]);

    const handleSelectPalette = useCallback((palette: any) => {
        setPalette(palette.id);
    }, [setPalette]);

    const handleSaveAsNewLayout = async () => {
        if (!template.layoutId) return;
        setIsSaving(true);
        try {
            const cleanLayout = {
                landscape: template.landscape
            };
            const layoutPayload = {
                name: `${template.name} (Custom Layout) ${new Date().toLocaleTimeString()}`,
                orientation: 'family_pair',
                layout_json: cleanLayout,
                layout_category: currentLayoutFamily || 'general'
            };
            const res = await fetch(`${API_BASE}/api/layouts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(layoutPayload)
            });
            if (!res.ok) throw new Error('Failed to create new layout');
            const newLayout = await res.json();
            
            // Update current template to point to the new layout
            setTemplate({ ...template, layoutId: newLayout.id });
            toast.success('Cloned to new Layout record successfully!');
        } catch (e: any) {
            toast.error(e.message || 'Failed to clone layout');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveAsNewPalette = async () => {
        if (!template.paletteId) return;
        setIsSaving(true);
        try {
            commitStylesToPalette();
            const palettePayload = {
                name: `${template.name} (Custom Palette) ${new Date().toLocaleTimeString()}`,
                palette_json: activePaletteJson,
                preview_color: activePaletteJson?.colors?.accent || '#3b82f6',
                mood_tag: 'custom',
                compatible_categories: [currentLayoutFamily || 'general']
            };
            const res = await fetch(`${API_BASE}/api/palettes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(palettePayload)
            });
            if (!res.ok) throw new Error('Failed to create new palette');
            const newPalette = await res.json();

            setTemplate({ ...template, paletteId: newPalette.id });
            toast.success('Cloned to new Palette record successfully!');
        } catch (e: any) {
            toast.error(e.message || 'Failed to clone palette');
        } finally {
            setIsSaving(false);
        }
    };

    const handleUserCardSave = async () => {
        setIsSaving(true);
        try {
            commitStylesToPalette();
            const cardPayload = {
                name: template.name || 'My Card',
                template_id: template.id,
                layout_snapshot: {
                    landscape: template.landscape
                },
                palette_snapshot: activePaletteJson,
                template_data: DEMO_DATA,
                socials: DEMO_DATA.socials || []
            };

            const res = await fetch(`${API_BASE}/api/cards`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cardPayload)
            });

            if (!res.ok) throw new Error('Failed to save card');
            toast.success('Card Snapshot saved successfully! View it in User Panel.');
        } catch (err: any) {
            toast.error(err.message || 'Error saving card snapshot');
        } finally {
            setIsSaving(false);
        }
    };

    const handleSaveTemplatePair = useCallback(() => {
        if (!template.paletteId) {
            toast.error('Please select a Palette from the sidebar first.');
            return;
        }

        const isLandscapeOk = template.landscape && template.landscape.layers.length > 0;

        if (!isLandscapeOk) {
            toast.error('Please add at least one layer to the canvas before saving.');
            return;
        }

        setShowSaveModal(true);
    }, [template]);

    const submitTemplateSave = useCallback(async () => {
        setIsSaving(true);
        try {
            // 1. Create NEW Master Layout record
            const layoutPayload = {
                name: `${template.name} (Layout)`,
                orientation: 'landscape',
                layout_json: {
                    landscape: template.landscape
                },
                layout_category: currentLayoutFamily || 'general'
            };

            const layoutRes = await fetch(`${API_BASE}/api/layouts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(layoutPayload)
            });
            if (!layoutRes.ok) throw new Error('Failed to create new master layout');
            const newLayout = await layoutRes.json();

            // 2. Create NEW Master Palette record
            // Ensure any active inline edits are committed to the palette first
            commitStylesToPalette();
            const palettePayload = {
                name: `${template.name} (Palette)`,
                palette_json: activePaletteJson,
                preview_color: activePaletteJson?.colors?.accent || '#3b82f6',
                mood_tag: 'custom',
                compatible_categories: [currentLayoutFamily || 'general']
            };

            const paletteRes = await fetch(`${API_BASE}/api/palettes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(palettePayload)
            });
            if (!paletteRes.ok) throw new Error('Failed to create new master palette');
            const newPalette = await paletteRes.json();

            // 3. Create NEW Template linking the new master records
            const slug = (template.name || 'Untitled').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now();
            const orientation = 'landscape';

            const templateRes = await fetch(`${API_BASE}/api/templates`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: template.name,
                    slug,
                    layout_id: newLayout.id,    // Pointing to the NEW master
                    palette_id: newPalette.id,  // Pointing to the NEW master
                    orientation: 'landscape',
                    categories: selectedCategories,
                    layout_json: layoutPayload.layout_json, 
                }),
            });

            if (!templateRes.ok) throw new Error(`Template pair creation failed`);
            
            toast.success('New Master Layout, Palette, and Template created successfully!');
            setShowSaveModal(false);
            
            // Optionally refresh the lists to show the new items
            window.location.reload(); 
        } catch (err: any) {
            toast.error(err.message || 'Failed to clone template');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    }, [template, selectedCategories, currentLayoutFamily, activePaletteJson, commitStylesToPalette]);


    const handleReset = useCallback(() => {
        if (!template.layoutId) {
            toast.error('No layout selected to reset');
            return;
        }
        const master = layouts.find(l => l.id === template.layoutId);
        if (master) {
            handleSelectLayout(master);
            toast.success('Reset to original layout');
        } else {
            toast.error('Could not find original master layout');
        }
    }, [template.layoutId, layouts, handleSelectLayout]);

    return (
        <div className="flex flex-col h-screen bg-slate-50 font-sans overflow-hidden">

            {/* ─── Top Bar ────────────────────────────────── */}
            <div className="h-[72px] shrink-0 bg-white border-b border-slate-200 flex items-center px-6 shadow-sm z-50">

                {/* Left: Branding & Name */}
                <div className="flex items-center gap-6 min-w-[380px]">
                    <div className="space-y-0.5">
                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none">Template Builder</p>
                        <input
                            type="text"
                            value={template.name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTemplate({ ...template, name: e.target.value })}
                            className="text-sm font-bold text-slate-800 border-none bg-transparent focus:outline-none p-0 w-40"
                            placeholder="New Template"
                        />
                    </div>
                </div>

                {/* Center: Tools Section */}
                <div className="flex-1 flex items-center justify-center">
                    <ToolbarGroup label="Add">
                        <ToolbarButton icon={<Type className="w-5 h-5" />} label="Text" onClick={() => addTextLayer()} />
                        <ToolbarButton icon={<User className="w-5 h-5" />} label="Avatar" onClick={() => addImageLayer('avatar')} />
                        <ToolbarButton icon={<ShieldHalf className="w-5 h-5" />} label="Logo" onClick={() => addImageLayer('logo')} />
                        <ToolbarButton icon={<QrCode className="w-5 h-5" />} label="QR" onClick={() => addQRLayer()} />
                        <ToolbarButton icon={<List className="w-5 h-5" />} label="Links" onClick={() => addLinkGroupLayer()} />
                        <AddMoreDropdown
                            onAddLinkGroup={addLinkGroupLayer}
                            onAddContactRow={(f) => addContactRowLayer(f as any)}
                            onAddIcon={() => addIconLayer()}
                        />
                    </ToolbarGroup>

                    <ToolbarGroup label="Elements">
                        <ShapeDropdown onAdd={(s) => {
                            if (s === 'divider') addDividerLayer();
                            else if (s === 'background') addBackgroundLayer();
                            else addShapeLayer(s as any);
                        }} />
                    </ToolbarGroup>

                    <ToolbarGroup label="Style">
                        <PaletteDropdown
                            palettes={displayedPalettes}
                            activeId={template.paletteId}
                            onSelect={handleSelectPalette}
                        />
                        <AlignDropdown
                            onAlign={handleAlign}
                            disabled={!selectedLayerId}
                        />
                    </ToolbarGroup>

                    <ToolbarGroup label="History">
                        <ToolbarButton icon={<Undo2 className="w-5 h-5" />} label="Undo" onClick={undo} disabled={!canUndo} />
                        <ToolbarButton icon={<Redo2 className="w-5 h-5" />} label="Redo" onClick={redo} disabled={!canRedo} />
                    </ToolbarGroup>
                </div>

                {/* Right: Project Actions */}
                <div className="flex items-center gap-3 min-w-[580px] justify-end">
                    <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                        <button
                            onClick={handleSaveAsNewLayout}
                            disabled={isSaving || !template.layoutId}
                            className="px-3 py-1.5 hover:bg-white hover:shadow-sm rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest transition-all disabled:opacity-30"
                            title="Save as NEW Master layout (Non-destructive)"
                        >
                            Save as New Layout
                        </button>
                        <button
                            onClick={handleSaveAsNewPalette}
                            disabled={isSaving || !template.paletteId}
                            className="px-3 py-1.5 hover:bg-white hover:shadow-sm rounded-lg text-[10px] font-black text-slate-500 uppercase tracking-widest transition-all disabled:opacity-30 border-l border-slate-200"
                            title="Save as NEW Master palette (Non-destructive)"
                        >
                            Save as New Palette
                        </button>
                    </div>

                    <div className="w-px h-6 bg-slate-200 mx-1" />

                    <button
                        onClick={handleReset}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-slate-200"
                        title="Reset current layout to its original preset"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </button>
                    <button
                        onClick={() => setShowPreview(true)}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-slate-200"
                    >
                        <Eye className="w-4 h-4" />
                        Preview
                    </button>
                    <button
                        onClick={handleUserCardSave}
                        disabled={isSaving}
                        className="px-4 py-2 border border-blue-200 text-blue-600 hover:bg-blue-50 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                        title="Save card snapshot for end-user view"
                    >
                        <Save className="w-4 h-4" />
                        Save Card
                    </button>
                    <button
                        onClick={handleSaveTemplatePair}
                        disabled={isSaving}
                        className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-lg shadow-slate-900/20 active:scale-95 transition-all flex items-center gap-2"
                        title="Create a new official Master Template Pair"
                    >
                        <Layers className="w-4 h-4" />
                        Save Template Pair
                    </button>
                </div>
            </div>

            {/* ─── Main Content Area ────────────────────────────────────────────── */}
            <div className="flex flex-1 overflow-hidden">

                <BuilderSidebar
                    layers={layers}
                    selectedLayerId={selectedLayerId}
                    onSelect={id => selectLayer(id)}
                    onToggleVisibility={toggleVisibility}
                    onReorder={reorderLayers}
                    onAddLayer={type => {
                        if (type === 'text') addTextLayer();
                        else if (type === 'avatar') addImageLayer('avatar');
                        else if (type === 'logo') addImageLayer('logo');
                        else if (type === 'link_group') addLinkGroupLayer();
                        else if (type === 'qr') addQRLayer();
                        else if (type === 'divider') addDividerLayer();
                        else if (type === 'background') addBackgroundLayer();
                        else addShapeLayer();
                    }}
                    activeLayoutId={template.layoutId}
                    onSelectLayout={handleSelectLayout}
                    activePaletteId={template.paletteId}
                    onSelectPalette={handleSelectPalette}
                    layouts={layouts}
                    palettes={displayedPalettes}
                    templates={templates}
                    onSelectTemplate={setTemplate}
                />

                {/* ─── Centered Workspace ────────────────────────────────────────── */}
                <div className="flex-1 flex flex-col bg-slate-100 relative overflow-hidden">



                    {/* Canvas Area */}
                    <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
                        <div className="flex flex-col items-center gap-4 relative group/canvas transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                            <CanvasPreview
                                template={template}
                                activeSideData={activeOrientationData}
                                layers={mergedLayers}
                                data={DEMO_DATA}
                                palette={activePaletteJson}
                                selectedLayerId={selectedLayerId}
                                viewMode="desktop"
                                isBuilderMode={true}
                                onLayerClick={(id) => selectLayer(id)}
                                onLayerMove={(id, x, y) => updateLayer(id, { x, y })}
                                onLayerUpdate={(id, patch) => updateLayer(id, patch)}
                            />

                            <div className="px-3 py-1 bg-white/50 backdrop-blur-sm border border-slate-200 rounded-full shadow-sm mt-4">
                                <span className="text-[10px] font-bold text-slate-500 tabular-nums">
                                    {canvas.width} × {canvas.height} px
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <LayerEditorPanel
                    layer={selectedLayer}
                    canvas={canvas}
                    onUpdateCanvas={updateCanvas}
                    onUpdate={updateLayer}
                    onRemove={removeLayer}
                    onDuplicate={duplicateLayer}
                    onMove={moveLayer}
                />
            </div>

            <PreviewModal
                isOpen={showPreview}
                onClose={() => setShowPreview(false)}
                template={template}
                palette={activePaletteJson}
                data={DEMO_DATA}
            />

            <SaveTemplateModal
                isOpen={showSaveModal}
                onClose={() => setShowSaveModal(false)}
                onSave={submitTemplateSave}
                isSaving={isSaving}
                templateName={template.name || ''}
                setTemplateName={(name) => setTemplate({ ...template, name })}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
            />
        </div>
    );
}

function Dropdown({ label, value, icon, children }: { label: string, value: string, icon: React.ReactNode, children: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="relative group" onMouseLeave={() => setOpen(false)}>
            <button
                onClick={() => setOpen((o: boolean) => !o)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all"
            >
                <div className="shrink-0">{icon}</div>
                <div className="text-left w-32">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">{label}</p>
                    <p className="text-[11px] font-bold text-slate-800 truncate">{value}</p>
                </div>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${open ? 'rotate-180' : ''} `} />
            </button>
            {open && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl z-[100] py-2">
                    {children}
                </div>
            )}
        </div>
    );
}
