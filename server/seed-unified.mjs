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

// Helper for tokens
const T = (token) => ({ token });

const PALETTES = [
    {
        name: 'Ocean Light',
        mood_tag: 'Professional',
        preview_color: '#0284c7',
        palette_json: {
            BG: '#FFFFFF', PRIMARY: '#0284c7', SECONDARY: '#e0f2fe', TEXT_PRIMARY: '#0f172a', TEXT_SECONDARY: '#475569', BORDER: '#cbd5e1', ACCENT: '#38bdf8', ICON: '#0284c7',
        }
    },
    {
        name: 'Soft Emerald',
        mood_tag: 'Minimal',
        preview_color: '#059669',
        palette_json: {
            BG: '#FFFFFF', PRIMARY: '#059669', SECONDARY: '#d1fae5', TEXT_PRIMARY: '#064e3b', TEXT_SECONDARY: '#374151', BORDER: '#a7f3d0', ACCENT: '#10b981', ICON: '#059669',
        }
    },
    {
        name: 'Warm Sand',
        mood_tag: 'Elegant',
        preview_color: '#d97706',
        palette_json: {
            BG: '#FFFFFF', PRIMARY: '#d97706', SECONDARY: '#fef3c7', TEXT_PRIMARY: '#451a03', TEXT_SECONDARY: '#78716c', BORDER: '#fde68a', ACCENT: '#f59e0b', ICON: '#d97706',
        }
    },
    {
        name: 'Lavender Clean',
        mood_tag: 'Creative',
        preview_color: '#7c3aed',
        palette_json: {
            BG: '#FFFFFF', PRIMARY: '#7c3aed', SECONDARY: '#ede9fe', TEXT_PRIMARY: '#2e1065', TEXT_SECONDARY: '#6b7280', BORDER: '#ddd6fe', ACCENT: '#a855f7', ICON: '#7c3aed',
        }
    },
    {
        name: 'Rose Blush',
        mood_tag: 'Warm',
        preview_color: '#e11d48',
        palette_json: {
            BG: '#FFFFFF', PRIMARY: '#e11d48', SECONDARY: '#ffe4e6', TEXT_PRIMARY: '#4c0519', TEXT_SECONDARY: '#3f3f46', BORDER: '#fecdd3', ACCENT: '#f43f5e', ICON: '#e11d48',
        }
    },
    {
        name: 'Slate Minimal',
        mood_tag: 'Modern',
        preview_color: '#475569',
        palette_json: {
            BG: '#FFFFFF', PRIMARY: '#334155', SECONDARY: '#f1f5f9', TEXT_PRIMARY: '#0f172a', TEXT_SECONDARY: '#64748b', BORDER: '#e2e8f0', ACCENT: '#64748b', ICON: '#334155',
        }
    }
];

const LAYOUTS = [
    {
        name: 'Cyber Core',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'glow', type: 'shape', shape: 'rect', name: 'Glow Block', visible: true, x: 0, y: 0, width: 320, height: 120, style: { backgroundColor: T('SECONDARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 0.5 } },
                { id: 'line-top', type: 'shape', shape: 'rect', name: 'Tech Bar', visible: true, x: 0, y: 0, width: 320, height: 6, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 20, y: 140, size: { desktop: 24 }, width: 280, style: { fontFamily: 'Outfit', fontWeight: 900, color: T('TEXT_PRIMARY'), letterSpacing: 2, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 20, y: 175, size: { desktop: 11 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 700, color: T('PRIMARY'), letterSpacing: 4, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 85, y: 210, width: 150, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 20, y: 240, size: { desktop: 10 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'links', type: 'link_group', name: 'Links', visible: true, x: 20, y: 300, layout: 'horizontal', gap: 15, iconSize: 12, iconColor: T('PRIMARY'), textColor: T('TEXT_SECONDARY'), fontSize: 9, fontFamily: 'Inter', maxLinks: 3 }
            ]
        },
        landscape: {
            canvas: { width: 400, height: 240, background: T('BG') },
            layers: [
                { id: 'glow', type: 'shape', shape: 'rect', name: 'Glow Block', visible: true, x: 0, y: 0, width: 120, height: 240, style: { backgroundColor: T('SECONDARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 0.5 } },
                { id: 'line-top', type: 'shape', shape: 'rect', name: 'Tech Bar', visible: true, x: 0, y: 0, width: 400, height: 6, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 30, y: 50, size: { desktop: 24 }, width: 340, style: { fontFamily: 'Outfit', fontWeight: 900, color: T('TEXT_PRIMARY'), letterSpacing: 2, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 30, y: 85, size: { desktop: 11 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 700, color: T('PRIMARY'), letterSpacing: 4, textAlign: 'left' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 30, y: 120, width: 150, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 150, y: 140, size: { desktop: 10 }, width: 220, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'links', type: 'link_group', name: 'Links', visible: true, x: 30, y: 190, layout: 'horizontal', gap: 15, iconSize: 12, iconColor: T('PRIMARY'), textColor: T('TEXT_SECONDARY'), fontSize: 9, fontFamily: 'Inter', maxLinks: 3 }
            ]
        }
    },
    {
        name: 'Luxury Gold',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'gold-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, x: 0, y: 0, width: 320, height: 15, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 20, y: 100, size: { desktop: 32 }, width: 280, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 20, y: 150, size: { desktop: 12 }, width: 280, style: { fontFamily: 'Montserrat', fontWeight: 400, color: T('PRIMARY'), letterSpacing: 3, textAlign: 'center' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 20, y: 220, size: { desktop: 10 }, width: 280, style: { fontFamily: 'Montserrat', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 20, y: 245, size: { desktop: 10 }, width: 280, style: { fontFamily: 'Montserrat', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 1, textAlign: 'center' } }
            ]
        },
        landscape: {
            canvas: { width: 400, height: 240, background: T('BG') },
            layers: [
                { id: 'gold-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, x: 0, y: 0, width: 15, height: 240, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 45, y: 55, size: { desktop: 32 }, width: 340, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 45, y: 100, size: { desktop: 12 }, width: 340, style: { fontFamily: 'Montserrat', fontWeight: 400, color: T('PRIMARY'), letterSpacing: 3, textAlign: 'left' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 45, y: 160, size: { desktop: 10 }, width: 340, style: { fontFamily: 'Montserrat', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 45, y: 185, size: { desktop: 10 }, width: 340, style: { fontFamily: 'Montserrat', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 1, textAlign: 'left' } }
            ]
        }
    },
    {
        name: 'Clean Designer',
        orientation: 'vertical',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'top-bar', type: 'shape', shape: 'rect', name: 'Top Bar', visible: true, x: 0, y: 0, width: 320, height: 90, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'avatar', type: 'image', name: 'Photo', visible: true, src: 'avatar', x: 100, y: 125, width: 120, height: 120, borderRadius: 60, objectFit: 'cover', opacity: 1 },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 275, size: { desktop: 28 }, width: 320, style: { fontFamily: 'Outfit', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 0, y: 310, size: { desktop: 13 }, width: 320, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'links', type: 'link_group', name: 'Links', visible: true, x: 0, y: 375, layout: 'vertical', width: 320, gap: 15, iconSize: 14, iconColor: T('PRIMARY'), textColor: T('TEXT_SECONDARY'), fontSize: 11, fontFamily: 'Inter', maxLinks: 3 }
            ]
        },
        landscape: {
            canvas: { width: 560, height: 320, background: T('BG') },
            layers: [
                { id: 'top-bar', type: 'shape', shape: 'rect', name: 'Side Bar', visible: true, x: 0, y: 0, width: 160, height: 320, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'avatar', type: 'image', name: 'Photo', visible: true, src: 'avatar', x: 20, y: 100, width: 120, height: 120, borderRadius: 60, objectFit: 'cover', opacity: 1 },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 180, y: 80, size: { desktop: 28 }, width: 360, style: { fontFamily: 'Outfit', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 180, y: 120, size: { desktop: 13 }, width: 360, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'links', type: 'link_group', name: 'Links', visible: true, x: 180, y: 180, layout: 'horizontal', width: 360, gap: 15, iconSize: 14, iconColor: T('PRIMARY'), textColor: T('TEXT_SECONDARY'), fontSize: 11, fontFamily: 'Inter', maxLinks: 3 }
            ]
        }
    },
    {
        name: 'Geometric Split',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'l-panel', type: 'shape', shape: 'rect', name: 'Top Panel', visible: true, x: 0, y: 0, width: 320, height: 180, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'l-avatar', type: 'image', name: 'Profile Picture', visible: true, src: 'avatar', x: 110, y: 30, width: 100, height: 100, borderRadius: 50, objectFit: 'cover', opacity: 1 },
                { id: 'l-name', type: 'text', name: 'Full Name', visible: true, field: 'name', x: 10, y: 200, size: { desktop: 28 }, width: 300, style: { fontFamily: 'Outfit', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -0.5, textAlign: 'center' } },
                { id: 'l-title', type: 'text', name: 'Job Title', visible: true, field: 'title', x: 10, y: 240, size: { desktop: 14 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 500, color: T('SECONDARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'l-div', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 60, y: 270, width: 200, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'l-company', type: 'text', name: 'Company', visible: true, field: 'company', x: 10, y: 290, size: { desktop: 13 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'l-email', type: 'text', name: 'Email', visible: true, field: 'email', x: 10, y: 320, size: { desktop: 11 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'l-phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 10, y: 345, size: { desktop: 11 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'l-links', type: 'link_group', name: 'Social Links', visible: true, x: 10, y: 400, width: 300, layout: 'horizontal', gap: 12, iconSize: 14, iconColor: T('PRIMARY'), textColor: T('PRIMARY'), fontSize: 9, fontFamily: 'Inter', maxLinks: 3 }
            ]
        },
        landscape: {
            canvas: { width: 560, height: 320, background: T('BG') },
            layers: [
                { id: 'l-panel', type: 'shape', shape: 'rect', name: 'Side Panel', visible: true, x: 0, y: 0, width: 200, height: 320, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'l-avatar', type: 'image', name: 'Profile Picture', visible: true, src: 'avatar', x: 50, y: 50, width: 100, height: 100, borderRadius: 50, objectFit: 'cover', opacity: 1 },
                { id: 'l-name', type: 'text', name: 'Full Name', visible: true, field: 'name', x: 235, y: 60, size: { desktop: 30 }, width: 300, style: { fontFamily: 'Outfit', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -0.5, textAlign: 'left' } },
                { id: 'l-title', type: 'text', name: 'Job Title', visible: true, field: 'title', x: 235, y: 100, size: { desktop: 14 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 500, color: T('SECONDARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'l-div', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 235, y: 140, width: 250, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'l-company', type: 'text', name: 'Company', visible: true, field: 'company', x: 235, y: 165, size: { desktop: 13 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'l-email', type: 'text', name: 'Email', visible: true, field: 'email', x: 235, y: 195, size: { desktop: 12 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'l-phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 235, y: 220, size: { desktop: 12 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'l-links', type: 'link_group', name: 'Social Links', visible: true, x: 20, y: 215, width: 160, layout: 'vertical', gap: 12, iconSize: 14, iconColor: T('ICON'), textColor: T('ICON'), fontSize: 9, fontFamily: 'Inter', maxLinks: 3 }
            ]
        }
    },
    {
        name: 'Top Banner',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'banner', type: 'shape', shape: 'rect', name: 'Top Banner', visible: true, x: 0, y: 0, width: 320, height: 12, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 20, y: 100, size: { desktop: 28 }, width: 280, style: { fontFamily: 'Montserrat', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 20, y: 140, size: { desktop: 12 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 600, color: T('TEXT_SECONDARY'), letterSpacing: 2, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 60, y: 180, width: 200, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 20, y: 220, size: { desktop: 10 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 20, y: 245, size: { desktop: 10 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        },
        landscape: {
            canvas: { width: 400, height: 240, background: T('BG') },
            layers: [
                { id: 'banner', type: 'shape', shape: 'rect', name: 'Top Banner', visible: true, x: 0, y: 0, width: 400, height: 12, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 30, y: 50, size: { desktop: 28 }, width: 340, style: { fontFamily: 'Montserrat', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 30, y: 88, size: { desktop: 12 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 600, color: T('TEXT_SECONDARY'), letterSpacing: 2, textAlign: 'left' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 30, y: 130, width: 250, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 30, y: 160, size: { desktop: 10 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 30, y: 185, size: { desktop: 10 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Split Left',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'sidebar', type: 'shape', shape: 'rect', name: 'Header', visible: true, x: 0, y: 0, width: 320, height: 160, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 20, y: 40, size: { desktop: 24 }, width: 280, style: { fontFamily: 'Montserrat', fontWeight: 800, color: T('SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 20, y: 90, size: { desktop: 12 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 500, color: T('SECONDARY'), letterSpacing: 2, textAlign: 'center' } },
                { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', x: 20, y: 200, size: { desktop: 20 }, width: 280, style: { fontFamily: 'Montserrat', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 20, y: 260, size: { desktop: 12 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 20, y: 290, size: { desktop: 12 }, width: 280, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        },
        landscape: {
            canvas: { width: 400, height: 240, background: T('BG') },
            layers: [
                { id: 'sidebar', type: 'shape', shape: 'rect', name: 'Sidebar', visible: true, x: 0, y: 0, width: 120, height: 240, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 15, y: 65, size: { desktop: 20 }, width: 90, style: { fontFamily: 'Montserrat', fontWeight: 800, color: T('SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 15, y: 110, size: { desktop: 10 }, width: 90, style: { fontFamily: 'Inter', fontWeight: 500, color: T('SECONDARY'), letterSpacing: 2, textAlign: 'left' } },
                { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', x: 140, y: 50, size: { desktop: 16 }, width: 200, style: { fontFamily: 'Montserrat', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 140, y: 120, size: { desktop: 11 }, width: 240, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 140, y: 145, size: { desktop: 11 }, width: 240, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Minimal Centered',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 10, y: 180, size: { desktop: 28 }, width: 300, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 10, y: 230, size: { desktop: 13 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 3, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 110, y: 280, width: 100, height: 1, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 10, y: 310, size: { desktop: 11 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'center' } },
            ]
        },
        landscape: {
            canvas: { width: 400, height: 240, background: T('BG') },
            layers: [
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 65, size: { desktop: 32 }, width: 400, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 0, y: 110, size: { desktop: 12 }, width: 400, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 3, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 160, y: 150, width: 80, height: 1, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 0, y: 175, size: { desktop: 10 }, width: 400, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'center' } },
            ]
        }
    },
    {
        name: 'Bold Accent',
        orientation: 'horizontal',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'accent-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, x: 0, y: 0, width: 320, height: 12, style: { backgroundColor: T('ACCENT'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 10, y: 155, size: { desktop: 32 }, width: 300, style: { fontFamily: 'Montserrat', fontWeight: 900, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 10, y: 205, size: { desktop: 12 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 600, color: T('PRIMARY'), letterSpacing: 3, textAlign: 'center' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 10, y: 300, size: { desktop: 10 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 10, y: 325, size: { desktop: 10 }, width: 300, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        },
        landscape: {
            canvas: { width: 400, height: 240, background: T('BG') },
            layers: [
                { id: 'accent-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, x: 0, y: 0, width: 12, height: 240, style: { backgroundColor: T('ACCENT'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 35, y: 55, size: { desktop: 32 }, width: 340, style: { fontFamily: 'Montserrat', fontWeight: 900, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 35, y: 105, size: { desktop: 12 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 600, color: T('PRIMARY'), letterSpacing: 3, textAlign: 'left' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 35, y: 160, size: { desktop: 10 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 35, y: 185, size: { desktop: 10 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Vertical Card',
        orientation: 'vertical',
        portrait: {
            canvas: { width: 320, height: 500, background: T('BG') },
            layers: [
                { id: 'header', type: 'shape', shape: 'rect', name: 'Header', visible: true, x: 0, y: 0, width: 320, height: 90, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 155, size: { desktop: 28 }, width: 320, style: { fontFamily: 'Poppins', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 0, y: 200, size: { desktop: 13 }, width: 320, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 100, y: 260, width: 120, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 0, y: 300, size: { desktop: 11 }, width: 320, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 0, y: 340, size: { desktop: 11 }, width: 320, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        },
        landscape: {
            canvas: { width: 560, height: 320, background: T('BG') },
            layers: [
                { id: 'header', type: 'shape', shape: 'rect', name: 'Side Bar', visible: true, x: 0, y: 0, width: 180, height: 320, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 200, y: 80, size: { desktop: 28 }, width: 340, style: { fontFamily: 'Poppins', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 200, y: 125, size: { desktop: 13 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, x: 200, y: 165, width: 150, height: 2, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', x: 200, y: 195, size: { desktop: 11 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', x: 200, y: 225, size: { desktop: 11 }, width: 340, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    }
];

async function seed() {
    const client = await pool.connect();
    try {
        console.log('🧹 Wiping templates, layouts, and palettes...');
        await client.query('DELETE FROM templates');
        await client.query('DELETE FROM layouts');
        await client.query('DELETE FROM palettes');

        console.log('🎨 Seeding Master Palettes...');
        const pMap = {};
        for (const p of PALETTES) {
            const res = await client.query(
                `INSERT INTO palettes (name, palette_json, preview_color, mood_tag, is_active) VALUES ($1, $2, $3, $4, true) RETURNING id`,
                [p.name, JSON.stringify(p.palette_json), p.preview_color, p.mood_tag]
            );
            pMap[p.name] = res.rows[0].id;
            console.log(`  ✅ Palette: ${p.name}`);
        }

        console.log('📐 Seeding Master Layouts...');
        const lMap = {};
        for (const l of LAYOUTS) {
            const layoutJson = {
                portrait: l.portrait,
                landscape: l.landscape
            };

            const res = await client.query(
                `INSERT INTO layouts (name, orientation, layout_json, is_active) VALUES ($1, $2, $3, true) RETURNING id`,
                [l.name, l.orientation, JSON.stringify(layoutJson)]
            );
            lMap[l.name] = res.rows[0].id;
            console.log(`  ✅ Layout (Inverted Ori): ${l.name}`);
        }

        console.log('🔗 Seeding Default Templates...');

        // Let's pair each layout with its namesake palette if possible, else the first palette
        for (const l of LAYOUTS) {
            const layoutId = lMap[l.name];
            let paletteId = pMap[l.name] || Object.values(pMap)[0];

            const tmplName = l.name;
            const slug = tmplName.toLowerCase().replace(/\s+/g, '-');

            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, is_active) VALUES ($1, $2, $3, $4, $5, true)`,
                [tmplName, slug, layoutId, paletteId, l.orientation]
            );
            console.log(`  ✅ Template: ${tmplName} (${l.orientation})`);
        }

        console.log('🎉 Done!');
    } catch (err) {
        console.error('❌ Seeding failed:', err);
    } finally {
        client.release();
        await pool.end();
    }
}

seed();
