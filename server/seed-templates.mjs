import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });


const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'postgres',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres123',
});

const horizontalTemplates = [
    { id: 'executive', name: 'Executive Corporate', layout: 'horizontal', categories: ['Corporate'], preview_color: '#ffffff', preview_theme: 'accent-top', template_type: 'css' },
    { id: 'dark', name: 'Dark Authority', layout: 'horizontal', categories: ['Dark'], preview_color: '#1a1a1a', preview_theme: 'dark', template_type: 'css' },
    { id: 'minimal', name: 'Minimal Elegant', layout: 'horizontal', categories: ['Minimal'], preview_color: '#f8fafc', preview_theme: 'accent-top', template_type: 'css' },
    { id: 'gradient', name: 'Gradient Premium', layout: 'horizontal', categories: ['Creative'], preview_color: '#6366f1', preview_theme: 'gradient', template_type: 'css' },
    { id: 'split', name: 'Split Layout', layout: 'horizontal', categories: ['Modern'], preview_color: '#ffffff', preview_theme: 'split', template_type: 'css' },
    { id: 'bold', name: 'Bold Personal', layout: 'horizontal', categories: ['Bold'], preview_color: '#000000', preview_theme: 'bold', template_type: 'css' },
    { id: 'creative-arc', name: 'Creative Arc', layout: 'horizontal', categories: ['Creative'], preview_color: '#121212', preview_theme: 'dark', template_type: 'css' },
    { id: 'minimal-line', name: 'Minimal Line', layout: 'horizontal', categories: ['Minimal'], preview_color: '#ffffff', preview_theme: 'accent-top', template_type: 'css' },
    {
        id: 'cybercore',
        name: 'Cyber Core',
        layout: 'horizontal',
        categories: ['Modern'],
        preview_color: '#0a0a0c',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#0a0a0c', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'bg-acc', type: 'shape', shape: 'gradient', name: 'Glow', visible: true, position: { desktop: { x: -10, y: -10 } }, width: { desktop: 120 }, height: { desktop: 120 }, style: { gradient: 'radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 50%)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'line-top', type: 'shape', shape: 'rect', name: 'Tech Bar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 2 }, style: { backgroundColor: '#06b6d4', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 8, y: 20 } }, size: { desktop: 24 }, style: { fontFamily: 'Montserrat', fontWeight: 900, color: '#ffffff', letterSpacing: 2, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 8, y: 38 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 700, color: '#06b6d4', letterSpacing: 4, textAlign: 'left' } },
            { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 8, y: 55 } }, width: { desktop: 30 }, height: { desktop: 0.5 }, style: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 8, y: 65 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#94a3b8', letterSpacing: 0, textAlign: 'left' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 8, y: 75 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#94a3b8', letterSpacing: 0, textAlign: 'left' } },
            { id: 'scan-box', type: 'shape', shape: 'rect', name: 'Scanner', visible: true, position: { desktop: { x: 75, y: 20 } }, width: { desktop: 15 }, height: { desktop: 25 }, style: { backgroundColor: 'transparent', borderRadius: 4, borderWidth: 1, borderColor: '#06b6d4', opacity: 0.3 } },
        ]
    },
    {
        id: 'luxury-gold',
        name: 'Luxury Gold',
        layout: 'horizontal',
        categories: ['Elegant'],
        preview_color: '#111111',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#111111', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'gold-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 5 }, height: { desktop: 100 }, style: { backgroundColor: '#d4af37', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 15, y: 30 } }, size: { desktop: 28 }, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: '#ffffff', letterSpacing: 1, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 15, y: 50 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#d4af37', letterSpacing: 3, textAlign: 'left' } },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 15, y: 70 } }, size: { desktop: 12 }, style: { fontFamily: 'Montserrat', fontWeight: 600, color: '#888888', letterSpacing: 1, textAlign: 'left' } },
            { id: 'contact', type: 'text', name: 'Contact Info', visible: true, field: 'email', position: { desktop: { x: 15, y: 85 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#ffffff', opacity: 0.6, letterSpacing: 1, textAlign: 'left' } },
        ]
    },
    {
        id: 'neo-retro',
        name: 'Neo Retro',
        layout: 'horizontal',
        categories: ['Bold'],
        preview_color: '#fef3c7',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#fef3c7', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'red-box', type: 'shape', shape: 'rect', name: 'Block', visible: true, position: { desktop: { x: 60, y: 0 } }, width: { desktop: 40 }, height: { desktop: 100 }, style: { backgroundColor: '#ef4444', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 35 } }, size: { desktop: 32 }, style: { fontFamily: 'Bebas Neue', fontWeight: 400, color: '#000000', letterSpacing: 1, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 10, y: 55 } }, size: { desktop: 12 }, style: { fontFamily: 'Montserrat', fontWeight: 800, color: '#ef4444', letterSpacing: 0, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 10, y: 75 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 600, color: '#000000', letterSpacing: 0, textAlign: 'left' } },
            { id: 'avatar', type: 'image', name: 'User', visible: true, src: 'avatar', position: { desktop: { x: 70, y: 20 } }, width: { desktop: 20 }, height: { desktop: 35 }, borderRadius: 0, objectFit: 'cover', opacity: 1 },
        ]
    },
    {
        id: 'music-obsidian',
        name: 'Obsidian Wave',
        layout: 'horizontal',
        categories: ['Dark'],
        preview_color: '#000000',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#000000', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'wave', type: 'shape', shape: 'gradient', name: 'Wave Glow', visible: true, position: { desktop: { x: 0, y: 80 } }, width: { desktop: 100 }, height: { desktop: 20 }, style: { gradient: 'linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 0.4 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 25 } }, size: { desktop: 24 }, style: { fontFamily: 'Montserrat', fontWeight: 900, color: '#ffffff', letterSpacing: -1, textAlign: 'left' } },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 10, y: 40 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#555555', letterSpacing: 0.5, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 10, y: 60 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#ef4444', letterSpacing: 0.5, textAlign: 'left' } },
        ]
    },
    {
        id: 'fashion-editorial',
        name: 'Fashion Editorial',
        layout: 'horizontal',
        categories: ['Elegant'],
        preview_color: '#ffffff',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#ffffff', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'side-acc', type: 'shape', shape: 'rect', name: 'Fashion Bar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 1 }, height: { desktop: 100 }, style: { backgroundColor: '#000000', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 15 } }, size: { desktop: 40 }, style: { fontFamily: 'Playfair Display', fontWeight: 400, color: '#000000', letterSpacing: 4, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 10, y: 35 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#666666', letterSpacing: 8, textAlign: 'left' } },
            { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 10, y: 55 } }, width: { desktop: 80 }, height: { desktop: 0.5 }, style: { backgroundColor: '#000000', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 0.1 } },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 10, y: 65 } }, size: { desktop: 11 }, style: { fontFamily: 'Montserrat', fontWeight: 700, color: '#000000', letterSpacing: 1, textAlign: 'left' } },
            { id: 'contact', type: 'text', name: 'Contact', visible: true, field: 'email', position: { desktop: { x: 10, y: 80 } }, size: { desktop: 9 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#999999', letterSpacing: 2, textAlign: 'left' } },
        ]
    },
    {
        id: 'architect-grid',
        name: 'Architect Grid',
        layout: 'horizontal',
        categories: ['Structured'],
        preview_color: '#f8fafc',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#f8fafc', showGrid: true, gridSize: 20, snapToGrid: true },
        layers: [
            { id: 'line-h', type: 'shape', shape: 'rect', name: 'H-Line', visible: true, position: { desktop: { x: 0, y: 40 } }, width: { desktop: 100 }, height: { desktop: 0.2 }, style: { backgroundColor: '#e2e8f0', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'line-v', type: 'shape', shape: 'rect', name: 'V-Line', visible: true, position: { desktop: { x: 30, y: 0 } }, width: { desktop: 0.2 }, height: { desktop: 100 }, style: { backgroundColor: '#e2e8f0', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 35, y: 25 } }, size: { desktop: 20 }, style: { fontFamily: 'Montserrat', fontWeight: 300, color: '#0f172a', letterSpacing: 4, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 35, y: 50 } }, size: { desktop: 8 }, style: { fontFamily: 'Inter', fontWeight: 600, color: '#64748b', letterSpacing: 2, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 35, y: 65 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#94a3b8', letterSpacing: 1, textAlign: 'left' } },
        ]
    },
    {
        id: 'art-canvas',
        name: 'Art Canvas',
        layout: 'horizontal',
        categories: ['Soft'],
        preview_color: '#fdfcfb',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#fdfcfb', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'c1', type: 'shape', shape: 'circle', name: 'Shape 1', visible: true, position: { desktop: { x: 60, y: -20 } }, width: { desktop: 60 }, height: { desktop: 100 }, style: { backgroundColor: '#fee2e2', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 0.6 } },
            { id: 'c2', type: 'shape', shape: 'circle', name: 'Shape 2', visible: true, position: { desktop: { x: 30, y: 40 } }, width: { desktop: 50 }, height: { desktop: 80 }, style: { backgroundColor: '#e0f2fe', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 0.6 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 40 } }, size: { desktop: 28 }, style: { fontFamily: 'Poppins', fontWeight: 700, color: '#1e293b', letterSpacing: -0.5, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 10, y: 60 } }, size: { desktop: 10 }, style: { fontFamily: 'Poppins', fontWeight: 400, color: '#64748b', letterSpacing: -0.5, textAlign: 'left' } },
        ]
    },
    {
        id: 'vibrant-startup',
        name: 'Vibrant Startup',
        layout: 'horizontal',
        categories: ['Modern'],
        preview_color: '#6366f1',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 400, height: 240, background: '#6366f1', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'dot-bg', type: 'shape', shape: 'gradient', name: 'Dots', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 100 }, style: { gradient: 'radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 30 } }, size: { desktop: 32 }, style: { fontFamily: 'Inter', fontWeight: 900, color: '#ffffff', letterSpacing: -1, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 10, y: 55 } }, size: { desktop: 12 }, style: { fontFamily: 'Montserrat', fontWeight: 500, color: '#ffffff', opacity: 0.8, letterSpacing: 1, textAlign: 'left' } },
            { id: 'pill', type: 'shape', shape: 'rect', name: 'Accent', visible: true, position: { desktop: { x: 10, y: 75 } }, width: { desktop: 10 }, height: { desktop: 2 }, style: { backgroundColor: '#facc15', borderRadius: 99, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 10, y: 85 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#ffffff', opacity: 0.7, letterSpacing: 0, textAlign: 'left' } },
        ]
    },
];

const verticalTemplates = [
    { id: 'creator-minimal', name: 'Creator Minimal', layout: 'vertical', categories: ['Minimal'], preview_color: '#ffffff', preview_theme: 'accent-top', template_type: 'css' },
    { id: 'bold-brand', name: 'Bold Personal Brand', layout: 'vertical', categories: ['Bold'], preview_color: '#000000', preview_theme: 'bold', template_type: 'css' },
    { id: 'dark-creator', name: 'Dark Creator', layout: 'vertical', categories: ['Dark'], preview_color: '#121212', preview_theme: 'vertical-dark', template_type: 'css' },
    { id: 'soft-pro', name: 'Soft Professional', layout: 'vertical', categories: ['Professional'], preview_color: '#fdfcfe', preview_theme: 'accent-top', template_type: 'css' },
    { id: 'elegant-portfolio', name: 'Elegant Portfolio', layout: 'vertical', categories: ['Elegant'], preview_color: '#ffffff', preview_theme: 'accent-top', template_type: 'css' },
    { id: 'structured-corp', name: 'Structured Corporate', layout: 'vertical', categories: ['Corporate'], preview_color: '#ffffff', preview_theme: 'accent-top', template_type: 'css' },
    { id: 'neo-brutalist', name: 'Neo Brutalist', layout: 'vertical', categories: ['Creative'], preview_color: '#facc15', preview_theme: 'vertical-neo', template_type: 'css' },
    { id: 'glassmorphic', name: 'Glassmorphic', layout: 'vertical', categories: ['Modern'], preview_color: '#8b5cf6', preview_theme: 'vertical-glass', template_type: 'css' },
    {
        id: 'v-clean-figma',
        name: 'Clean Designer',
        layout: 'vertical',
        categories: ['Modern'],
        preview_color: '#ffffff',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#ffffff', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'top-bar', type: 'shape', shape: 'rect', name: 'Top Bar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 15 }, style: { backgroundColor: '#000000', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'avatar', type: 'image', name: 'User', visible: true, src: 'avatar', position: { desktop: { x: 25, y: 8 } }, width: { desktop: 50 }, height: { desktop: 32 }, borderRadius: 16, objectFit: 'cover', opacity: 1 },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 45 } }, size: { desktop: 28 }, style: { fontFamily: 'Poppins', fontWeight: 800, color: '#000000', letterSpacing: -1, textAlign: 'center' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 0, y: 52 } }, size: { desktop: 12 }, style: { fontFamily: 'Inter', fontWeight: 500, color: '#666666', letterSpacing: 0, textAlign: 'center' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 70 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#3b82f6', letterSpacing: 0, textAlign: 'center' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 0, y: 74 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#666666', letterSpacing: 0, textAlign: 'center' } },
            { id: 'btn', type: 'shape', shape: 'rect', name: 'Button', visible: true, position: { desktop: { x: 15, y: 85 } }, width: { desktop: 70 }, height: { desktop: 8 }, style: { backgroundColor: '#3b82f6', borderRadius: 12, borderWidth: 0, borderColor: '', opacity: 1 } },
        ]
    },
    {
        id: 'v-eco-leaf',
        name: 'Eco Nature',
        layout: 'vertical',
        categories: ['Soft'],
        preview_color: '#f0fdf4',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#f0fdf4', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'leaf-c', type: 'shape', shape: 'circle', name: 'Leaf', visible: true, position: { desktop: { x: -20, y: 70 } }, width: { desktop: 140 }, height: { desktop: 50 }, style: { backgroundColor: '#dcfce7', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 15 } }, size: { desktop: 28 }, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: '#064e3b', letterSpacing: 0, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 10, y: 22 } }, size: { desktop: 11 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#064e3b', letterSpacing: 2, textAlign: 'left' } },
            { id: 'divider', type: 'shape', shape: 'rect', name: 'Line', visible: true, position: { desktop: { x: 10, y: 30 } }, width: { desktop: 20 }, height: { desktop: 1 }, style: { backgroundColor: '#10b981', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 10, y: 38 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#10b981', letterSpacing: 0, textAlign: 'left' } },
        ]
    },
    {
        id: 'v-cyber-dark',
        name: 'Gamer Pro',
        layout: 'vertical',
        categories: ['Dark'],
        preview_color: '#0a0a0a',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#0a0a0a', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'grad', type: 'shape', shape: 'gradient', name: 'Shadow', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 100 }, style: { gradient: 'linear-gradient(135deg, rgba(88, 28, 135, 0.2) 0%, transparent 100%)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 15, y: 15 } }, size: { desktop: 36 }, style: { fontFamily: 'Montserrat', fontWeight: 900, color: '#ffffff', letterSpacing: 2, textAlign: 'left' } },
            { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 15, y: 24 } }, size: { desktop: 12 }, style: { fontFamily: 'Inter', fontWeight: 700, color: '#a855f7', letterSpacing: 4, textAlign: 'left' } },
            { id: 'line', type: 'shape', shape: 'rect', name: 'Accent', visible: true, position: { desktop: { x: 15, y: 35 } }, width: { desktop: 100 }, height: { desktop: 0.5 }, style: { backgroundColor: '#a855f7', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 15, y: 45 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#ffffff', opacity: 0.6, letterSpacing: 0, textAlign: 'left' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 15, y: 50 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#ffffff', opacity: 0.6, letterSpacing: 0, textAlign: 'left' } },
        ]
    },
    {
        id: 'v-legal-corp',
        name: 'Legal Brief',
        layout: 'vertical',
        categories: ['Corporate'],
        preview_color: '#ffffff',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#ffffff', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'frame', type: 'shape', shape: 'rect', name: 'Frame', visible: true, position: { desktop: { x: 4, y: 4 } }, width: { desktop: 92 }, height: { desktop: 92 }, style: { backgroundColor: 'transparent', borderRadius: 0, borderWidth: 2, borderColor: '#1e293b', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 35 } }, size: { desktop: 24 }, style: { fontFamily: 'Playfair Display', fontWeight: 900, color: '#0f172a', letterSpacing: 1, textAlign: 'center' } },
            { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 0, y: 45 } }, size: { desktop: 12 }, style: { fontFamily: 'Montserrat', fontWeight: 600, color: '#475569', letterSpacing: 3, textAlign: 'center' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 60 } }, size: { desktop: 9 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#0f172a', letterSpacing: 1, textAlign: 'center' } },
        ]
    },
    {
        id: 'v-medical-trust',
        name: 'Medical Trust',
        layout: 'vertical',
        categories: ['Professional'],
        preview_color: '#f8fafc',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#f8fafc', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'header', type: 'shape', shape: 'rect', name: 'Header', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 20 }, style: { backgroundColor: '#3b82f6', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'avatar', type: 'image', name: 'Doc', visible: true, src: 'avatar', position: { desktop: { x: 30, y: 10 } }, width: { desktop: 40 }, height: { desktop: 25 }, borderRadius: 24, objectFit: 'cover', opacity: 1 },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 50 } }, size: { desktop: 20 }, style: { fontFamily: 'Inter', fontWeight: 700, color: '#1e3a8a', letterSpacing: 0, textAlign: 'center' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 58 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#3b82f6', letterSpacing: 0, textAlign: 'center' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 0, y: 63 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: '#64748b', letterSpacing: 0, textAlign: 'center' } },
        ]
    },
    {
        id: 'v-travel-nomad',
        name: 'Travel Nomad',
        layout: 'vertical',
        categories: ['Creative'],
        preview_color: '#f5f5f4',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#f5f5f4', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'dash', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 10, y: 20 } }, width: { desktop: 2 }, height: { desktop: 60 }, style: { backgroundColor: '#d6d3d1', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 18, y: 25 } }, size: { desktop: 28 }, style: { fontFamily: 'Montserrat', fontWeight: 300, color: '#44403c', letterSpacing: 5, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 18, y: 35 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#a8a29e', letterSpacing: 2, textAlign: 'left' } },
        ]
    },
    {
        id: 'v-real-estate',
        name: 'Estate Classic',
        layout: 'vertical',
        categories: ['Professional'],
        preview_color: '#ffffff',
        preview_theme: 'accent-top',
        template_type: 'canvas',
        canvas: { width: 320, height: 500, background: '#ffffff', showGrid: false, gridSize: 10, snapToGrid: true },
        layers: [
            { id: 'img', type: 'image', name: 'Photo', visible: true, src: 'avatar', position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 45 }, borderRadius: 0, objectFit: 'cover', opacity: 1 },
            { id: 'box', type: 'shape', shape: 'rect', name: 'Box', visible: true, position: { desktop: { x: 0, y: 40 } }, width: { desktop: 70 }, height: { desktop: 15 }, style: { backgroundColor: '#1e293b', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
            { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 5, y: 44 } }, size: { desktop: 20 }, style: { fontFamily: 'Montserrat', fontWeight: 700, color: '#ffffff', letterSpacing: 0, textAlign: 'left' } },
            { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 60 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#64748b', letterSpacing: 0, textAlign: 'center' } },
            { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 0, y: 65 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#64748b', letterSpacing: 0, textAlign: 'center' } },
        ]
    },
];

async function seed() {
    console.log('🌱 Seeding rich templates...');
    const client = await pool.connect();
    try {
        const allTemplates = [...horizontalTemplates, ...verticalTemplates];
        for (const t of allTemplates) {
            await client.query(
                `INSERT INTO "Bcard" (id, name, layout, categories, preview_color, preview_theme, template_type, canvas, layers)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                 ON CONFLICT (id) DO UPDATE SET
                    name = EXCLUDED.name,
                    layout = EXCLUDED.layout,
                    categories = EXCLUDED.categories,
                    preview_color = EXCLUDED.preview_color,
                    preview_theme = EXCLUDED.preview_theme,
                    template_type = EXCLUDED.template_type,
                    canvas = EXCLUDED.canvas,
                    layers = EXCLUDED.layers
                `,
                [
                    t.id,
                    t.name,
                    t.layout,
                    t.categories,
                    t.preview_color,
                    t.preview_theme,
                    t.template_type || 'canvas',
                    JSON.stringify(t.canvas || {}),
                    JSON.stringify(t.layers || [])
                ]
            );
            console.log(`✅ Seeded: ${t.name}`);
        }
        console.log('✨ All templates seeded successfully!');
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
    } finally {
        client.release();
        process.exit();
    }
}

seed();

