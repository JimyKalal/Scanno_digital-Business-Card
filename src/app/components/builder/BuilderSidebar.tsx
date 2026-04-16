import React, { useState } from 'react';
import {
    DndContext,
    closestCenter,
    PointerSensor,
    KeyboardSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    Eye,
    EyeOff,
    Type,
    Image as ImageIcon,
    Square,
    Check,
    Phone,
    Mail,
    Globe,
    Layout,
    List,
    Minus,
    QrCode,
    Repeat,
    Palette,
    Layers
} from 'lucide-react';
import type { Layer, PaletteJson } from './types/template';
import { KonvaCanvas } from './KonvaCanvas';

// ─── Default PaletteJson for thumbnails (new format) ─────────────────────────
const DEFAULT_PALETTE: PaletteJson = {
    colors: {
        primary: '#1565C0', secondary: '#e3f0ff', bg: '#ffffff',
        text_primary: '#0d2137', text_secondary: '#546e7a',
        border: '#e0e7f0', accent: '#1565C0',
    },
    layers: {
        'top-bar':  { backgroundColor: '#1565C0' },
        'l-panel':  { backgroundColor: '#1565C0' },
        'sidebar':  { backgroundColor: '#1565C0' },
        'accent-bar': { backgroundColor: '#1565C0' },
        'name':     { color: '#0d2137', fontFamily: 'Outfit',  fontWeight: 800, fontSize: 32 },
        'l-name':   { color: '#0d2137', fontFamily: 'Outfit',  fontWeight: 800, fontSize: 32 },
        'title':    { color: '#546e7a', fontFamily: 'Inter',   fontWeight: 500, fontSize: 16 },
        'l-title':  { color: '#546e7a', fontFamily: 'Inter',   fontWeight: 500, fontSize: 16 },
        'company':  { color: '#0d2137', fontFamily: 'Inter',   fontWeight: 700, fontSize: 14 },
        'l-company':{ color: '#0d2137', fontFamily: 'Inter',   fontWeight: 700, fontSize: 14 },
        'email':    { color: '#1565C0', fontFamily: 'Inter',   fontWeight: 400, fontSize: 12 },
        'l-email':  { color: '#1565C0', fontFamily: 'Inter',   fontWeight: 400, fontSize: 12 },
        'phone':    { color: '#546e7a', fontFamily: 'Inter',   fontWeight: 400, fontSize: 12 },
        'l-phone':  { color: '#546e7a', fontFamily: 'Inter',   fontWeight: 400, fontSize: 12 },
        'divider':  { backgroundColor: '#e0e7f0' },
        'l-div':    { backgroundColor: '#e0e7f0' },
        'links':    { iconColor: '#1565C0', textColor: '#546e7a' },
        'l-links':  { iconColor: '#1565C0', textColor: '#1565C0' },
    },
};

// ─── Demo preview data ─────────────────────────────────────────────────────
const PREVIEW_DATA: any = {
    full_name: 'Alex Jordan',
    name: 'Alex Jordan',
    job_title: 'Product Designer',
    title: 'Product Designer',
    company: 'TechCorp',
    email: 'alex@techcorp.com',
    phone: '+1 234 567 8900',
    website: 'alexjordan.design',
    avatar_url: 'https://i.pravatar.cc/60?u=aj',
    logo_url: '',
    social_links: [
        { platform: 'linkedin', url: '' },
        { platform: 'twitter', url: '' },
    ],
};

// ─── Layout Thumbnail ──────────────────────────────────────────────────────
function LayoutThumbnail({ layout, palette }: { layout: any; palette?: PaletteJson }) {
    const lj = layout.layout_json || layout;
    const view = lj.portrait || lj.landscape || lj.front || (lj.canvas ? lj : null);
    const canvas = view?.canvas;
    const layers: Layer[] = view?.layers || [];

    if (!canvas || !layers.length) {
        return (
            <div className="w-full h-full bg-white rounded-lg border border-slate-100 flex flex-col p-2 gap-1.5">
                <div className="w-1/3 h-1.5 bg-blue-100 rounded-full" />
                <div className="w-full h-1 bg-slate-50 rounded-full" />
                <div className="w-3/4 h-1 bg-slate-50 rounded-full" />
            </div>
        );
    }

    const THUMB_W = 100;
    const THUMB_H = 60;
    const scale = THUMB_W / (canvas.width || 340);
    const activePalette: PaletteJson = palette || DEFAULT_PALETTE;

    return (
        <div style={{ width: THUMB_W, height: THUMB_H, overflow: 'hidden', borderRadius: 3, boxShadow: '0 1px 6px rgba(0,0,0,0.10)' }}>
            <KonvaCanvas
                layers={layers}
                canvas={canvas}
                data={PREVIEW_DATA}
                palette={activePalette}
                isPreview={true}
                scale={scale}
                onSelectLayer={() => { }}
                onUpdateLayer={() => { }}
            />
        </div>
    );
}

// ─── Sortable Item ─────────────────────────────────────────────────────────
interface SortableLayerItemProps {
    key?: string | number;
    layer: Layer;
    isSelected: boolean;
    onSelect: (id: string) => void;
    onToggleVis: (id: string) => void;
}

const getLayerIcon = (layer: Layer) => {
    const name = (layer.name || '').toLowerCase();
    const type = layer.type;
    if (type === 'image' || type === 'logo' || type === 'avatar') return <ImageIcon className="w-3.5 h-3.5 text-blue-500" />;
    if (type === 'shape' || (type as any) === 'shape_rect') return <Square className="w-3.5 h-3.5" />;
    if (type === 'divider') return <Minus className="w-3.5 h-3.5 opacity-50" />;
    if (type === 'background') return <Layout className="w-3.5 h-3.5 opacity-50" />;
    if (type === 'link_group' || (type as any) === 'social_group' || (type as any) === 'socials') return <List className="w-3.5 h-3.5" />;
    if (type === 'qr') return <QrCode className="w-3.5 h-3.5" />;
    if (type === 'icon') return <Globe className="w-3.5 h-3.5" />;
    if (type === 'contact_row' || (type as any) === 'icon_row') {
        const field = (layer as any).field || '';
        if (field.includes('phone')) return <Phone className="w-3.5 h-3.5" />;
        if (field.includes('email')) return <Mail className="w-3.5 h-3.5" />;
        return <Globe className="w-3.5 h-3.5" />;
    }
    return <Type className="w-3.5 h-3.5" />;
};

const getLayerDisplayName = (layer: Layer) => {
    if (layer.name) return layer.name;

    // Fallback based on type and field
    const type = layer.type;
    const field = (layer as any).field || '';

    if (type === 'text') {
        if (field.includes('full_name')) return 'Full Name';
        if (field.includes('title')) return 'Job Title';
        if (field.includes('company')) return 'Company Name';
        return `Text: ${field || 'Untitled'}`;
    }

    if (type === 'image' || type === 'logo' || type === 'avatar') {
        if (field === 'avatar' || type === 'avatar') return 'Avatar Image';
        if (field === 'logo' || type === 'logo') return 'Logo Image';
        return 'Image Layer';
    }

    if (type === 'shape') return 'Shape Element';
    if (type === 'divider') return 'Divider Line';
    if (type === 'background') return 'Background';
    if ((type as any) === 'icon_row' || type === 'contact_row') return `Contact: ${field || 'Info'}`;
    if (type === 'link_group' || (type as any) === 'social_group') return 'Links / Socials';
    if (type === 'qr') return 'QR Code';

    return `${type.charAt(0).toUpperCase() + type.slice(1)} Layer`;
};

function SortableLayerItem({ layer, isSelected, onSelect, onToggleVis }: SortableLayerItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: layer.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            onClick={() => onSelect(layer.id)}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${isSelected
                ? 'bg-blue-50 border-blue-100'
                : 'hover:bg-slate-50 border-transparent'
                } ${isDragging ? 'opacity-50 z-50 shadow-lg bg-white border-blue-400' : 'border'}`}
        >
            <div
                {...attributes}
                {...listeners}
                className="cursor-grab active:cursor-grabbing p-1 text-slate-300 hover:text-slate-500 transition-colors"
            >
                <Repeat className="w-3 h-3" />
            </div>

            <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {getLayerIcon(layer)}
            </div>

            <span className={`flex-1 text-[11px] font-bold truncate ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                {getLayerDisplayName(layer)}
            </span>

            <button
                onClick={(e: any) => { e.stopPropagation(); onToggleVis(layer.id); }}
                className={`p-1 shrink-0 transition-colors rounded ${isSelected ? 'text-blue-500 hover:bg-blue-100' : 'text-slate-300 hover:text-slate-500'}`}
            >
                {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            </button>
        </div>
    );
}

interface BuilderSidebarProps {
    layers: Layer[];
    selectedLayerId: string | null;
    onSelect: (id: string) => void;
    onToggleVisibility: (id: string) => void;
    onReorder: (activeId: string, overId: string) => void;
    onAddLayer: (type: any) => void;
    activeLayoutId: string;
    onSelectLayout: (layout: any) => void;
    activePaletteId: string;
    onSelectPalette: (palette: any) => void;
    layouts: any[];
    palettes: any[];
    templates: any[];
    onSelectTemplate: (template: any) => void;
}

const LAYOUT_CATEGORY_LABELS: Record<string, string> = {
    'all': 'All Templates',
    'accent_bar': 'Sidebar Accents',
    'header_block': 'Header Blocks',
    'two_column': 'Two Column',
    'name_hero': 'Personal Hero',
    'glassmorphic': 'Modern Glass',
    'general': 'General'
};

const LAYOUT_CATEGORIES = ['All', 'accent_bar', 'header_block', 'two_column', 'name_hero', 'glassmorphic'];

export function BuilderSidebar({
    layers,
    selectedLayerId,
    onSelect,
    onToggleVisibility,
    onReorder,
    onAddLayer,
    activeLayoutId,
    onSelectLayout,
    activePaletteId,
    onSelectPalette,
    layouts,
    palettes,
    templates,
    onSelectTemplate
}: BuilderSidebarProps) {
    const [activeLayoutCategory, setActiveLayoutCategory] = useState('All');
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor)
    );

    const handleDragEnd = (event: any) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            onReorder(active.id as string, over.id as string);
        }
    };

    return (
        <div className="w-[320px] shrink-0 bg-white border-r border-slate-200 flex flex-col shadow-sm">
            <div className="p-6 space-y-8 overflow-y-auto custom-scrollbar">

                {/* ─── Saved Templates (Library) ────────────────── */}
                {templates.length > 0 && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Layers className="w-3.5 h-3.5 text-blue-600" />
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Library</h3>
                            </div>
                            <span className="text-[10px] font-bold text-slate-300 bg-slate-50 px-2 py-0.5 rounded-full">{templates.length}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            {templates.map((t) => {
                                const layoutJson = t.layout_json || t.layout?.json || t.layout;
                                const paletteJson = t.palette_json || t.palette?.json || t.palette;
                                return (
                                    <button
                                        key={t.id}
                                        onClick={() => onSelectTemplate(t)}
                                        className={`group relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all ${
                                            activeLayoutId && activePaletteId && t.layout_id === activeLayoutId && t.palette_id === activePaletteId
                                            ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                                            : 'border-slate-100 hover:border-slate-200'
                                            }`}
                                    >
                                        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-white">
                                            <LayoutThumbnail 
                                                layout={layoutJson} 
                                                palette={paletteJson} 
                                            />
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-[9px] font-black text-white uppercase tracking-wider truncate">{t.name}</span>
                                        </div>
                                        {activeLayoutId && activePaletteId && t.layout_id === activeLayoutId && t.palette_id === activePaletteId && (
                                            <div className="absolute top-2 right-2 bg-blue-500 text-white p-1 rounded-full shadow-lg">
                                                <Check className="w-2.5 h-2.5" />
                                            </div>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* ─── Layers ────────────────────────────────── */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Layout className="w-3.5 h-3.5 text-blue-600" />
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Layers</h3>
                        </div>
                        <span className="text-[10px] font-bold text-slate-300 bg-slate-50 px-2 py-0.5 rounded-full">{layers.length}</span>
                    </div>

                    <div className="space-y-1.5">
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            <SortableContext items={layers.map(l => l.id)} strategy={verticalListSortingStrategy}>
                                {layers.slice().reverse().map((layer) => (
                                    <SortableLayerItem
                                        key={layer.id}
                                        layer={layer}
                                        isSelected={selectedLayerId === layer.id}
                                        onSelect={onSelect}
                                        onToggleVis={onToggleVisibility}
                                    />
                                ))}
                            </SortableContext>
                        </DndContext>

                        {layers.length === 0 && (
                            <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-3xl opacity-50 space-y-3">
                                <Layout className="w-6 h-6 text-slate-300" />
                                <p className="text-[10px] font-bold text-slate-400">No layers added yet</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ─── Layouts ─────────────────────────────── */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Square className="w-3.5 h-3.5 text-blue-600" />
                            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Layouts</h3>
                        </div>
                        <span className="text-[10px] font-bold text-slate-300 bg-slate-50 px-2 py-0.5 rounded-full">{layouts.length}</span>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex flex-wrap gap-1">
                        {LAYOUT_CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveLayoutCategory(cat)}
                                className={`px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-widest transition-all ${activeLayoutCategory === cat
                                    ? 'bg-slate-900 text-white shadow-sm'
                                    : 'bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                                    }`}
                            >
                                {LAYOUT_CATEGORY_LABELS[cat.toLowerCase()] || cat}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-6">
                        {LAYOUT_CATEGORIES.slice(1).filter(cat => activeLayoutCategory === 'All' || activeLayoutCategory === cat).map(cat => {
                            const filtered = layouts.filter(l => {
                                const lCat = l.layout_category || l.family || 'general';
                                return lCat === cat;
                            });
                            if (filtered.length === 0) return null;

                            return (
                                <div key={cat} className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <div className="h-px flex-1 bg-slate-100" />
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest shrink-0">
                                            {LAYOUT_CATEGORY_LABELS[cat] || cat}
                                        </span>
                                        <div className="h-px flex-1 bg-slate-100" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        {filtered.map((layout) => (
                                            <button
                                                key={layout.id}
                                                onClick={() => onSelectLayout(layout)}
                                                className={`group relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all ${activeLayoutId === layout.id
                                                    ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                                                    : 'border-slate-100 hover:border-slate-200'
                                                    }`}
                                            >
                                                <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-white">
                                                    <LayoutThumbnail layout={layout} />
                                                </div>
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-[9px] font-black text-white uppercase tracking-wider">{layout.name}</span>
                                                </div>
                                                {activeLayoutId === layout.id && (
                                                    <div className="absolute top-2 right-2 bg-blue-500 text-white p-1 rounded-full shadow-lg">
                                                        <Check className="w-2.5 h-2.5" />
                                                    </div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ─── Themes ──────────────────────────────── */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                        <Palette className="w-3.5 h-3.5 text-blue-600" />
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Themes</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {palettes
                            .filter((palette) => {
                                // Filter by compatible_categories if a layout is active
                                const activeLayout = layouts.find(l => l.id === activeLayoutId);
                                const layoutCategory = activeLayout?.layout_category ||
                                    activeLayout?.layout_json?.category || null;
                                if (!layoutCategory) return true;
                                const compat: string[] = palette.compatible_categories ||
                                    palette.palette_json?.compatible_categories || [];
                                return compat.length === 0 || compat.includes(layoutCategory);
                            })
                            .map((palette) => {
                                // Support both new format (palette_json.colors) and old flat format
                                const colors = palette.palette_json?.colors || palette.colors || {};
                                const primaryColor = colors.primary || palette.preview_color || '#3b82f6';
                                const secondaryColor = colors.secondary || '#64748b';
                                return (
                                    <button
                                        key={palette.id}
                                        onClick={() => onSelectPalette(palette)}
                                        className={`group p-3 rounded-2xl border-2 transition-all ${
                                            activePaletteId === palette.id
                                                ? 'border-blue-500 bg-blue-50/30'
                                                : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="flex -space-x-1.5">
                                                <div className="w-3 h-3 rounded-full border border-white shadow-sm" style={{ background: primaryColor }} />
                                                <div className="w-3 h-3 rounded-full border border-white shadow-sm" style={{ background: secondaryColor }} />
                                            </div>
                                            <span className={`text-[10px] font-bold ${activePaletteId === palette.id ? 'text-blue-700' : 'text-slate-600'}`}>
                                                {palette.name}
                                            </span>
                                        </div>
                                        {/* Compatibility Tags */}
                                        <div className="flex flex-wrap gap-1 mb-2">
                                            {(palette.compatible_categories || palette.palette_json?.compatible_categories || []).map((cat: string) => (
                                                <span key={cat} className="px-1.5 py-0.5 bg-slate-100 text-slate-400 rounded-md text-[7px] font-black uppercase tracking-tighter">
                                                    {LAYOUT_CATEGORY_LABELS[cat] || cat}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex gap-1">
                                            {Object.entries(colors).slice(0, 4).map(([key, val]) => (
                                                <div key={key} className="flex-1 h-1 rounded-full border border-white shadow-sm" style={{ background: val as string }} />
                                            ))}
                                        </div>
                                    </button>
                                );
                            })}
                    </div>
                </div>
            </div>
        </div>
    );
}
