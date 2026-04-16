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

// ─── STANDARD TOKENS ─────────────────────────────────────────────────────────
const STANDARD_TOKENS = ['BG', 'PRIMARY', 'SECONDARY', 'TEXT_PRIMARY', 'TEXT_SECONDARY', 'BORDER', 'ACCENT', 'ICON'];
const T = (token) => ({ token });

// ─── REUSABLE LAYOUT PRESETS (Structure only — NO hex colors) ────────────────
const LAYOUTS = [
    {
        name: 'Top Banner',
        orientation: 'horizontal',
        layout_json: {
            canvas: { width: 400, height: 240, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'banner', type: 'shape', shape: 'rect', name: 'Top Banner', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 3 }, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 8, y: 20 } }, size: { desktop: 26 }, style: { fontFamily: 'Montserrat', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 8, y: 38 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 600, color: T('TEXT_SECONDARY'), letterSpacing: 2, textAlign: 'left' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 8, y: 55 } }, width: { desktop: 30 }, height: { desktop: 0.5 }, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 8, y: 65 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 8, y: 75 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Split Left',
        orientation: 'horizontal',
        layout_json: {
            canvas: { width: 400, height: 240, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'sidebar', type: 'shape', shape: 'rect', name: 'Sidebar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 35 }, height: { desktop: 100 }, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 5, y: 30 } }, size: { desktop: 18 }, style: { fontFamily: 'Montserrat', fontWeight: 800, color: T('SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 5, y: 50 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 500, color: T('SECONDARY'), letterSpacing: 2, textAlign: 'left' } },
                { id: 'company', type: 'text', name: 'Company', visible: true, field: 'company', position: { desktop: { x: 40, y: 20 } }, size: { desktop: 14 }, style: { fontFamily: 'Montserrat', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 40, y: 50 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 40, y: 60 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Minimal Centered',
        orientation: 'horizontal',
        layout_json: {
            canvas: { width: 400, height: 240, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 30 } }, size: { desktop: 28 }, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 0, y: 50 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 3, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 40, y: 65 } }, width: { desktop: 20 }, height: { desktop: 0.5 }, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 75 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'center' } },
            ]
        }
    },
    {
        name: 'Bold Accent',
        orientation: 'horizontal',
        layout_json: {
            canvas: { width: 400, height: 240, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'accent-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 5 }, height: { desktop: 100 }, style: { backgroundColor: T('ACCENT'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 12, y: 25 } }, size: { desktop: 30 }, style: { fontFamily: 'Montserrat', fontWeight: 900, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 12, y: 48 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 600, color: T('PRIMARY'), letterSpacing: 3, textAlign: 'left' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 12, y: 70 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 12, y: 80 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Vertical Card',
        orientation: 'vertical',
        layout_json: {
            canvas: { width: 320, height: 500, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'header', type: 'shape', shape: 'rect', name: 'Header', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 18 }, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 35 } }, size: { desktop: 26 }, style: { fontFamily: 'Poppins', fontWeight: 800, color: T('TEXT_PRIMARY'), letterSpacing: -1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 0, y: 48 } }, size: { desktop: 12 }, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 35, y: 58 } }, width: { desktop: 30 }, height: { desktop: 0.5 }, style: { backgroundColor: T('BORDER'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 65 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('ACCENT'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 0, y: 72 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        }
    },
];

// ─── REUSABLE PALETTE PRESETS (All 8 standard tokens) ────────────────────────
const PALETTES = [
    {
        name: 'Cyber Core',
        mood_tag: 'Dark Tech',
        preview_color: '#06b6d4',
        palette_json: {
            BG: '#0a0a0c',
            PRIMARY: '#06b6d4',
            SECONDARY: '#1e293b',
            TEXT_PRIMARY: '#ffffff',
            TEXT_SECONDARY: '#94a3b8',
            BORDER: 'rgba(255,255,255,0.1)',
            ACCENT: '#06b6d4',
            ICON: '#06b6d4',
        }
    },
    {
        name: 'Luxury Gold',
        mood_tag: 'Elegant',
        preview_color: '#d4af37',
        palette_json: {
            BG: '#111111',
            PRIMARY: '#d4af37',
            SECONDARY: '#1a1a1a',
            TEXT_PRIMARY: '#ffffff',
            TEXT_SECONDARY: '#888888',
            BORDER: '#333333',
            ACCENT: '#d4af37',
            ICON: '#d4af37',
        }
    },
    {
        name: 'Clean Blue',
        mood_tag: 'Professional',
        preview_color: '#2563eb',
        palette_json: {
            BG: '#ffffff',
            PRIMARY: '#2563eb',
            SECONDARY: '#f1f5f9',
            TEXT_PRIMARY: '#111827',
            TEXT_SECONDARY: '#6b7280',
            BORDER: '#e5e7eb',
            ACCENT: '#2563eb',
            ICON: '#374151',
        }
    },
    {
        name: 'Sunset Warm',
        mood_tag: 'Creative',
        preview_color: '#f97316',
        palette_json: {
            BG: '#fffbeb',
            PRIMARY: '#f97316',
            SECONDARY: '#fef3c7',
            TEXT_PRIMARY: '#1c1917',
            TEXT_SECONDARY: '#78716c',
            BORDER: '#e7e5e4',
            ACCENT: '#ef4444',
            ICON: '#f97316',
        }
    },
    {
        name: 'Forest Green',
        mood_tag: 'Nature',
        preview_color: '#10b981',
        palette_json: {
            BG: '#f0fdf4',
            PRIMARY: '#10b981',
            SECONDARY: '#dcfce7',
            TEXT_PRIMARY: '#064e3b',
            TEXT_SECONDARY: '#6b7280',
            BORDER: '#d1d5db',
            ACCENT: '#10b981',
            ICON: '#059669',
        }
    },
    {
        name: 'Royal Purple',
        mood_tag: 'Bold',
        preview_color: '#7c3aed',
        palette_json: {
            BG: '#0f0a1a',
            PRIMARY: '#7c3aed',
            SECONDARY: '#1e1533',
            TEXT_PRIMARY: '#ffffff',
            TEXT_SECONDARY: '#a78bfa',
            BORDER: 'rgba(124,58,237,0.2)',
            ACCENT: '#a855f7',
            ICON: '#a78bfa',
        }
    },
];

async function seedArchitectureB() {
    const client = await pool.connect();
    try {
        console.log('🧹 Clearing old Architecture B data...');
        await client.query('DELETE FROM templates');
        await client.query('DELETE FROM palettes');
        await client.query('DELETE FROM layouts');

        console.log('🎨 Seeding Palettes...');
        const paletteIds = [];
        for (const p of PALETTES) {
            // Validate completeness
            const missing = STANDARD_TOKENS.filter(t => !p.palette_json[t]);
            if (missing.length > 0) {
                console.warn(`⚠️ Palette "${p.name}" missing tokens: ${missing.join(', ')}`);
            }
            const res = await client.query(
                `INSERT INTO palettes (name, palette_json, preview_color, mood_tag, is_active) VALUES ($1, $2, $3, $4, true) RETURNING id`,
                [p.name, JSON.stringify(p.palette_json), p.preview_color, p.mood_tag]
            );
            paletteIds.push(res.rows[0].id);
            console.log(`  ✅ Palette: ${p.name} (${Object.keys(p.palette_json).length} tokens)`);
        }

        console.log('📐 Seeding Layouts...');
        const layoutIds = [];
        for (const l of LAYOUTS) {
            // Validate: no hex values in layout_json
            const json = JSON.stringify(l.layout_json);
            const hexMatches = json.match(/"#[0-9a-fA-F]{3,8}"/g);
            if (hexMatches) {
                console.warn(`⚠️ Layout "${l.name}" contains raw hex: ${hexMatches.slice(0, 3).join(', ')}...`);
            }
            const res = await client.query(
                `INSERT INTO layouts (name, orientation, layout_json, is_active) VALUES ($1, $2, $3, true) RETURNING id`,
                [l.name, l.orientation, JSON.stringify(l.layout_json)]
            );
            layoutIds.push(res.rows[0].id);
            console.log(`  ✅ Layout: ${l.name} (${l.layout_json.layers.length} layers)`);
        }

        console.log('🔗 Creating Template Pairings (Layout × Palette)...');
        // Create a default template for each layout using the first palette
        for (let i = 0; i < LAYOUTS.length; i++) {
            const layout = LAYOUTS[i];
            const paletteId = paletteIds[i % paletteIds.length];
            const palette = PALETTES[i % PALETTES.length];
            const slug = layout.name.toLowerCase().replace(/\s+/g, '-') + '-' + palette.name.toLowerCase().replace(/\s+/g, '-');
            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, is_active) VALUES ($1, $2, $3, $4, $5, true)`,
                [`${layout.name} + ${palette.name}`, slug, layoutIds[i], paletteId, layout.orientation]
            );
            console.log(`  ✅ Template: ${layout.name} + ${palette.name}`);
        }

        console.log('\n🎉 Architecture B Seed Complete!');
        console.log(`   📐 ${LAYOUTS.length} Layouts`);
        console.log(`   🎨 ${PALETTES.length} Palettes`);
        console.log(`   🔗 ${LAYOUTS.length} Templates\n`);

    } catch (err) {
        console.error('❌ Seed failed:', err.message);
    } finally {
        client.release();
        await pool.end();
    }
}

seedArchitectureB();
