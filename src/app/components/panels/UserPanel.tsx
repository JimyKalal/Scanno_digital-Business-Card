import React, { useRef, useState, useEffect } from 'react';
import { User, Palette, ChevronRight, Upload, Globe, Plus, Trash2, Maximize2, Download, FlipHorizontal, UserCircle, ChevronLeft, Layout, Settings, Layers, CreditCard, ArrowUpRight, Check } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { toast } from 'sonner';
import { BusinessCardData, SocialLink, CardOrientation, CardSide } from '../../types/card';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Lazy Template Preview ──────────────────────────────────────────────────
function TemplatePreview({ t, draftData }: { t: any, draftData: any }) {
    const [inView, setInView] = React.useState(false);
    const ref = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '100px' }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const scale = 0.25;

    return (
        <div ref={ref} className="w-full h-full flex items-center justify-center p-2">
            {inView ? (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full flex items-center justify-center"
                >
                    <DynamicCard
                        templateId={t.templateId}
                        template={t}
                        data={draftData}
                        scale={scale}
                    />
                </motion.div>
            ) : (
                <div className="w-full h-full bg-slate-100/50 animate-pulse rounded-xl flex flex-col items-center justify-center gap-2">
                    <div className="w-12 h-1 bg-slate-200 rounded-full" />
                    <div className="w-8 h-1 bg-slate-200 rounded-full" />
                </div>
            )}
        </div>
    );
}

import { DynamicCard } from '../business-cards/DynamicCard';
import { CardBack } from '../business-cards/CardBack';
import { ExpandedProfile } from '../business-cards/ExpandedProfile';
import { horizontalTemplates } from '../../data/templates';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { QRCodeSVG } from 'qrcode.react';

const DESIGN_CATEGORIES = ['All', 'Professional', 'Corporate', 'Creative', 'Minimal', 'Dark'];

// THEME_PAIR_MAP removed as all cards are now 340x200 landscape


interface UserPanelProps {
    cardData: BusinessCardData;
    setCardData: React.Dispatch<React.SetStateAction<BusinessCardData>>;
    selectedTemplate: string;
    setSelectedTemplate: (id: string) => void;
}

export function UserPanel({ cardData, setCardData, selectedTemplate, setSelectedTemplate }: UserPanelProps) {
    const [draftData, setDraftData] = useState<BusinessCardData>(cardData);
    const [activeTab, setActiveTab] = useState<'profile' | 'design'>('profile');
    const [cardSide, setCardSide] = useState<CardSide>('front');
    const [showExpandedProfile, setShowExpandedProfile] = useState(false);
    const [newLink, setNewLink] = useState({ type: 'linkedin', url: '' });
    const [activeCategory, setActiveCategory] = useState('All');
    const [templates, setTemplates] = useState<any[]>([]);
    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
    const [isLoadingTemplates, setIsLoadingTemplates] = useState(true);
    const [isSynthesizing, setIsSynthesizing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [synthesisProgress, setSynthesisProgress] = useState(0);
    const [refreshKey, setRefreshKey] = useState(0);

    const [selectedTemplateData, setSelectedTemplateData] = useState<any>(null);

    const scrollRef = useRef<HTMLDivElement | null>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setDraftData({ ...draftData, avatar: reader.result as string });
                toast.success('Avatar uploaded successfully!');
            };
            reader.readAsDataURL(file);
        }
    };

    // --- Fetch Templates from API ---
    React.useEffect(() => {
        const fetchTemplates = async () => {
            setIsLoadingTemplates(true);
            try {
                const res = await fetch('http://localhost:3001/api/templates', { cache: 'no-store' });
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setTemplates(data);
            } catch (err) {
                console.error('Error fetching templates:', err);
                toast.error('Using local template fallback');
                // Fallback to static if API fails
                setTemplates([...horizontalTemplates]);
            } finally {
                setIsLoadingTemplates(false);
            }
        };
        fetchTemplates();
    }, [refreshKey]);

    const handleRefreshTemplates = () => {
        setRefreshKey((prev: number) => prev + 1);
        toast.info('Refreshing templates...');
    };

    // --- Fetch Selected Template Detail (Architecture B) ---
    React.useEffect(() => {
        if (!selectedTemplate) return;

        const fetchDetail = async () => {
            // Only fetch if it's a valid UUID to prevent server crash
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(selectedTemplate)) {
                const found = templates.find((t: any) => t.id === selectedTemplate);
                if (found) setSelectedTemplateData(found);
                return;
            }

            try {
                const res = await fetch(`http://localhost:3001/api/templates/${selectedTemplate}`);
                if (!res.ok) throw new Error('Failed to fetch detail');
                const data = await res.json();
                setSelectedTemplateData(data);
            } catch (err) {
                console.error('Error fetching template detail:', err);
                // Fallback to searching in local templates list
                const found = templates.find((t: any) => t.id === selectedTemplate);
                if (found) setSelectedTemplateData(found);
            }
        };

        fetchDetail();
    }, [selectedTemplate, templates]);

    // --- Fix Template Selection: Auto-select if none ---
    React.useEffect(() => {
        if (templates.length > 0 && !templates.find((t: any) => t.id === selectedTemplate)) {
            setSelectedTemplate(templates[0].id);
        }
    }, [templates, selectedTemplate, setSelectedTemplate]);

    const handleDownload = () => {
        toast.info('Preparing production files for export...');
    };

    const handleAddLink = () => {
        if (!newLink.type || !newLink.url) {
            toast.error('Please fill in both platform and URL');
            return;
        }

        const updatedSocialLinks = [...(draftData.social_links || []), { type: newLink.type, url: newLink.url }];

        setDraftData({
            ...draftData,
            social_links: updatedSocialLinks
        });
        setNewLink({ ...newLink, url: '' });
        toast.success(`${newLink.type} link added!`);
    };

    const handleDeleteLink = (index: number) => {
        const updatedLinks = [...(draftData.social_links || [])];
        updatedLinks.splice(index, 1);
        setDraftData({
            ...draftData,
            social_links: updatedLinks,
        });
        toast.success('Link removed');
    };

    const handleUpdateLink = (index: number, value: string) => {
        const updatedLinks = [...(draftData.social_links || [])];
        if (updatedLinks[index]) {
            updatedLinks[index] = { ...updatedLinks[index], url: value };
            setDraftData({
                ...draftData,
                social_links: updatedLinks,
            });
        }
    };

    const currentTemplates = templates
        .filter((t: any) => activeCategory === 'All' || (t.categories && t.categories.some((c: string) => c.toLowerCase() === activeCategory.toLowerCase())));

    const handleCreateCard = () => {
        setIsSynthesizing(true);
        setSynthesisProgress(0);

        // High-end synthesis simulation
        const interval = setInterval(() => {
            setSynthesisProgress((prev: number) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsSynthesizing(false);
                        setShowSuccess(true);
                    }, 500);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 150);

        toast.promise(
            new Promise(resolve => setTimeout(resolve, 2000)),
            {
                loading: 'Synthesizing professional assets...',
                success: 'Design compiled successfully!',
                error: 'Synthesis failed',
            }
        );
    };

    const template = templates.find((t: any) => t.id === selectedTemplate);
    const qrValue = `BEGIN:VCARD\nVERSION:3.0\nFN:${cardData.name}\nORG:${cardData.company}\nTITLE:${cardData.title}\nTEL:${cardData.phone}\nEMAIL:${cardData.email}\nEND:VCARD`;

    return (
        <div className="flex-1 flex overflow-hidden bg-[#f8fafc]">

            {/* LEFT SIDEBAR NAVIGATION */}
            <aside className="w-64 bg-slate-950 flex flex-col shrink-0 z-50">
                <div className="p-8 pb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-white" />
                        </div>
                        <h1 className="text-white font-black tracking-tighter text-xl italic uppercase">Scanno</h1>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${activeTab === 'profile' ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'}`}
                    >
                        <User className={`w-5 h-5 transition-colors ${activeTab === 'profile' ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        <span className="text-xs font-black uppercase tracking-widest">My Identity</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('design')}
                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${activeTab === 'design' ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'}`}
                    >
                        <Palette className={`w-5 h-5 transition-colors ${activeTab === 'design' ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        <span className="text-xs font-black uppercase tracking-widest">Card Design</span>
                    </button>
                </nav>

                <div className="p-6">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
                        <p className="text-[10px] font-black uppercase text-blue-400 tracking-widest mb-2">Workspace</p>
                        <p className="text-xs text-slate-300 font-medium leading-relaxed">Personal Cloud v2.4</p>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <main className="flex-1 flex flex-col relative overflow-hidden">

                {/* 1st Navigation: Identity Content */}
                <div className={`absolute inset-0 transition-all duration-500 ease-in-out ${activeTab === 'profile' ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0 pointer-events-none'}`}>
                    <ScrollArea className="h-full">
                        <div className="max-w-4xl mx-auto py-12 px-10 flex flex-col gap-12">
                            <header className="space-y-3">
                                <h2 className="text-4xl font-black tracking-tighter text-slate-900 italic">Personal Identity</h2>
                                <p className="text-slate-500 font-medium max-w-lg leading-relaxed">Your professional markers are synthesized across all designs in real-time.</p>
                            </header>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="space-y-6 flex flex-col">
                                    <div className="p-8 bg-white border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] rounded-[2.5rem] flex-1">
                                        <div className="flex items-center gap-6 mb-8">
                                            <div className="relative group shrink-0">
                                                <div className="w-24 h-24 rounded-[2rem] bg-slate-50 border-2 border-dashed border-slate-200 overflow-hidden group-hover:border-blue-500 transition-colors flex items-center justify-center">
                                                    {draftData.avatar ? (
                                                        <img src={draftData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <User className="w-8 h-8 text-slate-300" />
                                                    )}
                                                    <label htmlFor="avatar-upload" className="absolute inset-0 cursor-pointer flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/40 backdrop-blur-sm">
                                                        <Upload className="w-6 h-6 text-blue-600" />
                                                        <input id="avatar-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                                    </label>
                                                </div>
                                            </div>
                                            <div>
                                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Display Picture</Label>
                                                <p className="text-xs text-slate-500 mt-1">High fidelity headshots serve best.</p>
                                            </div>
                                        </div>

                                        <div className="space-y-5">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Legal Name</Label>
                                                <Input value={draftData.name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraftData({ ...draftData, name: e.target.value })} className="h-14 rounded-2xl border-transparent bg-slate-50 px-5 focus:ring-blue-600/10 font-bold text-slate-800" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Professional Title</Label>
                                                <Input value={draftData.title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraftData({ ...draftData, title: e.target.value })} className="h-14 rounded-2xl border-transparent bg-slate-50 px-5 font-bold text-slate-800" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 flex flex-col">
                                    <div className="p-8 bg-white border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] rounded-[2.5rem] flex-1">
                                        <div className="flex items-center gap-6 mb-8">
                                            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 shrink-0">
                                                {draftData.logo ? (
                                                    <img src={draftData.logo} alt="Logo" className="max-w-full max-h-full object-contain" />
                                                ) : (
                                                    <Globe className="w-6 h-6 text-slate-300" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Brand Identifier</Label>
                                                <Input
                                                    placeholder="google.com"
                                                    value={draftData.logo && draftData.logo.includes('clearbit.com') ? draftData.logo.split('/').pop() : draftData.logo || ''}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                        const val = e.target.value;
                                                        setDraftData({ ...draftData, logo: val.includes('.') && !val.startsWith('http') ? `https://logo.clearbit.com/${val}` : val });
                                                    }}
                                                    className="h-10 border-none bg-blue-50/50 rounded-xl px-4 font-bold text-blue-600 italic placeholder:text-slate-300"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-5">
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Corporation</Label>
                                                <Input value={draftData.company} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraftData({ ...draftData, company: e.target.value })} className="h-14 rounded-2xl border-transparent bg-slate-50 px-5 font-bold text-slate-800" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Direct Email</Label>
                                                <Input value={draftData.email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraftData({ ...draftData, email: e.target.value })} className="h-14 rounded-2xl border-transparent bg-slate-50 px-5 font-bold text-slate-800" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-2">
                                    <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl space-y-8">
                                        <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                            <h3 className="text-white font-black italic tracking-tighter text-xl">Connection Ecosystem</h3>
                                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.3em]">Digital Interop v1.0</span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-white/5 p-6 rounded-3xl border border-white/5">
                                            <div className="space-y-2">
                                                <Label className="text-[9px] font-black uppercase text-slate-500 tracking-widest ml-1">Platform Type</Label>
                                                <select value={newLink.type} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setNewLink({ ...newLink, type: e.target.value })} className="w-full h-12 rounded-xl bg-slate-800 border-none text-white text-xs px-3 font-bold appearance-none">
                                                    <option value="linkedin">LinkedIn</option>
                                                    <option value="instagram">Instagram</option>
                                                    <option value="twitter">Twitter</option>
                                                    <option value="website">Website</option>
                                                    <option value="phone">Phone</option>
                                                    <option value="email">Email</option>
                                                    <option value="whatsapp">WhatsApp</option>
                                                    <option value="github">GitHub</option>
                                                    <option value="youtube">YouTube</option>
                                                </select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label className="text-[9px] font-black uppercase text-slate-500 tracking-widest ml-1">Universal Handle / URL</Label>
                                                <Input placeholder="username or https://..." value={newLink.url} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewLink({ ...newLink, url: e.target.value })} className="h-12 rounded-xl bg-slate-800 border-none text-white font-bold" />
                                            </div>
                                            <Button onClick={handleAddLink} className="h-12 rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20">
                                                <Plus className="w-6 h-6 text-white" />
                                            </Button>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {(draftData.social_links || []).map((link, i) => (
                                                <div key={i} className="p-4 bg-white/5 border border-white/5 rounded-2xl relative group hover:border-blue-500/30 transition-all">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className="text-[8px] font-black uppercase text-blue-400 tracking-widest">{link.type}</span>
                                                        <button onClick={() => handleDeleteLink(i)} className="text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                    <p className="text-[11px] font-black text-white capitalize">{link.type}</p>
                                                    <input value={link.url} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleUpdateLink(i, e.target.value)} className="w-full text-[10px] text-slate-400 bg-transparent border-none p-0 focus:ring-0 font-medium" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* NEW SAVE BUTTON */}
                            <div className="flex justify-end pt-2 mt-4 px-4 pb-8">
                                <Button
                                    onClick={() => {
                                        setCardData(draftData);
                                        toast.success("Identity updated successfully!");
                                        setActiveTab('design');
                                    }}
                                    className="h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/30 text-white font-black uppercase tracking-widest px-10 border border-blue-500 hover:scale-[1.02] transition-all"
                                >
                                    Save Identity <ArrowUpRight className="w-4 h-4 ml-3" />
                                </Button>
                            </div>

                        </div>
                    </ScrollArea>
                </div>

                {/* 2nd Navigation: Preview Content */}
                <div className={`absolute inset-0 transition-all duration-500 ease-in-out ${activeTab === 'design' ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0 pointer-events-none'} flex overflow-hidden bg-white`}>

                    {/* DESIGN TAB: Main Area */}
                    <div className="flex-1 flex flex-col p-8 md:p-12 relative bg-[#f8fafc]/50 overflow-y-auto">

                        {/* Header controls */}
                        <div className="flex items-center justify-end mb-8 z-[40]">
                            <Button onClick={handleDownload} className="h-11 rounded-xl bg-blue-600 text-white font-black uppercase text-[9px] tracking-[0.2em] px-5 shadow-lg shadow-blue-500/20"><Download className="w-3.5 h-3.5 mr-2" /> Export Bundle</Button>
                        </div>

                        {/* Centered Large Card Container */}
                        <div className="flex-1 flex flex-col items-center justify-center min-h-[400px]">
                            <div className="relative group transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.02]">
                                <div className="shadow-[0_60px_120px_-20px_rgba(0,0,0,0.12),0_40px_80px_-40px_rgba(0,0,0,0.08)] rounded-[2.5rem] relative">
                                    {cardSide === 'front' ? (
                                        <DynamicCard templateId={selectedTemplate || 'executive'} template={selectedTemplateData || template} data={draftData} onViewProfile={() => setShowExpandedProfile(true)} />
                                    ) : (
                                        <CardBack data={draftData} qrValue={qrValue} variant={selectedTemplate as any} />
                                    )}

                                    {/* Card Overlays: Controls */}
                                    <div className="absolute top-6 right-6 flex flex-col gap-3 z-[60]">
                                        <button
                                            onClick={() => setShowExpandedProfile(true)}
                                            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-white shadow-xl hover:scale-110 active:scale-95 transition-all"
                                            title="Inspect Details"
                                        >
                                            <Maximize2 className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => setCardSide(cardSide === 'front' ? 'back' : 'front')}
                                            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-white shadow-xl hover:scale-110 active:scale-95 transition-all group/flip"
                                            title="Flip Card"
                                        >
                                            <FlipHorizontal className="w-5 h-5 group-hover/flip:rotate-180 transition-transform duration-500" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 text-center">
                                <h4 className="text-3xl font-black text-slate-900 tracking-tighter italic">{template?.name}</h4>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.4em] mt-1 ml-1">Current Active Schema</p>
                            </div>
                        </div>

                        {/* Swiper Template Selector */}
                        <div className="w-full max-w-5xl mx-auto mt-12 bg-white rounded-[2rem] p-6 shadow-xl border border-slate-100 mb-8">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 px-2">
                                <div className="flex items-center gap-4">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Template Gallery</h3>
                                    <button
                                        onClick={handleRefreshTemplates}
                                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                        title="Sync API Templates"
                                    >
                                        <Settings className={`w-3.5 h-3.5 ${isLoadingTemplates ? 'animate-spin' : ''}`} />
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {DESIGN_CATEGORIES.map((cat: string) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setActiveCategory(cat)}
                                            className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-50 text-slate-400 hover:text-slate-600'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Swiper
                                key={`${activeCategory}`}
                                onSwiper={setThumbsSwiper}
                                spaceBetween={16}
                                slidesPerView={5}
                                freeMode={true}
                                watchSlidesProgress={true}
                                modules={[FreeMode, Navigation, Thumbs]}
                                className="w-full pb-4 px-2"
                                breakpoints={{
                                    320: { slidesPerView: 2 },
                                    640: { slidesPerView: 3 },
                                    1024: { slidesPerView: 5 },
                                }}
                            >
                                {currentTemplates.map((t: any) => (
                                    <SwiperSlide key={t.id} style={{ height: 'auto' }}>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedTemplate(t.id)}
                                            className={`w-full group relative transition-all duration-300 ${selectedTemplate === t.id ? 'scale-[1.02]' : 'hover:-translate-y-1'}`}
                                        >
                                            <div className={`p-1.5 rounded-2xl border-2 transition-all overflow-hidden ${selectedTemplate === t.id ? 'border-blue-600 shadow-xl shadow-blue-500/20' : 'border-transparent bg-slate-50 hover:bg-slate-100'}`}>
                                                <div
                                                    className="w-full rounded-xl flex items-center justify-center p-4 relative"
                                                    style={{ aspectRatio: '340/200', backgroundColor: (t as any).preview_color || (t as any).previewColor || '#f8fafc' }}
                                                >
                                                    {/* Real Template Preview */}
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <TemplatePreview 
                                                            t={t} 
                                                            draftData={draftData} 
                                                        />
                                                    </div>

                                                    {/* Design Details Overlay */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex flex-col justify-end p-3">
                                                        <p className="text-[10px] font-black text-white uppercase tracking-widest">{t.name}</p>
                                                        <div className="flex gap-1 mt-1">
                                                            {t.categories?.slice(0, 2).map((cat: string) => (
                                                                <span key={cat} className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter shadow-sm">{cat}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    {selectedTemplate === t.id && (
                                                        <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-[1px] flex items-center justify-center rounded-xl">
                                                            <div className="bg-blue-600 text-white p-1.5 rounded-full shadow-lg">
                                                                <Plus className="w-4 h-4" />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-center mt-3">
                                                <span className={`text-[9px] font-black uppercase tracking-widest ${selectedTemplate === t.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>{t.name}</span>
                                            </div>
                                        </button>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>

                        {/* Create Card Button */}
                        <div className="mt-8 flex justify-center pb-12">
                            <Button
                                onClick={handleCreateCard}
                                className="h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/30 text-white font-black uppercase tracking-widest px-12 border border-blue-500 hover:scale-[1.02] transition-all"
                            >
                                Create Card <ChevronRight className="w-4 h-4 ml-3" />
                            </Button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Production Synthesis Overlay */}
            {isSynthesizing && (
                <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-8">
                    <div className="max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
                        <div className="relative w-32 h-32 mx-auto">
                            <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                            <div
                                className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"
                                style={{ animationDuration: '0.8s' }}
                            />
                            <div className="absolute inset-4 rounded-full bg-blue-600/10 flex items-center justify-center">
                                <CreditCard className="w-8 h-8 text-blue-500 animate-pulse" />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-3xl font-black text-white italic tracking-tighter">Synthesizing Assets</h3>
                            <p className="text-slate-400 text-sm font-medium">Generating high-fidelity production files for <span className="text-white">{template?.name}</span>...</p>
                        </div>

                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-600 transition-all duration-300"
                                style={{ width: `${synthesisProgress}%` }}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">Processing Layers</span>
                            <div className="flex gap-1 justify-center">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className={`w-1 h-1 rounded-full ${synthesisProgress > (i * 20) ? 'bg-blue-500' : 'bg-white/10'} transition-colors duration-500`} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Screen */}
            {showSuccess && (
                <div className="fixed inset-0 z-[110] bg-white flex flex-col overflow-y-auto">
                    <div className="max-w-5xl mx-auto w-full py-16 px-8 flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center shadow-xl shadow-green-500/20 mb-8 animate-in zoom-in duration-700 slide-in-from-bottom-8">
                            <Check className="w-10 h-10 text-white" />
                        </div>

                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-black text-slate-900 tracking-tighter italic animate-in fade-in duration-1000 delay-300 fill-mode-both">Creation Finalized</h2>
                            <p className="text-slate-500 font-medium max-w-lg mx-auto leading-relaxed animate-in fade-in duration-1000 delay-500 fill-mode-both">
                                Your professional markers been synthesized into high-precision vectors. Your design is now ready for production.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16 w-full animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700 fill-mode-both">
                            {/* Final Preview Card */}
                            <div className="flex justify-center p-12 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-inner">
                                <div className="scale-75 md:scale-90 lg:scale-100 origin-center">
                                    <DynamicCard templateId={selectedTemplate} template={selectedTemplateData || template} data={cardData} />
                                </div>
                            </div>

                            {/* Options */}
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-4">Production Assets</h4>

                                <button onClick={handleDownload} className="w-full flex items-center justify-between p-6 bg-slate-900 text-white rounded-[2rem] hover:bg-slate-800 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                                            <Download className="w-5 h-5" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-xs font-black uppercase tracking-widest">Download For Now</p>
                                            <p className="text-[10px] text-slate-400 font-medium">Save a copy to your device</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-600 group-hover:translate-x-1 transition-transform" />
                                </button>

                                <div className="w-full flex flex-col items-center justify-center p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm">
                                    <p className="text-xs font-black uppercase tracking-widest text-slate-900 mb-4">Share via QR Code</p>
                                    <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <QRCodeSVG value={qrValue} size={150} level="H" includeMargin={false} />
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-medium mt-4 text-center">Scan to instantly save contact details to your device</p>
                                </div>

                                <button
                                    onClick={() => setShowSuccess(false)}
                                    className="w-full flex items-center justify-center py-4 bg-transparent text-slate-400 hover:text-slate-600 transition-all font-bold text-xs uppercase tracking-widest"
                                >
                                    Close & Return to Design
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={() => setShowSuccess(false)}
                            className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-slate-900 transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" /> Return to Designer
                        </button>
                    </div>
                </div>
            )}

            {showExpandedProfile && (
                <ExpandedProfile data={cardData as any} onClose={() => setShowExpandedProfile(false)} />
            )}
        </div>
    );
}
