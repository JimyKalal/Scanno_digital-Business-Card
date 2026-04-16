import { TemplateConfig } from '../types/template';

export const TEMPLATE_REGISTRY: Record<string, TemplateConfig> = {
    'minimal': {
        id: 'minimal',
        name: 'Minimal Elegant',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-[#fafaf9] rounded-2xl overflow-hidden shadow-md relative p-6 flex flex-col items-center justify-center text-center",
            header: "mb-1",
            content: "flex flex-col items-center",
            avatarWrapper: "hidden",
            name: "text-xl font-bold text-gray-900 tracking-tight",
            title: "text-[10px] text-gray-600 mb-0.5",
            company: "text-xs font-medium text-gray-800 mb-4",
            linkContainer: "space-y-1.5",
            linkItem: "flex items-center justify-center gap-1.5 text-gray-700 hover:text-gray-900 transition-colors",
            linkIcon: "w-3 h-3 text-gray-500",
            button: "absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-gray-600 hover:text-gray-900 font-medium"
        },
        config: {
            showAvatar: false,
            divider: true
        }
    },
    'dark': {
        id: 'dark',
        name: 'Dark Authority',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-gradient-to-br from-gray-950 to-gray-900 rounded-2xl overflow-hidden shadow-2xl relative p-5 flex flex-col",
            header: "flex items-start gap-3 mb-3 z-10",
            content: "mt-auto z-10",
            avatarWrapper: "w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden shrink-0 ring-2 ring-white/20",
            avatarImage: "w-full h-full object-cover",
            name: "text-xl font-bold text-white leading-tight mb-1",
            title: "text-[10px] text-cyan-400 font-medium mb-0.5",
            company: "text-xs text-gray-300",
            linkContainer: "space-y-1",
            linkItem: "flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition-colors",
            linkIcon: "w-3 h-3 text-cyan-400",
            button: "absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-cyan-400 hover:text-cyan-300 font-medium"
        },
        config: {
            showAvatar: true,
            maxLinks: 3
        }
    },
    'neo-brutalist': {
        id: 'neo-brutalist',
        name: 'Neo Brutalist',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-[#FFFF00] border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col p-6",
            header: "border-[3px] border-black bg-white p-4 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4",
            content: "flex-1 space-y-4",
            avatarWrapper: "w-16 h-16 border-[3px] border-black bg-gray-200 overflow-hidden shrink-0",
            avatarImage: "w-full h-full object-cover",
            name: "text-xl font-black uppercase leading-tight",
            title: "text-xs font-bold bg-black text-white inline-block px-1 mt-1 uppercase tracking-tighter",
            company: "text-lg font-bold",
            linkContainer: "grid grid-cols-2 gap-2 mt-2",
            linkItem: "flex items-center gap-1 border-2 border-black p-1 bg-white hover:bg-gray-50 transition-colors",
            linkIcon: "w-3 h-3",
            button: "mt-4 w-full bg-black text-white py-3 font-black uppercase flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors shadow-[4px_4px_0px_0px_rgba(0,255,255,1)]"
        },
        config: {
            showAvatar: true,
            showLogo: true
        }
    },
    'soft-professional': {
        id: 'soft-professional',
        name: 'Soft Professional',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-[#fdfcfe] p-6 rounded-[40px] shadow-xl flex flex-col items-center text-center",
            header: "mb-8",
            content: "flex-1 w-full",
            avatarWrapper: "w-32 h-32 rounded-3xl bg-indigo-50 overflow-hidden mb-6 rotate-3 hover:rotate-0 transition-transform duration-500 shadow-lg",
            avatarImage: "w-full h-full object-cover",
            name: "text-2xl font-bold text-gray-900 mb-1",
            title: "text-sm text-indigo-600 font-semibold mb-2",
            company: "text-xs text-gray-400 uppercase tracking-widest font-bold",
            linkContainer: "grid grid-cols-1 gap-3 px-4",
            linkItem: "flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100/50 hover:bg-white hover:shadow-md transition-all group",
            linkIcon: "w-4 h-4 text-indigo-500",
            button: "mt-6 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all shadow-lg"
        },
        config: {
            showAvatar: true,
            maxLinks: 5
        }
    },
    'glassmorphic': {
        id: 'glassmorphic',
        name: 'Glassmorphic',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 rounded-[32px] overflow-hidden flex flex-col relative",
            header: "bg-white/10 backdrop-blur-xl border border-white/20 rounded-[24px] p-6 flex flex-col items-center text-white relative z-10 mb-4",
            content: "flex-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[24px] p-6 flex flex-col relative z-10",
            avatarWrapper: "w-24 h-24 rounded-full border-2 border-white/40 p-1 mb-4 bg-white/20 overflow-hidden",
            avatarImage: "w-full h-full object-cover",
            name: "text-2xl font-bold mb-1",
            title: "text-white/80 text-sm mb-1",
            company: "text-white/60 text-xs font-semibold uppercase tracking-widest",
            linkContainer: "grid grid-cols-2 gap-2",
            linkItem: "flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg p-2 hover:bg-white/10 transition-colors",
            linkIcon: "w-3 h-3 opacity-80",
            button: "mt-4 w-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all border border-white/20"
        },
        config: {
            showAvatar: true,
            maxLinks: 4
        }
    },
    'bold': {
        id: 'bold',
        name: 'Bold Personal',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-white rounded-2xl overflow-hidden shadow-lg relative p-5 flex flex-col",
            header: "pt-1 pr-16 relative z-10",
            content: "mt-auto border-l-2 border-orange-500 pl-3 z-10",
            avatarWrapper: "absolute top-4 right-4 w-11 h-11 rounded-full bg-gradient-to-br from-orange-500 to-red-600 overflow-hidden shadow-md ring-2 ring-orange-200",
            avatarImage: "w-full h-full object-cover",
            name: "text-xl font-extrabold text-gray-900 leading-tight mb-0.5",
            title: "text-[9px] font-medium text-orange-600 mb-1",
            company: "text-base font-bold text-gray-800 mb-2",
            linkContainer: "space-y-1",
            linkItem: "flex items-center gap-1.5 text-gray-700 hover:text-orange-600 transition-colors",
            linkIcon: "w-3 h-3 text-orange-600",
            button: "absolute bottom-2.5 left-3 flex items-center gap-1 text-[9px] text-orange-600 hover:text-orange-700 font-medium"
        },
        config: {
            showAvatar: true
        }
    },
    'executive': {
        id: 'executive',
        name: 'Executive Corporate',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col pt-0.5",
            header: "p-5 flex items-start gap-3 mb-2 border-t-4 border-blue-600",
            content: "px-5 pb-5 flex-1 relative",
            avatarWrapper: "w-12 h-12 rounded-full bg-gray-200 overflow-hidden shrink-0",
            avatarImage: "w-full h-full object-cover",
            name: "text-lg font-bold text-gray-900 leading-tight mb-0.5",
            title: "text-[10px] text-gray-600 mb-0.5",
            company: "text-xs font-medium text-gray-800",
            linkContainer: "space-y-1",
            linkItem: "flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors",
            linkIcon: "w-3 h-3 text-blue-600",
            button: "absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-blue-600 hover:text-blue-700 font-medium"
        },
        config: {
            showAvatar: true,
            divider: true,
            maxLinks: 3
        }
    },
    'gradient': {
        id: 'gradient',
        name: 'Gradient Premium',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl overflow-hidden shadow-xl relative p-5 flex flex-col",
            header: "flex items-start gap-3 mb-2 relative z-10",
            content: "mt-auto bg-white/10 backdrop-blur-sm rounded-lg p-2.5 z-10",
            avatarWrapper: "w-12 h-12 rounded-full bg-white overflow-hidden shrink-0 shadow-lg ring-2 ring-white/50",
            avatarImage: "w-full h-full object-cover",
            name: "text-lg font-bold text-white leading-tight mb-1 drop-shadow-sm",
            title: "text-[10px] text-white/90 mb-0.5",
            company: "text-xs font-medium text-white",
            linkContainer: "gap-1",
            linkItem: "flex items-center gap-2 text-white hover:text-white/80 transition-colors",
            linkIcon: "w-3 h-3",
            button: "absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-white hover:text-white/90 font-medium"
        },
        config: {
            showAvatar: true,
            maxLinks: 2
        }
    },
    'split': {
        id: 'split',
        name: 'Split Layout',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-white rounded-2xl overflow-hidden shadow-lg flex relative",
            header: "w-[130px] bg-emerald-700 flex flex-col items-center justify-center p-4 text-white shrink-0",
            content: "flex-1 p-5 flex flex-col min-w-0 justify-center",
            avatarWrapper: "w-16 h-16 rounded-full bg-white/10 p-1 mb-3 ring-2 ring-white/20 overflow-hidden shrink-0",
            avatarImage: "w-full h-full object-cover rounded-full",
            name: "text-base font-bold text-white text-center leading-tight mb-1",
            title: "text-[9px] text-emerald-100 text-center opacity-90",
            company: "text-xs font-bold text-emerald-600 mb-4",
            linkContainer: "space-y-1",
            linkItem: "flex items-center gap-2 text-gray-700 hover:text-emerald-600 transition-colors",
            linkIcon: "w-3 h-3 text-emerald-600",
            button: "absolute bottom-3 right-4 flex items-center gap-1 text-[9px] text-emerald-600 hover:text-emerald-700 font-medium"
        },
        config: {
            showAvatar: true,
            maxLinks: 4
        }
    },
    'creator-minimal': {
        id: 'creator-minimal',
        name: 'Creator Minimal',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-white rounded-[20px] overflow-hidden shadow-xl p-8 flex flex-col items-center",
            header: "flex flex-col items-center mb-4",
            content: "w-full flex flex-col items-center flex-1",
            avatarWrapper: "w-24 h-24 rounded-full bg-gray-200 overflow-hidden mb-4 ring-4 ring-gray-100",
            avatarImage: "w-full h-full object-cover",
            name: "text-2xl font-bold text-gray-900 text-center mb-2",
            title: "text-sm text-gray-600 text-center mb-1",
            company: "text-sm font-medium text-gray-800 text-center mb-6",
            linkContainer: "grid grid-cols-2 gap-3 w-full",
            linkItem: "flex items-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors",
            linkIcon: "w-4 h-4 text-blue-600 shrink-0",
            button: "mt-auto flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
        },
        config: {
            showAvatar: true,
            divider: true,
            maxLinks: 6
        }
    },
    'dark-creator': {
        id: 'dark-creator',
        name: 'Dark Creator',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-gradient-to-br from-gray-950 to-gray-900 rounded-[20px] overflow-hidden shadow-2xl relative p-8 flex flex-col items-center",
            header: "flex flex-col items-center mb-5 relative z-10",
            content: "w-full flex flex-col items-center relative z-10 flex-1",
            avatarWrapper: "w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 overflow-hidden mb-5 ring-4 ring-white/20 shadow-2xl",
            avatarImage: "w-full h-full object-cover",
            name: "text-3xl font-bold text-white text-center mb-2",
            title: "text-sm font-medium text-cyan-400 text-center mb-1",
            company: "text-sm text-gray-300 text-center mb-6",
            linkContainer: "grid grid-cols-2 gap-3 w-full",
            linkItem: "flex items-center gap-2 p-3 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-lg border border-white/10 hover:border-cyan-400/50 transition-all",
            linkIcon: "w-4 h-4 text-cyan-400 shrink-0",
            button: "mt-auto flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300 font-medium"
        },
        config: {
            showAvatar: true,
            divider: true,
            maxLinks: 6
        }
    },
    'elegant-portfolio': {
        id: 'elegant-portfolio',
        name: 'Elegant Portfolio',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-[#fafaf9] rounded-[20px] overflow-hidden shadow-xl border border-gray-200 p-8 flex flex-col items-center",
            header: "flex flex-col items-center mb-5",
            content: "w-full flex flex-col items-center flex-1",
            avatarWrapper: "w-20 h-20 rounded-full bg-white overflow-hidden mb-5 ring-1 ring-gray-300 shadow-sm",
            avatarImage: "w-full h-full object-cover",
            name: "text-2xl font-bold text-gray-900 text-center mb-2 tracking-tight",
            title: "text-sm text-gray-500 text-center mb-1 italic",
            company: "text-sm font-medium text-gray-700 text-center mb-6",
            linkContainer: "grid grid-cols-2 gap-3 w-full",
            linkItem: "flex items-center gap-2 p-3 bg-white hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors",
            linkIcon: "w-4 h-4 text-gray-600 shrink-0",
            button: "mt-auto flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 font-medium"
        },
        config: {
            showAvatar: true,
            divider: true,
            maxLinks: 6
        }
    },
    'structured-corp': {
        id: 'structured-corp',
        name: 'Structured Corporate',
        orientation: 'vertical',
        styles: {
            container: "w-[340px] h-[200px] bg-white rounded-[20px] overflow-hidden shadow-xl border-t-4 border-blue-600 p-8 flex flex-col",
            header: "flex items-start gap-4 mb-6 pb-6 border-b border-gray-200",
            content: "flex flex-col flex-1",
            avatarWrapper: "w-20 h-20 rounded-lg bg-blue-100 overflow-hidden shrink-0 shadow-sm",
            avatarImage: "w-full h-full object-cover",
            name: "text-xl font-bold text-gray-900 mb-1.5",
            title: "text-sm text-gray-600 mb-1",
            company: "text-sm font-medium text-blue-600",
            linkContainer: "grid grid-cols-2 gap-2 w-full",
            linkItem: "flex items-center gap-2 p-2.5 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors",
            linkIcon: "w-4 h-4 text-blue-600 shrink-0",
            button: "mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 px-4 text-sm font-medium transition-colors flex items-center justify-center gap-2"
        },
        config: {
            showAvatar: true,
            maxLinks: 6
        }
    },
    'creative-arc': {
        id: 'creative-arc',
        name: 'Creative Arc',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-[#121212] rounded-2xl overflow-hidden shadow-2xl relative p-6 flex flex-col",
            header: "relative z-10",
            content: "mt-auto flex justify-between items-end z-10",
            avatarWrapper: "w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-yellow-500 rotate-12 absolute -top-2 -left-2 shadow-lg",
            avatarImage: "w-full h-full object-cover rounded-xl",
            name: "text-2xl font-black text-white italic tracking-tighter",
            title: "text-[10px] text-pink-500 font-black uppercase",
            company: "text-xs font-medium text-gray-400 mt-1",
            linkContainer: "flex gap-2",
            linkItem: "p-2 bg-white/10 rounded-lg text-white hover:bg-pink-500 transition-colors",
            linkIcon: "w-3 h-3",
            button: "text-[10px] text-yellow-500 font-bold"
        },
        config: { showAvatar: true }
    },
    'minimal-line': {
        id: 'minimal-line',
        name: 'Minimal Line',
        orientation: 'horizontal',
        styles: {
            container: "w-[340px] h-[200px] bg-white rounded-2xl border border-gray-100 p-8 flex flex-col justify-center relative shadow-sm",
            header: "mb-5 border-l-4 border-slate-900 pl-4 relative z-10",
            content: "flex flex-col gap-1.5 relative z-10",
            avatarWrapper: "hidden",
            name: "text-xl font-black text-slate-900 uppercase tracking-widest",
            title: "text-[10px] text-slate-500 font-bold tracking-[0.2em] mb-1.5",
            company: "text-[10px] font-bold text-slate-400 uppercase",
            linkContainer: "mt-6 flex flex-wrap gap-x-5 gap-y-2",
            linkItem: "text-[9px] font-bold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1.5 uppercase",
            linkIcon: "w-3 h-3 text-slate-400",
        },
        config: { showAvatar: false, maxLinks: 3 }
    }
};

export const horizontalTemplates = [
    { id: 'executive', name: 'Executive Corporate', id_type: 'dynamic', templateId: 'executive', categories: ['Corporate'], previewColor: '#ffffff', previewTheme: 'accent-top' },
    { id: 'dark', name: 'Dark Authority', id_type: 'dynamic', templateId: 'dark', categories: ['Dark'], previewColor: '#1a1a1a', previewTheme: 'dark' },
    { id: 'minimal', name: 'Minimal Elegant', id_type: 'dynamic', templateId: 'minimal', categories: ['Minimal'], previewColor: '#f8fafc', previewTheme: 'accent-top' },
    { id: 'gradient', name: 'Gradient Premium', id_type: 'dynamic', templateId: 'gradient', categories: ['Creative'], previewColor: '#6366f1', previewTheme: 'gradient' },
    { id: 'split', name: 'Split Layout', id_type: 'dynamic', templateId: 'split', categories: ['Modern'], previewColor: '#ffffff', previewTheme: 'split' },
    { id: 'bold', name: 'Bold Personal', id_type: 'dynamic', templateId: 'bold', categories: ['Bold'], previewColor: '#000000', previewTheme: 'bold' },
    { id: 'creative-arc', name: 'Creative Arc', id_type: 'dynamic', templateId: 'creative-arc', categories: ['Creative'], previewColor: '#121212', previewTheme: 'dark' },
    { id: 'minimal-line', name: 'Minimal Line', id_type: 'dynamic', templateId: 'minimal-line', categories: ['Minimal'], previewColor: '#ffffff', previewTheme: 'accent-top' },

    // NEW RICH LAYERED TEMPLATES (HORIZONTAL)
    {
        id: 'tech-dark',
        name: 'Tech Professional',
        templateId: 'tech-dark',
        layout: 'horizontal',
        categories: ['Modern'],
        canvas: { width: 340, height: 200, background: 'BG' },
        layers: [
            { id: 'accent', type: 'shape', shape: 'rect', name: 'Bar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 8 }, height: { desktop: 200 }, style: { backgroundColor: 'ACCENT', borderRadius: 0, borderWidth: 0 } },
            { id: 'logo', type: 'image', name: 'Logo', visible: true, field: 'logo_url', position: { desktop: { x: 30, y: 30 } }, width: { desktop: 40 }, height: { desktop: 40 }, borderRadius: 0 },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 80, y: 40 } }, size: { desktop: 16 }, style: { fontFamily: 'Outfit', fontWeight: 800, color: 'TEXT_PRIMARY', letterSpacing: 1, textAlign: 'left' } },
            { id: 'avatar', type: 'image', name: 'Profile Photo', visible: true, field: 'avatar_url', position: { desktop: { x: 250, y: 20 } }, width: { desktop: 70 }, height: { desktop: 70 }, borderRadius: 35 },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'full_name', position: { desktop: { x: 30, y: 100 } }, size: { desktop: 28 }, style: { fontFamily: 'Montserrat', fontWeight: 800, color: 'TEXT_PRIMARY', letterSpacing: 1, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'job_title', position: { desktop: { x: 30, y: 135 } }, size: { desktop: 12 }, style: { fontFamily: 'Inter', fontWeight: 600, color: 'PRIMARY', letterSpacing: 2, textAlign: 'left' } },
            { id: 'divider', type: 'shape', shape: 'rect', name: 'Line', visible: true, position: { desktop: { x: 30, y: 165 } }, width: { desktop: 280 }, height: { desktop: 1 }, style: { backgroundColor: 'BORDER', borderRadius: 0, borderWidth: 0 } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 30, y: 175 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 500, color: 'TEXT_SECONDARY', letterSpacing: 0, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 180, y: 175 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 500, color: 'TEXT_SECONDARY', letterSpacing: 0, textAlign: 'left' } }
        ]
    } as any,
    {
        id: 'split-minimal',
        name: 'Clean Split',
        templateId: 'split-minimal',
        layout: 'horizontal',
        categories: ['Professional'],
        canvas: { width: 340, height: 200, background: 'BG' },
        layers: [
            { id: 'left-panel', type: 'shape', shape: 'rect', name: 'Side Panel', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 120 }, height: { desktop: 200 }, style: { backgroundColor: 'PRIMARY', borderRadius: 0, borderWidth: 0 } },
            { id: 'logo', type: 'image', name: 'Logo', visible: true, field: 'logo_url', position: { desktop: { x: 35, y: 40 } }, width: { desktop: 50 }, height: { desktop: 50 }, borderRadius: 0 },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 0, y: 100 } }, size: { desktop: 14 }, style: { fontFamily: 'Inter', fontWeight: 700, color: 'BG', letterSpacing: 2, textAlign: 'center' }, width: { desktop: 120 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'full_name', position: { desktop: { x: 140, y: 40 } }, size: { desktop: 24 }, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: 'TEXT_PRIMARY', letterSpacing: 1, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'job_title', position: { desktop: { x: 140, y: 70 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 500, color: 'SECONDARY', letterSpacing: 2, textAlign: 'left' } },
            { id: 'divider', type: 'shape', shape: 'rect', name: 'Line', visible: true, position: { desktop: { x: 140, y: 100 } }, width: { desktop: 180 }, height: { desktop: 1 }, style: { backgroundColor: 'BORDER', borderRadius: 0, borderWidth: 0 } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 140, y: 125 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 500, color: 'TEXT_SECONDARY', letterSpacing: 0, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 140, y: 150 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 500, color: 'TEXT_SECONDARY', letterSpacing: 0, textAlign: 'left' } },
            { id: 'avatar', type: 'image', name: 'Profile Photo', visible: true, field: 'avatar_url', position: { desktop: { x: 140, y: 170 } }, width: { desktop: 30 }, height: { desktop: 30 }, borderRadius: 15 },
        ]
    } as any,
    {
        id: 'angled-clean',
        name: 'Angled Modern',
        templateId: 'angled-clean',
        layout: 'horizontal',
        categories: ['Creative'],
        canvas: { width: 340, height: 200, background: 'BG' },
        layers: [
            { id: 'top-accent', type: 'shape', shape: 'rect', name: 'Top Bar', visible: true, position: { desktop: { x: 170, y: 0 } }, width: { desktop: 170 }, height: { desktop: 20 }, style: { backgroundColor: 'PRIMARY', borderRadius: 0, borderWidth: 0 } },
            { id: 'bottom-accent', type: 'shape', shape: 'rect', name: 'Bottom Bar', visible: true, position: { desktop: { x: 0, y: 180 } }, width: { desktop: 170 }, height: { desktop: 20 }, style: { backgroundColor: 'PRIMARY', borderRadius: 0, borderWidth: 0 } },
            { id: 'logo', type: 'image', name: 'Logo', visible: true, field: 'logo_url', position: { desktop: { x: 40, y: 30 } }, width: { desktop: 50 }, height: { desktop: 50 }, borderRadius: 0 },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 40, y: 90 } }, size: { desktop: 16 }, style: { fontFamily: 'Outfit', fontWeight: 800, color: 'TEXT_PRIMARY', letterSpacing: 0, textAlign: 'left' } },
            { id: 'avatar', type: 'image', name: 'Photo', visible: true, field: 'avatar_url', position: { desktop: { x: 40, y: 120 } }, width: { desktop: 40 }, height: { desktop: 40 }, borderRadius: 20 },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'full_name', position: { desktop: { x: 140, y: 70 } }, size: { desktop: 24 }, style: { fontFamily: 'Inter', fontWeight: 800, color: 'TEXT_PRIMARY', letterSpacing: -1, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'job_title', position: { desktop: { x: 140, y: 100 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 600, color: 'SECONDARY', letterSpacing: 1, textAlign: 'left' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 140, y: 140 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: 'TEXT_SECONDARY', letterSpacing: 0, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 140, y: 160 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: 'TEXT_SECONDARY', letterSpacing: 0, textAlign: 'left' } }
        ]
    } as any,
    {
        id: 'elegant-centered',
        name: 'Elegant Centered',
        templateId: 'elegant-centered',
        layout: 'horizontal',
        categories: ['Elegant'],
        canvas: { width: 340, height: 200, background: 'BG' },
        layers: [
            { id: 'header', type: 'shape', shape: 'rect', name: 'Header', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 340 }, height: { desktop: 60 }, style: { backgroundColor: 'PRIMARY', borderRadius: 0, borderWidth: 0 } },
            { id: 'logo', type: 'image', name: 'Logo', visible: true, field: 'logo_url', position: { desktop: { x: 20, y: 15 } }, width: { desktop: 40 }, height: { desktop: 40 }, borderRadius: 0 },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 70, y: 25 } }, size: { desktop: 16 }, style: { fontFamily: 'Montserrat', fontWeight: 600, color: 'BG', letterSpacing: 2, textAlign: 'left' } },
            { id: 'avatar', type: 'image', name: 'Photo', visible: true, field: 'avatar_url', position: { desktop: { x: 130, y: 25 } }, width: { desktop: 80 }, height: { desktop: 80 }, borderRadius: 40 },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'full_name', position: { desktop: { x: 0, y: 115 } }, size: { desktop: 20 }, width: { desktop: 340 }, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: 'TEXT_PRIMARY', letterSpacing: 1, textAlign: 'center' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'job_title', position: { desktop: { x: 0, y: 140 } }, size: { desktop: 11 }, width: { desktop: 340 }, style: { fontFamily: 'Montserrat', fontWeight: 500, color: 'ACCENT', letterSpacing: 3, textAlign: 'center' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 0, y: 165 } }, size: { desktop: 9 }, width: { desktop: 340 }, style: { fontFamily: 'Inter', fontWeight: 400, color: 'TEXT_SECONDARY', letterSpacing: 1, textAlign: 'center' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 180 } }, size: { desktop: 9 }, width: { desktop: 340 }, style: { fontFamily: 'Inter', fontWeight: 400, color: 'TEXT_SECONDARY', letterSpacing: 1, textAlign: 'center' } }
        ]
    } as any
];

export const verticalTemplates: any[] = [];
