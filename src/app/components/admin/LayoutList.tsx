import React, { useEffect, useState } from 'react';
import { Layout, Trash2, Edit3, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { KonvaCanvas } from '../builder/KonvaCanvas';
import type { Layer, PaletteJson } from '../builder/types/template';

const API_BASE = 'http://localhost:3001/api';

// ─── Fallback PaletteJson so thumbnails always show styled colors ─────────────
const DEFAULT_PALETTE: PaletteJson = {
    colors: {
        primary: '#1565C0', secondary: '#e3f0ff', bg: '#ffffff',
        text_primary: '#0d2137', text_secondary: '#546e7a',
        border: '#e0e7f0', accent: '#1565C0',
    },
    layers: {
        'decoration':   { backgroundColor: '#e3f0ff', opacity: 0.5 },
        'logo':         { objectFit: 'contain' },
        'avatar':       { borderRadius: 999, objectFit: 'cover' },
        'name':         { color: '#0d2137', fontFamily: 'Outfit', fontWeight: 800, fontSize: 22 },
        'job_title':    { color: '#546e7a', fontFamily: 'Inter',  fontWeight: 500, fontSize: 13 },
        'company':      { color: '#0d2137', fontFamily: 'Inter',  fontWeight: 700, fontSize: 11 },
        'divider':      { backgroundColor: '#e0e7f0' },
        'email':        { color: '#1565C0', fontFamily: 'Inter',  fontWeight: 400, fontSize: 11 },
        'phone':        { color: '#546e7a', fontFamily: 'Inter',  fontWeight: 400, fontSize: 11 },
        'website':      { color: '#1565C0', fontFamily: 'Inter',  fontWeight: 400, fontSize: 11 },
        'address':      { color: '#546e7a', fontFamily: 'Inter',  fontWeight: 400, fontSize: 10 },
        'socials':      { iconColor: '#1565C0', textColor: '#546e7a', iconSize: 18 },
        'col_divider':  { backgroundColor: '#e0e7f0' },
        'accent_line':  { backgroundColor: '#1565C0' },
        'glass_panel':  { backgroundColor: 'rgba(255,255,255,0.4)', backdropFilter: 'blur(10px)', borderRadius: 12 },
        'bottom_bar':   { backgroundColor: '#0d2137' }
    },
};



// ─── Demo data for inline previews ──────────────────────────────────────────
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

// ─── Scaled thumbnail renderer ───────────────────────────────────────────────
function LayoutThumbnail({ layout }: { layout: any }) {
    // DB stores layout_json as { portrait: { canvas, layers }, landscape: { canvas, layers } }
    // or legacy flat: { canvas, layers }. Some use both.
    const lj = layout.layout_json || layout;

    // Prefer portrait (taller/richer), then landscape, then flat
    const view = lj.portrait || lj.landscape || lj.front || (lj.canvas ? lj : null);
    const canvas = view?.canvas;
    const layers: Layer[] = view?.layers || [];

    if (!canvas || !layers.length) {
        return (
            <div className="flex flex-col items-center gap-2 opacity-30">
                <Layout className="w-8 h-8" />
            </div>
        );
    }

    // Container is always 240px wide; height adapts to 340:200 ratio
    const CONTAINER_W = 240;
    const CONTAINER_H = 141; // High-precision 340:200 match
    const scale = CONTAINER_W / (canvas.width || 340);

    return (
        <div
            style={{
                width: CONTAINER_W,
                height: CONTAINER_H,
                overflow: 'hidden',
                borderRadius: 4,
                boxShadow: '0 2px 12px rgba(0,0,0,0.10)',
            }}
        >
            <KonvaCanvas
                layers={layers}
                canvas={canvas}
                data={PREVIEW_DATA}
                palette={DEFAULT_PALETTE}
                isPreview={true}
                scale={scale}
                onSelectLayer={() => { }}
                onUpdateLayer={() => { }}
            />
        </div>
    );
}

export function LayoutList() {
    const [layouts, setLayouts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLayouts();
    }, []);

    const fetchLayouts = async () => {
        try {
            const res = await fetch(`${API_BASE}/layouts`);
            if (!res.ok) throw new Error('Failed to fetch layouts');
            const data = await res.json();
            setLayouts(data);
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-400">Loading layouts...</div>;

    if (layouts.length === 0) {
        return (
            <div className="border border-dashed border-slate-300 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-400">
                <Layout className="w-12 h-12 mb-4 opacity-20" />
                <h3 className="font-bold text-slate-600 mb-1">No Layouts Detected</h3>
                <p className="text-[10px] uppercase tracking-widest text-center max-w-[200px]">
                    Save a design as a layout in the Builder to see it here.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {layouts.map((l) => (
                <div
                    key={l.id}
                    className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all"
                >
                    {/* Live Preview — height adapts to layout's canvas aspect */}
                    <div className="flex items-center justify-center bg-slate-50 py-6 relative min-h-[180px]">
                        {l.preview_image_url ? (
                            <img src={l.preview_image_url} alt={l.name} className="max-h-56 object-contain" />
                        ) : (
                            <LayoutThumbnail layout={l} />
                        )}

                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                            <button className="p-2 bg-white rounded-full hover:bg-blue-50 text-slate-900 transition-colors">
                                <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-white rounded-full hover:bg-amber-50 text-slate-900 transition-colors">
                                <Edit3 className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-white rounded-full hover:bg-red-50 text-red-600 transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Info Footer */}
                    <div className="p-4 border-t border-slate-100">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="font-bold text-slate-800 truncate pr-2">{l.name}</h3>
                            <span className={`text-[8px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded border ${
                                l.orientation === 'horizontal' || l.orientation === 'family_pair'
                                    ? 'bg-blue-50 text-blue-600 border-blue-100'
                                    : 'bg-purple-50 text-purple-600 border-purple-100'
                            }`}>
                                {l.orientation}
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] text-slate-400 font-medium uppercase tracking-widest">
                            <span>v{l.version || 1}</span>
                            <span>•</span>
                            <span>{new Date(l.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
