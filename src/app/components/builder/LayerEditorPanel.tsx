import React, { useState } from 'react';
import {
    Trash2, Copy, Monitor, Smartphone, Eye, EyeOff,
    MousePointer2, Palette, Box, Maximize, Zap,
    MoveUp, MoveDown, ArrowUpToLine, ArrowDownToLine,
    Image as ImageIcon, Upload, RotateCcw
} from 'lucide-react';
import type {
    Layer,
    TextLayer,
    ImageLayer,
    ShapeLayer,
    LinkGroupLayer,
    ContactRowLayer,
    DividerLayer,
    BackgroundLayer,
    IconLayer,
    TextFieldType,
    CanvasConfig
} from './types/template';

const GOOGLE_FONTS = ['Inter', 'Poppins', 'Montserrat', 'Playfair Display', 'Bebas Neue'];
const FONT_WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const TEXT_FIELDS: TextFieldType[] = ['name', 'title', 'company', 'email', 'phone', 'website', 'address', 'social_links', 'custom'];

const PRESET_COLORS = [
    '#F8BBD0', '#E1BEE7', '#C5CAE9',
    '#B2DFDB', '#FFE082', '#FFE0B2',
    '#D4BABA', '#CFD8DC', '#F0F4C3'
];

// ─── Helpers ───────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
    return (
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 mt-8 first:mt-0">
            {children}
        </p>
    );
}

// ─── Canvas Settings Panel ──────────────────────────────────────────────────
function CanvasSettingsPanel({
    canvas,
    onUpdate
}: {
    canvas: CanvasConfig;
    onUpdate: (patch: Partial<CanvasConfig>) => void;
}) {
    return (
        <div className="flex flex-col h-full bg-white">
            <div className="px-5 py-6 border-b border-slate-100 bg-slate-50/50">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">Canvas settings</p>
                <h3 className="text-sm font-bold text-slate-800 tracking-tight">Project Attributes</h3>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-10">
                <section>
                    <SectionLabel>Background Base</SectionLabel>
                    <div className="space-y-6">
                        <ColorPicker
                            label="Canvas Color"
                            value={canvas.background || '#FFFFFF'}
                            onChange={c => onUpdate({ background: c })}
                        />

                        <div className="pt-6 border-t border-slate-100">
                            <SectionLabel>Background Image</SectionLabel>

                            <div className="flex gap-2 mb-4">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                onUpdate({ backgroundImage: reader.result as string });
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                    className="hidden"
                                    id="bg-upload"
                                />
                                <label htmlFor="bg-upload" className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-bold rounded-xl cursor-pointer transition-colors border border-slate-200 shadow-sm">
                                    <Upload className="w-3.5 h-3.5" />
                                    Upload local image
                                </label>
                            </div>

                            <Row label="Or paste Image URL">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="https://..."
                                        value={canvas.backgroundImage || ''}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate({ backgroundImage: e.target.value })}
                                        className="flex-1 text-[11px] font-bold bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    />
                                    {canvas.backgroundImage && (
                                        <button
                                            onClick={() => onUpdate({ backgroundImage: undefined })}
                                            className="px-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    )}
                                </div>
                            </Row>
                        </div>
                    </div>
                </section>

                <section className="pt-4">
                    <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <MousePointer2 className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-[11px] font-bold text-blue-900 mb-0.5">Selection Tip</p>
                                <p className="text-[10px] text-blue-700 leading-relaxed font-medium">Click on any element on the canvas to edit its individual style or position.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

function Row({ label, children, side }: { label: string; children: React.ReactNode; side?: React.ReactNode }) {
    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-2 px-0.5">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">{label}</label>
                {side}
            </div>
            {children}
        </div>
    );
}

function SliderInput({
    value,
    min,
    max,
    step = 1,
    onChange,
    suffix = ''
}: {
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (v: number) => void;
    suffix?: string;
}) {
    return (
        <div className="flex items-center gap-4">
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value))}
                className="flex-1 h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-blue-600 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-blue-600 [&::-webkit-slider-thumb]:shadow-md"
            />
            <span className="text-[11px] font-bold text-slate-800 tabular-nums min-w-[32px]">{value}{suffix}</span>
        </div>
    );
}

function NumericInput({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
    return (
        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">{label}</p>
            <input
                type="number"
                value={value}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(Number(e.target.value))}
                className="w-full bg-transparent border-none p-0 text-[11px] font-bold text-slate-800 focus:ring-0"
            />
        </div>
    );
}

// ─── Color Picker Component ──────────────────────────────────────────────────
function ColorPicker({ value, onChange, label = "Fill Color" }: { value: string; onChange: (v: string) => void; label?: string }) {
    const hexVal = value || '#000000';

    return (
        <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">{label}</p>
            <div className="grid grid-cols-3 gap-2">
                {PRESET_COLORS.map(color => (
                    <button
                        key={color}
                        onClick={() => onChange(color)}
                        className={`h-10 rounded-lg transition-transform active:scale-90 border-2 ${hexVal.toLowerCase() === color.toLowerCase() ? 'border-blue-500 shadow-md scale-105' : 'border-transparent'}`}
                        style={{ backgroundColor: color }}
                    />
                ))}
            </div>

            <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 cursor-pointer relative group">
                    <input
                        type="color"
                        value={hexVal.startsWith('#') ? hexVal : '#000000'}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
                        className="w-16 h-8 rounded-lg border-2 border-white shadow-sm cursor-pointer p-0 bg-transparent"
                    />
                    <div className="flex-1">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">+ Custom</p>
                        <input
                            type="text"
                            value={hexVal.toUpperCase()}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
                            className="bg-transparent border-none p-0 text-[11px] font-bold text-slate-800 focus:ring-0 w-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── LayerEditorPanel ──────────────────────────────────────────────────────
interface LayerEditorPanelProps {
    layer: Layer | null;
    canvas: CanvasConfig;
    onUpdateCanvas: (patch: Partial<CanvasConfig>) => void;
    onUpdate: (id: string, patch: Partial<Layer>) => void;
    onRemove: (id: string) => void;
    onDuplicate: (id: string) => void;
    onMove: (id: string, direction: 'front' | 'back' | 'forward' | 'backward') => void;
}

export function LayerEditorPanel({
    layer,
    canvas,
    onUpdateCanvas,
    onUpdate,
    onRemove,
    onDuplicate,
    onMove,
}: LayerEditorPanelProps) {
    const [activeTab, setActiveTab] = useState<'style' | 'position'>('style');

    if (!layer) {
        return (
            <div className="w-[420px] shrink-0 border-l border-slate-200 bg-white h-full">
                <CanvasSettingsPanel canvas={canvas} onUpdate={onUpdateCanvas} />
            </div>
        );
    }

    const x = layer.x || 0;
    const y = layer.y || 0;
    const width = (layer as any).width ?? (layer as any).w ?? 0;
    const height = (layer as any).height ?? (layer as any).h ?? 0;

    // Helper to get property from style or root
    const getProp = (key: string, fallback: any = undefined) => {
        return (layer as any).style?.[key] ?? (layer as any)[key] ?? fallback;
    };

    // Helper to update property (prefers style object for style props)
    const setProp = (key: string, value: any) => {
        const styleProps = ['fill', 'backgroundColor', 'color', 'fontSize', 'fontFamily', 'fontWeight', 'stroke', 'strokeWidth', 'borderRadius', 'iconSize', 'iconColor', 'gap', 'layout', 'thickness'];
        if (styleProps.includes(key)) {
            onUpdate(layer.id, {
                style: {
                    ...((layer as any).style || {}),
                    [key]: value
                }
            });
        } else {
            onUpdate(layer.id, { [key]: value });
        }
    };

    return (
        <div className="w-[420px] shrink-0 flex flex-col bg-white border-l border-slate-200 h-full overflow-hidden">
            <div className="px-5 py-6 border-b border-slate-100">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{layer.type} Element</p>
                    <div className="flex gap-2">
                        <button onClick={() => onDuplicate(layer.id)} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md" title="Duplicate">
                            <Copy className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <h3 className="text-sm font-bold text-slate-800">{layer.name}</h3>
            </div>

            <div className="flex p-3 border-b border-slate-100 gap-2">
                <button
                    onClick={() => setActiveTab('style')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'style'
                        ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100'
                        : 'text-slate-400 hover:text-slate-600'
                        }`}
                >
                    <Zap className="w-3.5 h-3.5" />
                    Style
                </button>
                <button
                    onClick={() => setActiveTab('position')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'position'
                        ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100'
                        : 'text-slate-400 hover:text-slate-600'
                        }`}
                >
                    <Maximize className="w-3.5 h-3.5" />
                    Position
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 pb-24 scrollbar-thin scrollbar-thumb-slate-200">
                {activeTab === 'style' ? (
                    <div className="space-y-8">
                        {(layer.type === 'shape' || layer.type === 'image') && (
                            (layer as any).shape === 'gradient' ? (
                                // Gradient-specific editor: from/to color stops + angle
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Gradient Fill</p>
                                    {(() => {
                                        const currentFill: string = (layer as any).style?.fill || 'linear-gradient(135deg, #a8c0ff 0%, #3f2b96 100%)';
                                        const angleMatch = currentFill.match(/linear-gradient\((\d+)deg/);
                                        const colorMatches = currentFill.match(/(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\))/g);
                                        const angle = angleMatch ? Number(angleMatch[1]) : 135;
                                        const fromColor = colorMatches?.[0] || '#a8c0ff';
                                        const toColor = colorMatches?.[1] || '#3f2b96';

                                        const applyGradient = (newFrom: string, newTo: string, newAngle: number) => {
                                            const grad = `linear-gradient(${newAngle}deg, ${newFrom} 0%, ${newTo} 100%)`;
                                            onUpdate(layer.id, { style: { ...(layer as any).style, fill: grad, backgroundColor: grad } } as any);
                                        };

                                        return (
                                            <>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">From Color</p>
                                                        <input type="color" value={fromColor} onChange={(e: React.ChangeEvent<HTMLInputElement>) => applyGradient(e.target.value, toColor, angle)} className="w-full h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5 bg-transparent" />
                                                        <p className="text-[10px] font-mono text-slate-600 mt-1">{fromColor}</p>
                                                    </div>
                                                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">To Color</p>
                                                        <input type="color" value={toColor} onChange={(e: React.ChangeEvent<HTMLInputElement>) => applyGradient(fromColor, e.target.value, angle)} className="w-full h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5 bg-transparent" />
                                                        <p className="text-[10px] font-mono text-slate-600 mt-1">{toColor}</p>
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Angle: {angle}°</p>
                                                    <input type="range" min={0} max={360} value={angle} onChange={(e: React.ChangeEvent<HTMLInputElement>) => applyGradient(fromColor, toColor, Number(e.target.value))} className="w-full h-1.5 accent-blue-600 cursor-pointer" />
                                                    <div className="mt-2 h-6 rounded-lg" style={{ background: `linear-gradient(${angle}deg, ${fromColor}, ${toColor})` }} />
                                                </div>
                                            </>
                                        );
                                    })()}
                                </div>
                            ) : (
                                <ColorPicker
                                    label="Fill / Background"
                                    value={getProp('fill') || getProp('backgroundColor') || '#000000'}
                                    onChange={c => {
                                        setProp('fill', c);
                                        setProp('backgroundColor', c);
                                    }}
                                />
                            )
                        )}

                        {layer.type === 'text' && (
                            <>
                                <Row label="Text Color">
                                    <ColorPicker label="" value={getProp('color', '#000000')} onChange={c => setProp('color', c)} />
                                </Row>
                                <Row label="Font Family">
                                    <select
                                        value={getProp('fontFamily', 'Inter')}
                                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setProp('fontFamily', e.target.value)}
                                        className="w-full text-[11px] font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    >
                                        {GOOGLE_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                                    </select>
                                </Row>
                                <Row label="Font Weight">
                                    <select
                                        value={getProp('fontWeight', 400)}
                                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setProp('fontWeight', Number(e.target.value))}
                                        className="w-full text-[11px] font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    >
                                        {FONT_WEIGHTS.map(w => <option key={w} value={w}>{w}</option>)}
                                    </select>
                                </Row>

                                <Row label="Font Size">
                                    <NumericInput
                                        label="Size (px)"
                                        value={getProp('fontSize', 14)}
                                        onChange={v => setProp('fontSize', v)}
                                    />
                                </Row>
                            </>
                        )}

                        {layer.type === 'link_group' && (
                            <div className="space-y-6">
                                <Row label="Layout orientation">
                                    <div className="flex gap-2">
                                        {['horizontal', 'vertical'].map(l => (
                                            <button
                                                key={l}
                                                onClick={() => setProp('layout', l)}
                                                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${getProp('layout', 'horizontal') === l
                                                    ? 'bg-blue-600 text-white border-blue-600'
                                                    : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                                                    }`}
                                            >
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                </Row>
                                <div className="grid grid-cols-2 gap-4">
                                    <NumericInput label="Gap (px)" value={getProp('gap', 12)} onChange={v => setProp('gap', v)} />
                                    <NumericInput label="Icon Size (px)" value={getProp('iconSize', 24)} onChange={v => setProp('iconSize', v)} />
                                </div>
                                <ColorPicker label="Icon Color" value={getProp('iconColor', { type: 'token', value: 'PRIMARY' })} onChange={c => setProp('iconColor', c)} />
                            </div>
                        )}

                        {layer.type === 'contact_row' && (
                            <div className="space-y-6">
                                <Row label="Mapped Field">
                                    <select
                                        value={(layer as ContactRowLayer).field}
                                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdate(layer.id, { field: e.target.value as any, name: `Contact (${e.target.value})` })}
                                        className="w-full text-[11px] font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                                    >
                                        {TEXT_FIELDS.map(f => <option key={f} value={f}>{f.replace('_', ' ')}</option>)}
                                    </select>
                                </Row>
                                <div className="grid grid-cols-2 gap-4">
                                    <NumericInput label="Font Size (px)" value={getProp('fontSize', 14)} onChange={v => setProp('fontSize', v)} />
                                    <NumericInput label="Icon Size (px)" value={getProp('iconSize', 16)} onChange={v => setProp('iconSize', v)} />
                                </div>

                                <Row label="Layout">
                                    <div className="flex gap-2">
                                        {['horizontal', 'vertical'].map(l => (
                                            <button
                                                key={l}
                                                onClick={() => setProp('layout', l)}
                                                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${getProp('layout', 'vertical') === l
                                                    ? 'bg-blue-600 text-white border-blue-600'
                                                    : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                                                    }`}
                                            >
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                </Row>

                                <Row label="Show Divider">
                                    <button
                                        onClick={() => setProp('showDivider', !getProp('showDivider', false))}
                                        className={`w-full py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${getProp('showDivider', false)
                                            ? 'bg-blue-600 text-white border-blue-600'
                                            : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                                            }`}
                                    >
                                        {getProp('showDivider', false) ? 'Enabled' : 'Disabled'}
                                    </button>
                                </Row>

                                <ColorPicker label="Text Color" value={getProp('color', '#000000')} onChange={c => setProp('color', c)} />
                                <ColorPicker label="Icon Color" value={getProp('iconColor', '#000000')} onChange={c => setProp('iconColor', c)} />
                            </div>
                        )}

                        {layer.type === 'divider' && (
                            <div className="space-y-6">
                                <NumericInput label="Thickness (px)" value={getProp('thickness', 1)} onChange={v => {
                                    setProp('thickness', v);
                                    onUpdate(layer.id, { height: v } as any);
                                }} />
                                <ColorPicker label="Color" value={getProp('color', '#000000')} onChange={c => setProp('color', c)} />
                            </div>
                        )}

                        {layer.type === 'icon' && (
                            <div className="space-y-6">
                                <Row label="Icon Name (Lucide)">
                                    <input
                                        type="text"
                                        value={(layer as IconLayer).icon}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onUpdate(layer.id, { icon: e.target.value, name: `Icon (${e.target.value})` })}
                                        className="w-full text-[11px] font-bold bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700"
                                        placeholder="Globe, Phone, Mail..."
                                    />
                                </Row>
                                <NumericInput label="Size (px)" value={getProp('size', 24)} onChange={v => setProp('size', v)} />
                                <ColorPicker label="Color" value={getProp('color', '#000000')} onChange={c => setProp('color', c)} />
                            </div>
                        )}

                        {layer.type === 'background' && (
                            <div className="space-y-6">
                                <ColorPicker label="Fill Color" value={getProp('fill', '#000000')} onChange={c => setProp('fill', c)} />
                            </div>
                        )}

                        {(layer.type === 'shape' || layer.type === 'image') && (
                            <div className="space-y-6 pt-4 border-t border-slate-100">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Border</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <NumericInput label="Width (px)" value={getProp('strokeWidth', 0)} onChange={v => setProp('strokeWidth', v)} />
                                    <NumericInput label="Radius (px)" value={getProp('borderRadius', 0)} onChange={v => {
                                        setProp('borderRadius', v);
                                        if (layer.type === 'image') onUpdate(layer.id, { borderRadius: v } as any);
                                    }} />
                                </div>
                                <Row label="Border Color">
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="color"
                                            value={typeof getProp('stroke') === 'string' ? getProp('stroke') : '#000000'}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setProp('stroke', e.target.value)}
                                            className="w-12 h-8 rounded-lg border-2 border-slate-200 p-0.5 bg-transparent"
                                        />
                                        <div className="flex-1 h-8 rounded-lg bg-slate-950 flex items-center px-3">
                                            <span className="text-[10px] font-mono text-white opacity-50 uppercase">{typeof getProp('stroke') === 'string' ? getProp('stroke') : 'Theme'}</span>
                                        </div>
                                    </div>
                                </Row>
                            </div>
                        )}

                        <div className="pt-4 border-t border-slate-100">
                            <Row label="Opacity" side={<span className="text-[11px] font-bold text-slate-800">{Math.round((layer.opacity ?? 1) * 100)}%</span>}>
                                <SliderInput
                                    value={layer.opacity ?? 1}
                                    min={0}
                                    max={1}
                                    step={0.01}
                                    onChange={v => onUpdate(layer.id, { opacity: v })}
                                />
                            </Row>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-8">
                        <div className="grid grid-cols-2 gap-4">
                            <NumericInput label="Position X (px)" value={x} onChange={v => onUpdate(layer.id, { x: v })} />
                            <NumericInput label="Position Y (px)" value={y} onChange={v => onUpdate(layer.id, { y: v })} />
                        </div>

                        {layer.type !== 'background' && (
                            <div className="grid grid-cols-2 gap-4">
                                <NumericInput label="Width (px)" value={width || 0} onChange={v => onUpdate(layer.id, { width: v } as any)} />
                                <NumericInput label="Height (px)" value={height || 0} onChange={v => onUpdate(layer.id, { height: v } as any)} />
                            </div>
                        )}

                        <Row label="Rotation (deg)">
                            <SliderInput
                                value={layer.rotation || 0}
                                min={-180}
                                max={180}
                                onChange={v => onUpdate(layer.id, { rotation: v })}
                            />
                        </Row>

                        <div className="pt-6 border-t border-slate-100">
                            <SectionLabel>Layer Ordering</SectionLabel>
                            <div className="grid grid-cols-4 gap-2">
                                <button
                                    onClick={() => onMove(layer.id, 'front')}
                                    className="flex flex-col items-center justify-center gap-1.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors border border-slate-200"
                                    title="Bring to Front"
                                >
                                    <ArrowUpToLine className="w-4 h-4" />
                                    <span className="text-[8px] font-bold uppercase">Front</span>
                                </button>
                                <button
                                    onClick={() => onMove(layer.id, 'forward')}
                                    className="flex flex-col items-center justify-center gap-1.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors border border-slate-200"
                                    title="Move Forward"
                                >
                                    <MoveUp className="w-4 h-4" />
                                    <span className="text-[8px] font-bold uppercase">Up</span>
                                </button>
                                <button
                                    onClick={() => onMove(layer.id, 'backward')}
                                    className="flex flex-col items-center justify-center gap-1.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors border border-slate-200"
                                    title="Move Backward"
                                >
                                    <MoveDown className="w-4 h-4" />
                                    <span className="text-[8px] font-bold uppercase">Down</span>
                                </button>
                                <button
                                    onClick={() => onMove(layer.id, 'back')}
                                    className="flex flex-col items-center justify-center gap-1.5 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors border border-slate-200"
                                    title="Send to Back"
                                >
                                    <ArrowDownToLine className="w-4 h-4" />
                                    <span className="text-[8px] font-bold uppercase">Back</span>
                                </button>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                            <button
                                onClick={() => onRemove(layer.id)}
                                className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-colors"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete Element
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-5 bg-slate-50 border-t border-slate-100">
                <button
                    onClick={() => onUpdate(layer.id, { visible: !layer.visible })}
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-2xl border transition-all ${layer.visible ? 'bg-white border-slate-200 text-slate-700 shadow-sm' : 'bg-slate-100 border-transparent text-slate-400'}`}
                >
                    <span className="text-[10px] font-black uppercase tracking-widest">{layer.visible ? 'Element Visible' : 'Element Hidden'}</span>
                    {layer.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
            </div>
        </div >
    );
}
