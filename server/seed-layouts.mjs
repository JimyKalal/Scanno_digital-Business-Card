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

const T = (token) => ({ token });

const LAYOUT_PRESETS = [
    // --- 1. PROFILE FOCUS (5) ---
    {
        name: 'Profile Center',
        category: 'Profile Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 110, y: 50, width: 100, height: 100, borderRadius: 50, objectFit: 'cover', opacity: 1, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 170, style: { fontSize: 24, fontFamily: 'Outfit', fontWeight: 700, textAlign: 'center', color: T('TEXT_PRIMARY'), letterSpacing: 0 }, visible: true, width: 280 },
                { id: 'title', type: 'text', field: 'title', x: 20, y: 205, style: { fontSize: 13, fontFamily: 'Inter', fontWeight: 500, textAlign: 'center', color: T('TEXT_SECONDARY'), letterSpacing: 1 }, visible: true, width: 280 },
                { id: 'company', type: 'text', field: 'company', x: 20, y: 225, style: { fontSize: 13, fontFamily: 'Inter', fontWeight: 600, textAlign: 'center', color: T('PRIMARY'), letterSpacing: 0 }, visible: true, width: 280 },
                { id: 'divider', type: 'shape', shape: 'rect', x: 60, y: 255, width: 200, height: 1, style: { fill: T('BORDER'), opacity: 1 }, visible: true },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 280, style: { fontSize: 11, fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_PRIMARY'), iconSize: 14, iconColor: T('PRIMARY'), gap: 8 }, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 40, y: 310, style: { fontSize: 11, fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_PRIMARY'), iconSize: 14, iconColor: T('PRIMARY'), gap: 8 }, visible: true },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 20, y: 360, layout: 'horizontal', gap: 12, iconSize: 16, iconColor: T('PRIMARY'), textColor: T('ICON'), fontSize: 10, fontFamily: 'Inter', visible: true, width: 280 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 60, width: 100, height: 100, borderRadius: 50, objectFit: 'cover', opacity: 1, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 140, y: 60, style: { fontSize: 24, fontFamily: 'Outfit', fontWeight: 700, textAlign: 'left', color: T('TEXT_PRIMARY'), letterSpacing: 0 }, visible: true, width: 230 },
                { id: 'title', type: 'text', field: 'title', x: 140, y: 95, style: { fontSize: 13, fontFamily: 'Inter', fontWeight: 500, textAlign: 'left', color: T('TEXT_SECONDARY'), letterSpacing: 1 }, visible: true, width: 230 },
                { id: 'email', type: 'contact_row', field: 'email', x: 140, y: 130, style: { fontSize: 11, fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_PRIMARY'), iconSize: 14, iconColor: T('PRIMARY'), gap: 8 }, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 140, y: 160, style: { fontSize: 11, fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_PRIMARY'), iconSize: 14, iconColor: T('PRIMARY'), gap: 8 }, visible: true },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 20, y: 175, layout: 'horizontal', gap: 10, iconSize: 14, iconColor: T('PRIMARY'), textColor: T('ICON'), fontSize: 9, fontFamily: 'Inter', visible: true, width: 120 }
            ]
        }
    },
    {
        name: 'Avatar Overlap Header',
        category: 'Profile Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'header-bg', type: 'shape', shape: 'rect', x: 0, y: 0, width: 320, height: 120, style: { fill: T('PRIMARY'), opacity: 1 }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 110, y: 70, width: 100, height: 100, borderRadius: 50, objectFit: 'cover', opacity: 1, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 190, style: { fontSize: 24, fontFamily: 'Outfit', fontWeight: 700, textAlign: 'center', color: T('TEXT_PRIMARY') }, visible: true, width: 280 },
                { id: 'title', type: 'text', field: 'title', x: 20, y: 225, style: { fontSize: 14, fontFamily: 'Inter', fontWeight: 400, textAlign: 'center', color: T('TEXT_SECONDARY') }, visible: true, width: 280 },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 20, y: 260, layout: 'horizontal', gap: 15, iconSize: 20, textAlign: 'center', visible: true, width: 280 },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 320, style: { fontSize: 11, fontFamily: 'Inter', iconSize: 14, iconColor: T('PRIMARY'), gap: 10 }, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 40, y: 350, style: { fontSize: 11, fontFamily: 'Inter', iconSize: 14, iconColor: T('PRIMARY'), gap: 10 }, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'header-bg', type: 'shape', shape: 'rect', x: 0, y: 0, width: 140, height: 220, style: { fill: T('PRIMARY'), opacity: 1 }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 60, width: 100, height: 100, borderRadius: 50, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 160, y: 50, style: { fontSize: 22, fontFamily: 'Outfit', fontWeight: 700, color: T('TEXT_PRIMARY') }, visible: true, width: 210 },
                { id: 'email', type: 'contact_row', field: 'email', x: 160, y: 100, style: { fontSize: 11, fontFamily: 'Inter' }, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 160, y: 130, style: { fontSize: 11, fontFamily: 'Inter' }, visible: true }
            ]
        }
    },
    {
        name: 'Floating Profile Card',
        category: 'Profile Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'card-bg', type: 'shape', shape: 'rect', x: 20, y: 50, width: 280, height: 200, style: { fill: T('SECONDARY'), borderRadius: 16, opacity: 1 }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 110, y: 70, width: 100, height: 100, borderRadius: 50, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 40, y: 185, style: { fontSize: 20, fontWeight: 700, textAlign: 'center' }, visible: true, width: 240 },
                { id: 'title', type: 'text', field: 'title', x: 40, y: 215, style: { fontSize: 12, textAlign: 'center' }, visible: true, width: 240 },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 280, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 40, y: 310, visible: true },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 20, y: 360, layout: 'horizontal', gap: 12, visible: true, width: 280 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'card-bg', type: 'shape', shape: 'rect', x: 20, y: 40, width: 240, height: 140, style: { fill: T('SECONDARY'), borderRadius: 16, opacity: 1 }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 40, y: 60, width: 100, height: 100, borderRadius: 50, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 150, y: 75, style: { fontSize: 18, fontWeight: 700 }, visible: true, width: 100 },
                { id: 'title', type: 'text', field: 'title', x: 150, y: 105, style: { fontSize: 11 }, visible: true, width: 100 },
                { id: 'email', type: 'contact_row', field: 'email', x: 280, y: 70, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 280, y: 100, visible: true }
            ]
        }
    },
    {
        name: 'Profile Badge Layout',
        category: 'Profile Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 70, width: 80, height: 80, borderRadius: 12, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 130, y: 85, style: { fontSize: 24, fontWeight: 700 }, visible: true, width: 160 },
                { id: 'title', type: 'text', field: 'title', x: 130, y: 120, style: { fontSize: 14 }, visible: true, width: 160 },
                { id: 'company', type: 'text', field: 'company', x: 30, y: 180, style: { fontSize: 14, color: T('PRIMARY') }, visible: true, width: 260 },
                { id: 'qr', type: 'qr', field: 'qr_code', x: 110, y: 250, width: 100, height: 100, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 40, y: 70, width: 80, height: 80, borderRadius: 12, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 140, y: 70, style: { fontSize: 24, fontWeight: 700 }, visible: true, width: 200 },
                { id: 'title', type: 'text', field: 'title', x: 140, y: 105, style: { fontSize: 14 }, visible: true, width: 200 },
                { id: 'qr', type: 'qr', field: 'qr_code', x: 270, y: 70, width: 80, height: 80, visible: true }
            ]
        }
    },
    {
        name: 'Large Avatar Hero',
        category: 'Profile Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 80, y: 50, width: 160, height: 160, borderRadius: 80, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 230, style: { fontSize: 28, fontWeight: 900, textAlign: 'center' }, visible: true, width: 280 },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 20, y: 300, layout: 'horizontal', gap: 15, textAlign: 'center', visible: true, width: 280 },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 360, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 30, width: 160, height: 160, borderRadius: 80, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 200, y: 60, style: { fontSize: 28, fontWeight: 900 }, visible: true, width: 170 },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 200, y: 120, visible: true, width: 170 }
            ]
        }
    },

    // --- 2. CONTACT FOCUSED (5) ---
    {
        name: 'Minimal Contact',
        category: 'Contact Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'name', type: 'text', field: 'name', x: 20, y: 80, style: { fontSize: 22, fontWeight: 700, textAlign: 'center' }, visible: true, width: 280 },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 150, style: { fontSize: 13, gap: 10 }, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 40, y: 190, style: { fontSize: 13, gap: 10 }, visible: true },
                { id: 'qr', type: 'qr', field: 'qr_code', x: 110, y: 280, width: 100, height: 100, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'name', type: 'text', field: 'name', x: 20, y: 50, style: { fontSize: 22, fontWeight: 700 }, visible: true, width: 160 },
                { id: 'email', type: 'contact_row', field: 'email', x: 200, y: 50, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 200, y: 80, visible: true },
                { id: 'qr', type: 'qr', field: 'qr_code', x: 280, y: 120, width: 80, height: 80, visible: true }
            ]
        }
    },
    {
        name: 'Contact Divider',
        category: 'Contact Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 30, width: 60, height: 60, borderRadius: 30, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 105, y: 35, style: { fontSize: 24, fontWeight: 800 }, visible: true, width: 185 },
                { id: 'divider', type: 'shape', shape: 'rect', x: 30, y: 110, width: 260, height: 1, style: { fill: T('BORDER') }, visible: true },
                { id: 'email', type: 'contact_row', field: 'email', x: 30, y: 140, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 30, y: 175, visible: true },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 20, y: 230, visible: true, width: 280 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 30, width: 60, height: 60, borderRadius: 30, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 200, y: 40, style: { fontSize: 24 }, visible: true, width: 170 },
                { id: 'divider', type: 'shape', shape: 'rect', x: 20, y: 110, width: 350, height: 1, style: { fill: T('BORDER') }, visible: true },
                { id: 'email', type: 'contact_row', field: 'email', x: 20, y: 130, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 200, y: 130, visible: true }
            ]
        }
    },
    {
        name: 'Contact Card Container',
        category: 'Contact Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 50, width: 60, height: 60, borderRadius: 30, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 105, y: 55, style: { fontSize: 22 }, visible: true, width: 185 },
                { id: 'container', type: 'shape', shape: 'rect', x: 20, y: 140, width: 280, height: 160, style: { fill: T('SECONDARY'), borderRadius: 12 }, visible: true },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 165, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 40, y: 205, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'container', type: 'shape', shape: 'rect', x: 20, y: 140, width: 350, height: 60, style: { fill: T('SECONDARY'), borderRadius: 12 }, visible: true },
                { id: 'email', type: 'contact_row', field: 'email', x: 40, y: 155, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 200, y: 155, visible: true }
            ]
        }
    },
    {
        name: 'Compact Contact Layout',
        category: 'Contact Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 30, width: 40, height: 40, borderRadius: 20, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 80, y: 35, style: { fontSize: 18, fontWeight: 700 }, visible: true, width: 210 },
                { id: 'email', type: 'contact_row', field: 'email', x: 30, y: 100, style: { fontSize: 10, gap: 5 }, visible: true },
                { id: 'phone', type: 'contact_row', field: 'phone', x: 30, y: 130, style: { fontSize: 10, gap: 5 }, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'name', type: 'text', field: 'name', x: 80, y: 30, style: { fontSize: 18 }, visible: true, width: 200 },
                { id: 'email', type: 'contact_row', field: 'email', x: 20, y: 100, visible: true }
            ]
        }
    },
    {
        name: 'Corporate Contact Layout',
        category: 'Contact Focus',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'logo', type: 'logo', src: 'logo', x: 30, y: 30, width: 80, height: 80, objectFit: 'contain', visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 130, width: 60, height: 60, borderRadius: 30, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 105, y: 140, style: { fontSize: 20 }, visible: true, width: 185 },
                { id: 'email', type: 'contact_row', field: 'email', x: 30, y: 220, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'logo', type: 'logo', src: 'logo', x: 30, y: 30, width: 60, height: 60, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 120, width: 60, height: 60, visible: true }
            ]
        }
    },

    // --- 3. SPLIT LAYOUTS (4) ---
    {
        name: 'Left Avatar Split',
        category: 'Split',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'split-bg', type: 'shape', shape: 'rect', x: 0, y: 0, width: 120, height: 450, style: { fill: T('SECONDARY'), opacity: 1 }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 115, width: 80, height: 80, borderRadius: 40, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 140, y: 120, style: { fontSize: 24, fontWeight: 800 }, visible: true, width: 160 },
                { id: 'title', type: 'text', field: 'title', x: 140, y: 155, style: { fontSize: 13 }, visible: true, width: 160 },
                { id: 'links', type: 'contact_row', field: 'email', x: 140, y: 200, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'split-bg', type: 'shape', shape: 'rect', x: 0, y: 0, width: 140, height: 220, style: { fill: T('SECONDARY') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 60, width: 80, height: 80, borderRadius: 40, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 160, y: 60, style: { fontSize: 24 }, visible: true, width: 210 }
            ]
        }
    },
    {
        name: 'Right Avatar Split',
        category: 'Split',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'split-bg', type: 'shape', shape: 'rect', x: 200, y: 0, width: 120, height: 450, style: { fill: T('SECONDARY') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 220, y: 115, width: 80, height: 80, borderRadius: 40, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 120, style: { fontSize: 24, fontWeight: 800, textAlign: 'right' }, visible: true, width: 160 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'split-bg', type: 'shape', shape: 'rect', x: 250, y: 0, width: 140, height: 220, style: { fill: T('SECONDARY') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 280, y: 70, width: 80, height: 80, borderRadius: 40, visible: true }
            ]
        }
    },
    {
        name: 'Header Split Layout',
        category: 'Split',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'header', type: 'shape', shape: 'rect', x: 0, y: 0, width: 320, height: 100, style: { fill: T('SECONDARY') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 20, width: 60, height: 60, borderRadius: 30, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 110, y: 30, style: { fontSize: 20 }, visible: true, width: 180 },
                { id: 'line', type: 'shape', shape: 'rect', x: 160, y: 120, width: 1, height: 310, style: { fill: T('BORDER') }, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'header', type: 'shape', shape: 'rect', x: 0, y: 0, width: 390, height: 80, style: { fill: T('SECONDARY') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 310, y: 10, width: 60, height: 60, borderRadius: 30, visible: true }
            ]
        }
    },
    {
        name: 'Two Column Contact Layout',
        category: 'Split',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 120, y: 30, width: 80, height: 80, borderRadius: 40, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 130, style: { fontSize: 20, textAlign: 'center' }, visible: true, width: 280 },
                { id: 'col1-email', type: 'contact_row', field: 'email', x: 20, y: 180, visible: true },
                { id: 'col2-phone', type: 'contact_row', field: 'phone', x: 170, y: 180, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 30, width: 60, height: 60, visible: true }
            ]
        }
    },

    // --- 4. BRAND LAYOUTS (3) ---
    {
        name: 'Logo Focus Layout',
        category: 'Brand',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'logo', type: 'logo', src: 'logo', x: 85, y: 50, width: 150, height: 150, objectFit: 'contain', visible: true },
                { id: 'divider', type: 'shape', shape: 'rect', x: 60, y: 220, width: 200, height: 1, style: { fill: T('BORDER') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 250, width: 50, height: 50, borderRadius: 25, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 90, y: 255, style: { fontSize: 20 }, visible: true, width: 200 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'logo', type: 'logo', src: 'logo', x: 20, y: 50, width: 120, height: 120, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 280, y: 60, width: 60, height: 60, borderRadius: 30, visible: true }
            ]
        }
    },
    {
        name: 'Brand Header Layout',
        category: 'Brand',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'logo', type: 'logo', src: 'logo', x: 120, y: 20, width: 80, height: 80, objectFit: 'contain', visible: true },
                { id: 'header-panel', type: 'shape', shape: 'rect', x: 0, y: 120, width: 320, height: 80, style: { fill: T('SECONDARY') }, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 30, y: 135, width: 50, height: 50, borderRadius: 25, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 100, y: 145, style: { fontSize: 18, fontWeight: 700 }, visible: true, width: 200 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'logo', type: 'logo', src: 'logo', x: 20, y: 20, width: 50, height: 50, visible: true }
            ]
        }
    },
    {
        name: 'Company Card Layout',
        category: 'Brand',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'comp-box', type: 'shape', shape: 'rect', x: 20, y: 50, width: 280, height: 150, style: { fill: T('SECONDARY'), borderRadius: 12 }, visible: true },
                { id: 'logo', type: 'logo', src: 'logo', x: 120, y: 20, width: 80, height: 80, visible: true },
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 40, y: 70, width: 40, height: 40, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 90, y: 75, style: { fontSize: 16 }, visible: true, width: 190 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'comp-box', type: 'shape', shape: 'rect', x: 20, y: 50, width: 200, height: 120, visible: true }
            ]
        }
    },

    // --- 5. CREATOR / SOCIAL (3) ---
    {
        name: 'Creator Links Layout',
        category: 'Creator',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 125, y: 30, width: 70, height: 70, borderRadius: 35, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 110, style: { fontSize: 18, textAlign: 'center' }, visible: true, width: 280 },
                { id: 'link1', type: 'shape', shape: 'rect', x: 20, y: 150, width: 280, height: 40, style: { fill: T('SECONDARY'), borderRadius: 20 }, visible: true },
                { id: 'link2', type: 'shape', shape: 'rect', x: 20, y: 200, width: 280, height: 40, style: { fill: T('SECONDARY'), borderRadius: 20 }, visible: true },
                { id: 'link3', type: 'shape', shape: 'rect', x: 20, y: 250, width: 280, height: 40, style: { fill: T('SECONDARY'), borderRadius: 20 }, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 160, y: 20, width: 70, height: 70, borderRadius: 35, visible: true }
            ]
        }
    },
    {
        name: 'Social Icon Grid Layout',
        category: 'Creator',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 110, y: 50, width: 100, height: 100, borderRadius: 50, visible: true },
                { id: 'name', type: 'text', field: 'name', x: 20, y: 170, style: { fontSize: 20, textAlign: 'center' }, visible: true, width: 280 },
                { id: 'socials', type: 'link_group', field: 'social_links', x: 50, y: 230, layout: 'horizontal', gap: 20, iconSize: 24, visible: true, width: 220 }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'socials', type: 'link_group', field: 'social_links', x: 220, y: 60, visible: true }
            ]
        }
    },
    {
        name: 'Portfolio Layout',
        category: 'Creator',
        orientation: 'portrait',
        portrait: {
            canvas: { width: 320, height: 450, background: T('BG') },
            layers: [
                { id: 'avatar', type: 'avatar', field: 'avatar', x: 20, y: 140, width: 100, height: 100, borderRadius: 12, visible: true },
                { id: 'gallery-img', type: 'image', field: 'gallery', x: 20, y: 30, width: 280, height: 100, borderRadius: 12, objectFit: 'cover', visible: true },
                { id: 'name', type: 'text', field: 'name', x: 130, y: 145, style: { fontSize: 18 }, visible: true, width: 170 },
                { id: 'qr', type: 'qr', field: 'qr_code', x: 230, y: 360, width: 70, height: 70, visible: true }
            ]
        },
        landscape: {
            canvas: { width: 390, height: 220, background: T('BG') },
            layers: [
                { id: 'gallery-img', type: 'image', field: 'gallery', x: 170, y: 30, width: 200, height: 100, visible: true }
            ]
        }
    }
];

async function seed() {
    console.log('🌱 Seeding 20 functional layout presets...');
    const client = await pool.connect();
    try {
        // We use an Upsert strategy (ON CONFLICT) by name
        // Wait, layouts don't have a unique constraint on name by default in the schema.
        // Let's check the schema again. It was: id UUID PRIMARY KEY, name TEXT NOT NULL, ...
        // We should probably delete existing ones with these names first to avoid duplicates if we run multiple times.

        const names = LAYOUT_PRESETS.map(l => l.name);
        await client.query('DELETE FROM layouts WHERE name = ANY($1)', [names]);

        for (const l of LAYOUT_PRESETS) {
            const layoutJson = {
                portrait: l.portrait,
                landscape: l.landscape,
                category: l.category // Inject category for UI grouping
            };

            await client.query(
                `INSERT INTO layouts (name, orientation, layout_json, is_active)
                 VALUES ($1, $2, $3, true)`,
                [l.name, l.orientation, JSON.stringify(layoutJson)]
            );
            console.log(`✅ Seeded Layout: ${l.name} [${l.category}]`);
        }

        console.log('✨ All 20 layouts seeded successfully!');
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
    } finally {
        client.release();
        await pool.end();
    }
}

seed();
