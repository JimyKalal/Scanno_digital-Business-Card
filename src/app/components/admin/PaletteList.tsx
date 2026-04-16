import React, { useEffect, useState } from 'react';
import { Palette, Trash2, Edit3, Plus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

const STANDARD_TOKENS = ['BG', 'PRIMARY', 'SECONDARY', 'TEXT_PRIMARY', 'TEXT_SECONDARY', 'BORDER', 'ACCENT', 'ICON'];

const API_BASE = 'http://localhost:3001/api';

export function PaletteList() {
    const [palettes, setPalettes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPalettes();
    }, []);

    const fetchPalettes = async () => {
        try {
            const res = await fetch(`${API_BASE}/palettes`);
            if (!res.ok) throw new Error('Failed to fetch palettes');
            const data = await res.json();
            setPalettes(data);
        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-400">Loading palettes...</div>;

    if (palettes.length === 0) {
        return (
            <div className="border border-dashed border-slate-300 rounded-2xl p-12 flex flex-col items-center justify-center text-slate-400">
                <Palette className="w-12 h-12 mb-4 opacity-20" />
                <h3 className="font-bold text-slate-600 mb-1">No Palettes Found</h3>
                <p className="text-[10px] uppercase tracking-widest text-center max-w-[200px]">
                    Create a custom color set to begin.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {palettes.map((p) => {
                return (
                    <div key={p.id} className="group bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-lg hover:border-blue-200 transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-slate-800 text-xs truncate pr-2">{p.name}</h3>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-900">
                                    <Edit3 className="w-3 h-3" />
                                </button>
                                <button className="p-1.5 hover:bg-red-50 rounded text-slate-400 hover:text-red-600">
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* Token Strip */}
                        <div className="flex h-8 rounded-lg overflow-hidden mb-3 border border-slate-100 bg-slate-50">
                            {STANDARD_TOKENS.map((token, i) => {
                                const color = (p.palette_json || {})[token];
                                return (
                                    <div
                                        key={token}
                                        className={`flex-1 transition-transform hover:scale-110 ${!color ? 'bg-[repeating-linear-gradient(45deg,#f1f5f9,#f1f5f9_4px,#e2e8f0_4px,#e2e8f0_8px)]' : ''}`}
                                        style={color ? { backgroundColor: color } : undefined}
                                        title={`${token}: ${color || 'MISSING'}`}
                                    />
                                );
                            })}
                        </div>

                        {/* Token Labels */}
                        <div className="flex mb-3">
                            {STANDARD_TOKENS.map(token => (
                                <div key={token} className="flex-1 text-center">
                                    <span className="text-[6px] font-black uppercase tracking-tight text-slate-300">{token.substring(0, 3)}</span>
                                </div>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-tighter text-slate-400">
                            {(() => {
                                const keys = Object.keys(p.palette_json || {});
                                const missing = STANDARD_TOKENS.filter(t => !keys.includes(t));
                                const isComplete = missing.length === 0;
                                return (
                                    <>
                                        <span className={`flex items-center gap-1 ${isComplete ? 'text-green-600' : 'text-amber-500'}`}>
                                            {isComplete
                                                ? <><CheckCircle2 className="w-3 h-3" /> 8/8 Tokens</>
                                                : <><AlertTriangle className="w-3 h-3" /> {8 - missing.length}/8 Tokens</>
                                            }
                                        </span>
                                        <span>{p.mood_tag || 'Standard'}</span>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                );
            })}

            {/* Add Palette Button */}
            <button className="border border-dashed border-slate-200 rounded-2xl p-4 flex flex-col items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-500 hover:bg-blue-50/30 transition-all">
                <Plus className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Add Palette</span>
            </button>
        </div>
    );
}
