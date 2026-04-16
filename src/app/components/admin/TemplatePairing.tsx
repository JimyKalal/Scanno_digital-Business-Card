import React, { useEffect, useState, useCallback } from 'react';
import { Layout, Palette, ArrowRight, Save, Wand2, CheckCircle2, Layers, Trash2, RefreshCw, PlusCircle } from 'lucide-react';
import { toast } from 'sonner';
import { DynamicCard } from '../business-cards/DynamicCard';

const API_BASE = 'http://localhost:3001/api';

type PanelMode = 'create' | 'saved';

interface TemplatePairingProps {
    onEdit?: (template: any) => void;
}

export function TemplatePairing({ onEdit }: TemplatePairingProps) {
    const [layouts, setLayouts] = useState<any[]>([]);
    const [palettes, setPalettes] = useState<any[]>([]);
    const [savedTemplates, setSavedTemplates] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [mode, setMode] = useState<PanelMode>('saved');

    const CATEGORIES = ['All', 'Professional', 'Corporate', 'Creative', 'Minimal', 'Dark'];
    const [activeCategory, setActiveCategory] = useState<string>('All');

    const [selectedLayout, setSelectedLayout] = useState<any>(null);
    const [selectedPalette, setSelectedPalette] = useState<any>(null);
    const [templateName, setTemplateName] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);

    const fetchAll = useCallback(async () => {
        setLoading(true);
        try {
            const [l, p, t] = await Promise.all([
                fetch(`${API_BASE}/layouts`).then(r => r.json()),
                fetch(`${API_BASE}/palettes`).then(r => r.json()),
                fetch(`${API_BASE}/templates`, { cache: 'no-store' }).then(r => r.json()),
            ]);
            setLayouts(l);
            setPalettes(p);
            setSavedTemplates(Array.isArray(t) ? t : []);
        } catch (err) {
            toast.error('Failed to load assets');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchAll(); }, [fetchAll]);

    const handleSaveTemplate = async () => {
        if (!selectedLayout || !selectedPalette || !templateName) {
            toast.error('Please complete all fields');
            return;
        }

        setIsSaving(true);
        try {
            const slug = templateName.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
            const res = await fetch(`${API_BASE}/templates`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: templateName,
                    slug,
                    layout_id: selectedLayout.id,
                    palette_id: selectedPalette.id,
                    orientation: selectedLayout.orientation,
                    categories: selectedCategories,
                    preview_image_url: selectedLayout.preview_image_url
                }),
            });

            if (!res.ok) throw new Error('Failed to create template');
            toast.success('Template published! Visible to users instantly.');

            // Reset form
            setTemplateName('');
            setSelectedLayout(null);
            setSelectedPalette(null);
            setSelectedCategories([]);

            // Refresh saved templates list and switch to saved view
            await fetchAll();
            setMode('saved');
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteTemplate = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this template? Users will no longer be able to select it.')) return;
        setIsDeleting(id);
        try {
            const res = await fetch(`${API_BASE}/templates/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error('Delete failed');
            toast.success('Template removed.');
            setSavedTemplates((prev: any[]) => prev.filter((t: any) => t.id !== id));
        } catch (err: any) {
            toast.error(err.message || 'Failed to delete template');
        } finally {
            setIsDeleting(null);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-400 flex items-center justify-center h-full gap-3"><RefreshCw className="w-4 h-4 animate-spin" /> Initializing Pairing Engine...</div>;

    return (
        <div className="flex flex-col h-full bg-slate-50">
            {/* Mode Toggle Header */}
            <div className="flex items-center gap-3 px-6 py-4 bg-white border-b border-slate-200 shrink-0">
                <button
                    onClick={() => setMode('saved')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${mode === 'saved' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                >
                    <Layers className="w-3.5 h-3.5" />
                    Saved Templates
                    <span className="bg-white/30 text-white rounded-full px-1.5 py-0.5 text-[9px] font-black leading-none">
                        {(Array.isArray(savedTemplates) ? savedTemplates.filter((t: any) => t.layout?.json) : []).length}
                    </span>
                </button>
                <button
                    onClick={() => setMode('create')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${mode === 'create' ? 'bg-slate-900 text-white shadow-lg shadow-slate-500/20' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Create New Template
                </button>
                <div className="ml-auto">
                    <button onClick={fetchAll} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all" title="Refresh">
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* ── SAVED TEMPLATES VIEW ── */}
            {mode === 'saved' && (
                <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Category Filter Bar */}
                    <div className="px-8 pt-6 pb-2 shrink-0">
                        <div className="flex flex-wrap gap-2">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-500 hover:text-slate-800 border border-slate-200'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-8 pb-8">
                        {savedTemplates.filter(t => t.layout?.json).filter(t => activeCategory === 'All' || (t.categories && t.categories.includes(activeCategory))).length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-64 text-slate-400 gap-4">
                                <Layers className="w-12 h-12 opacity-20" />
                                <div className="text-center">
                                    <p className="font-bold text-slate-600 mb-1">No templates in this category</p>
                                    <p className="text-xs">Create or edit a template to assign it to '{activeCategory}'.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl">
                                {savedTemplates.filter(t => t.layout?.json).filter(t => activeCategory === 'All' || (t.categories && t.categories.includes(activeCategory))).map(t => (
                                    <div key={t.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group hover:shadow-md transition-all">
                                        {/* Card Preview */}
                                            <div className="bg-slate-100 p-4 flex items-center justify-center h-40 overflow-hidden relative">
                                                <div className="scale-[0.45] origin-center pointer-events-none">
                                                    <DynamicCard
                                                        templateId={t.id}
                                                        template={{ layout: t.layout, palette: t.palette }}
                                                        data={{ name: 'Jane Smith', title: 'Product Designer', company: 'Studio HQ', phone: '+1 555 0100', email: 'jane@studio.hq' }}
                                                    />
                                                </div>
                                                
                                                {/* Overlay Actions */}
                                                <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                                    <button
                                                        onClick={() => onEdit?.(t)}
                                                        className="px-4 py-2 bg-white text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl"
                                                    >
                                                        Edit Design
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteTemplate(t.id)}
                                                        disabled={isDeleting === t.id}
                                                        className="p-2.5 bg-white/20 text-white hover:bg-red-500 hover:text-white rounded-xl transition-all border border-white/10"
                                                        title="Delete template"
                                                    >
                                                        {isDeleting === t.id ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                                                    </button>
                                                </div>
                                            </div>

                                        {/* Info */}
                                        <div className="p-4">
                                            <h4 className="text-sm font-bold text-slate-800 mb-1 truncate">{t.name}</h4>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                                                    {t.orientation}
                                                </span>
                                                {t.palette?.json && Object.values(t.palette.json as Record<string, string>).slice(0, 4).map((color, i) => (
                                                    <div key={`color-${i}`} className="w-4 h-4 rounded-full border border-white shadow-sm shrink-0" style={{ backgroundColor: color }} />
                                                ))}
                                            </div>
                                            {t.categories && t.categories.length > 0 && (
                                                <div className="flex gap-1 mt-2 flex-wrap">
                                                    {t.categories.slice(0, 3).map((cat: string) => (
                                                        <span key={cat} className="text-[8px] bg-blue-50 text-blue-600 border border-blue-100 px-1.5 py-0.5 rounded font-black uppercase tracking-wider">{cat}</span>
                                                    ))}
                                                    {t.categories.length > 3 && <span className="text-[8px] text-slate-400 font-bold ml-1">+{t.categories.length - 3}</span>}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ── CREATE TEMPLATE VIEW ── */}
            {mode === 'create' && (
                <div className="flex flex-1 overflow-hidden">
                    {/* Left Side: Selection */}
                    <div className="w-[400px] border-r border-slate-200 bg-white overflow-y-auto p-6 space-y-8">
                        {/* Step 1: Layout */}
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 block">Step 1: Select Layout</label>
                            <div className="grid grid-cols-2 gap-2">
                                {layouts.map(l => (
                                    <button
                                        key={l.id}
                                        onClick={() => setSelectedLayout(l)}
                                        className={`p-3 rounded-xl border text-left transition-all relative ${selectedLayout?.id === l.id
                                            ? 'border-blue-500 bg-blue-50 shadow-sm'
                                            : 'border-slate-100 hover:border-slate-300'
                                            }`}
                                    >
                                        <h4 className="text-[11px] font-bold text-slate-800 truncate mb-1">{l.name}</h4>
                                        <span className="text-[8px] font-black uppercase tracking-tighter text-slate-400">{l.orientation}</span>
                                        {selectedLayout?.id === l.id && <CheckCircle2 className="w-3 h-3 text-blue-500 absolute top-2 right-2" />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Step 2: Palette */}
                        <div>
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 block">Step 2: Select Palette</label>
                            <div className="space-y-2">
                                {palettes.map(p => {
                                    const colors = Object.values(p.palette_json || {}) as string[];
                                    return (
                                        <button
                                            key={p.id}
                                            onClick={() => setSelectedPalette(p)}
                                            className={`w-full p-3 rounded-xl border text-left transition-all relative ${selectedPalette?.id === p.id
                                                ? 'border-amber-500 bg-amber-50 shadow-sm'
                                                : 'border-slate-100 hover:border-slate-300'
                                                }`}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className="text-[11px] font-bold text-slate-800 truncate">{p.name}</h4>
                                                {selectedPalette?.id === p.id && <CheckCircle2 className="w-3 h-3 text-amber-500" />}
                                            </div>
                                            <div className="flex h-1.5 rounded-full overflow-hidden border border-slate-100">
                                                {colors.map((c, i) => (
                                                    <div key={i} className="flex-1" style={{ backgroundColor: c }} />
                                                ))}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Step 3: Metadata */}
                        <div className="pt-4 border-t border-slate-100 space-y-4">
                            <div>
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 block">Step 3: Template Title</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Modern Professional Blue"
                                    value={templateName}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTemplateName(e.target.value)}
                                    className="w-full h-10 px-4 text-sm font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                                />
                            </div>

                            <div>
                                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">Categories</label>
                                <div className="flex flex-wrap gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                                    {CATEGORIES.filter(c => c !== 'All').map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategories((prev: string[]) =>
                                                prev.includes(cat) ? prev.filter((c: string) => c !== cat) : [...prev, cat]
                                            )}
                                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all border ${selectedCategories.includes(cat)
                                                ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                                                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                                                }`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleSaveTemplate}
                                disabled={isSaving || !selectedLayout || !selectedPalette || !templateName}
                                className="w-full mt-2 h-12 bg-slate-900 hover:bg-black text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
                            >
                                <Save className="w-4 h-4" />
                                {isSaving ? 'Publishing...' : 'Publish Template'}
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Preview */}
                    <div className="flex-1 flex flex-col items-center justify-center p-12 bg-slate-50">
                        <div className="w-full max-w-2xl">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 w-full justify-between">
                                <span>Live Design Preview</span>
                                {selectedLayout && selectedPalette && (
                                    <span className="flex items-center gap-1 text-green-600">
                                        <Wand2 className="w-3 h-3" /> Architecture Ready
                                    </span>
                                )}
                            </div>

                            <div className="relative aspect-[17/10] bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex items-center justify-center">
                                {selectedLayout && selectedPalette ? (
                                    <DynamicCard
                                        templateId="preview"
                                        template={{
                                            layout: { json: selectedLayout.layout_json },
                                            palette: { json: selectedPalette.palette_json }
                                        }}
                                        data={{
                                            name: 'Review Preview',
                                            title: 'Architecture B Test',
                                            company: 'System Admin',
                                            phone: '+1 234 567 890',
                                            email: 'test@example.com'
                                        }}
                                    />
                                ) : (
                                    <div className="text-center text-slate-400 p-8">
                                        <div className="flex items-center justify-center gap-4 mb-4 opacity-20">
                                            <Layout className="w-12 h-12" />
                                            <ArrowRight className="w-6 h-6" />
                                            <Palette className="w-12 h-12" />
                                        </div>
                                        <h3 className="font-bold text-slate-600 mb-1">Waiting for Pairing Selection</h3>
                                        <p className="text-[10px] uppercase tracking-widest leading-loose">
                                            Pick a Layout and a Palette<br />to generate a preview
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
