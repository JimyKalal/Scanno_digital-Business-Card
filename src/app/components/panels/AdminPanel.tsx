import React, { useState } from 'react';
import { TemplateBuilder } from '../builder/TemplateBuilder';
import { ChevronLeft, Layout, Palette, Box, Layers, Settings } from 'lucide-react';
import { LayoutList } from '../admin/LayoutList';
import { PaletteList } from '../admin/PaletteList';
import { TemplatePairing } from '../admin/TemplatePairing';

interface AdminPanelProps {
    onBack: () => void;
}

type AdminTab = 'builder' | 'layouts' | 'palettes' | 'templates';

export function AdminPanel({ onBack }: AdminPanelProps) {
    const [activeTab, setActiveTab] = useState<AdminTab>('builder');
    const [loadedTemplate, setLoadedTemplate] = useState<any>(null);

    const handleEditTemplate = (template: any) => {
        setLoadedTemplate(template);
        setActiveTab('builder');
    };

    return (
        <div className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50">
            {/* --- Global Admin Header --- */}
            <div className="h-10 bg-slate-900 flex items-center px-4 justify-between shrink-0">
                <div className="flex items-center gap-6">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                        System Admin // Control Plane
                    </span>

                    <nav className="flex items-center gap-1">
                        <AdminTabButton
                            active={activeTab === 'builder'}
                            onClick={() => setActiveTab('builder')}
                            icon={<Box className="w-3 h-3" />}
                            label="Builder"
                        />
                        <AdminTabButton
                            active={activeTab === 'layouts'}
                            onClick={() => setActiveTab('layouts')}
                            icon={<Layout className="w-3 h-3" />}
                            label="Layouts"
                        />
                        <AdminTabButton
                            active={activeTab === 'palettes'}
                            onClick={() => setActiveTab('palettes')}
                            icon={<Palette className="w-3 h-3" />}
                            label="Palettes"
                        />
                        <AdminTabButton
                            active={activeTab === 'templates'}
                            onClick={() => setActiveTab('templates')}
                            icon={<Layers className="w-3 h-3" />}
                            label="Templates"
                        />
                    </nav>
                </div>

                <button
                    onClick={onBack}
                    className="text-[10px] font-bold text-white hover:text-blue-400 transition-colors uppercase tracking-widest flex items-center gap-2"
                >
                    <ChevronLeft className="w-3 h-3" /> Exit Admin Mode
                </button>
            </div>

            {/* --- Tab Content --- */}
            <div className="flex-1 bg-white overflow-hidden relative">
                {activeTab === 'builder' && (
                    <TemplateBuilder 
                        initialTemplate={loadedTemplate} 
                        onClearInitial={() => setLoadedTemplate(null)} 
                    />
                )}

                {activeTab === 'layouts' && (
                    <div className="p-8 h-full overflow-y-auto">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                                <Layout className="w-5 h-5 text-blue-600" /> Layout Presets
                            </h2>
                            <p className="text-sm text-slate-500 mb-8 italic">
                                Structural blueprints extracted from the builder. Tokenized and reusable.
                            </p>
                            <LayoutList />
                        </div>
                    </div>
                )}

                {activeTab === 'palettes' && (
                    <div className="p-8 h-full overflow-y-auto">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
                                <Palette className="w-5 h-5 text-amber-600" /> Color Palettes
                            </h2>
                            <p className="text-sm text-slate-500 mb-8 italic">
                                Define color token sets (PRIMARY, SECONDARY, ACCENT) for theme resolution.
                            </p>
                            <PaletteList />
                        </div>
                    </div>
                )}

                {activeTab === 'templates' && (
                    <div className="h-full overflow-hidden">
                        <TemplatePairing onEdit={handleEditTemplate} />
                    </div>
                )}
            </div>
        </div>
    );
}

function AdminTabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
    return (
        <button
            onClick={onClick}
            className={`
                flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest transition-all
                ${active
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'text-slate-500 hover:text-slate-300'
                }
            `}
        >
            {icon}
            {label}
        </button>
    );
}
