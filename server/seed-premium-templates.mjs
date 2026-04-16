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

const PREMIUM_LAYOUTS = [
    {
        name: 'Center Profile',
        orientation: 'portrait',
        categories: ['Creative', 'Personal'],
        layout_json: {
            portrait: {
                canvas: { width: 320, height: 480, background: T('BG') },
                layers: [
                    { id: 'bg-rect', type: 'shape', shape: 'rect', name: 'Header BG', visible: true, x: 0, y: 0, width: 320, height: 160, style: { fill: T('PRIMARY'), borderRadius: 0 } },
                    { id: 'avatar', type: 'image', name: 'Avatar', visible: true, src: 'avatar', x: 110, y: 110, width: 100, height: 100, borderRadius: 50 },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 220, width: 320, style: { fontSize: 24, fontWeight: 'bold', color: T('TEXT_PRIMARY'), textAlign: 'center', fontFamily: 'Inter' } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 0, y: 250, width: 320, style: { fontSize: 14, fontWeight: 'normal', color: T('TEXT_SECONDARY'), textAlign: 'center', fontFamily: 'Inter' } },
                    { id: 'links', type: 'link_group', name: 'Social Links', visible: true, x: 85, y: 300, iconSize: 32, gap: 15, layout: 'horizontal', iconColor: T('ICON') },
                    { id: 'qr', type: 'qr', name: 'QR Code', visible: true, x: 120, y: 380, width: 80, height: 80 }
                ]
            }
        }
    },
    {
        name: 'Gradient Header',
        orientation: 'landscape',
        categories: ['Professional', 'Corporate'],
        layout_json: {
            landscape: {
                canvas: { width: 400, height: 240, background: T('BG') },
                layers: [
                    { id: 'header', type: 'shape', shape: 'rect', name: 'Banner', visible: true, x: 0, y: 0, width: 400, height: 15, style: { fill: T('PRIMARY') } },
                    { id: 'logo', type: 'image', name: 'Logo', visible: true, src: 'logo', x: 25, y: 35, width: 60, height: 60 },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 100, y: 40, style: { fontSize: 22, fontWeight: 'bold', color: T('TEXT_PRIMARY') } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 100, y: 65, style: { fontSize: 12, color: T('TEXT_SECONDARY') } },
                    { id: 'email', type: 'contact_row', name: 'Email', field: 'email', visible: true, x: 100, y: 110, style: { fontSize: 12, color: T('TEXT_PRIMARY'), iconSize: 16, iconColor: T('ICON'), gap: 8 } },
                    { id: 'phone', type: 'contact_row', name: 'Phone', field: 'phone', visible: true, x: 100, y: 135, style: { fontSize: 12, color: T('TEXT_PRIMARY'), iconSize: 16, iconColor: T('ICON'), gap: 8 } },
                    { id: 'links', type: 'link_group', name: 'Links', visible: true, x: 25, y: 180, iconSize: 24, gap: 12, layout: 'horizontal', iconColor: T('ICON') }
                ]
            }
        }
    },
    {
        name: 'Minimal Text',
        orientation: 'portrait',
        categories: ['Minimal'],
        layout_json: {
            portrait: {
                canvas: { width: 320, height: 480, background: T('BG') },
                layers: [
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 30, y: 60, style: { fontSize: 32, fontWeight: 'bold', color: T('TEXT_PRIMARY') } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 30, y: 100, style: { fontSize: 16, color: T('TEXT_SECONDARY') } },
                    { id: 'div', type: 'divider', name: 'Divider', visible: true, x: 30, y: 140, width: 260, height: 1, style: { color: T('BORDER') } },
                    { id: 'bio', type: 'text', name: 'Bio', visible: true, x: 30, y: 160, width: 260, style: { fontSize: 12, color: T('TEXT_SECONDARY'), lineHeight: 1.5 }, customValue: 'Multidisciplinary designer focused on crafting premium digital experiences.' },
                    { id: 'email', type: 'contact_row', name: 'Email', field: 'email', visible: true, x: 30, y: 240, style: { fontSize: 14, color: T('TEXT_PRIMARY'), iconSize: 20, iconColor: T('ICON'), gap: 10 } },
                    { id: 'website', type: 'contact_row', name: 'Web', field: 'website', visible: true, x: 30, y: 275, style: { fontSize: 14, color: T('TEXT_PRIMARY'), iconSize: 20, iconColor: T('ICON'), gap: 10 } },
                    { id: 'links', type: 'link_group', name: 'Social', visible: true, x: 30, y: 400, iconSize: 28, gap: 20, layout: 'horizontal', iconColor: T('ICON') }
                ]
            }
        }
    },
    {
        name: 'Split Vertical',
        orientation: 'landscape',
        categories: ['Corporate'],
        layout_json: {
            landscape: {
                canvas: { width: 400, height: 240, background: T('BG') },
                layers: [
                    { id: 'side', type: 'shape', shape: 'rect', name: 'Side Bar', visible: true, x: 0, y: 0, width: 140, height: 240, style: { fill: T('PRIMARY') } },
                    { id: 'avatar', type: 'image', name: 'Avatar', visible: true, src: 'avatar', x: 35, y: 50, width: 70, height: 70, borderRadius: 35 },
                    { id: 'name-white', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 135, width: 140, style: { fontSize: 16, fontWeight: 'bold', color: '#ffffff', textAlign: 'center' } },
                    { id: 'comp', type: 'text', name: 'Company', visible: true, field: 'company', x: 160, y: 40, style: { fontSize: 18, fontWeight: 'bold', color: T('TEXT_PRIMARY') } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 160, y: 65, style: { fontSize: 12, color: T('TEXT_SECONDARY') } },
                    { id: 'email', type: 'contact_row', name: 'Email', field: 'email', visible: true, x: 160, y: 110, style: { fontSize: 12, color: T('TEXT_PRIMARY'), iconSize: 18, iconColor: T('ICON'), gap: 8 } },
                    { id: 'links', type: 'link_group', name: 'Social', visible: true, x: 160, y: 180, iconSize: 24, gap: 12, layout: 'horizontal', iconColor: T('ICON') }
                ]
            }
        }
    },
    {
        name: 'Horizontal Classic',
        orientation: 'landscape',
        categories: ['Professional'],
        layout_json: {
            landscape: {
                canvas: { width: 400, height: 220, background: T('BG') },
                layers: [
                    { id: 'logo', type: 'image', name: 'Logo', visible: true, src: 'logo', x: 30, y: 70, width: 80, height: 80 },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 140, y: 70, style: { fontSize: 24, fontWeight: 'bold', color: T('TEXT_PRIMARY') } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 140, y: 100, style: { fontSize: 14, color: T('TEXT_SECONDARY') } },
                    { id: 'phone', type: 'contact_row', name: 'Phone', field: 'phone', visible: true, x: 140, y: 135, style: { fontSize: 12, color: T('TEXT_PRIMARY'), iconSize: 16, iconColor: T('ICON'), gap: 8 } },
                    { id: 'qr', type: 'qr', name: 'QR', visible: true, x: 310, y: 70, width: 60, height: 60 }
                ]
            }
        }
    },
    {
        name: 'Contact Card',
        orientation: 'portrait',
        categories: ['Professional'],
        layout_json: {
            portrait: {
                canvas: { width: 320, height: 480, background: T('BG') },
                layers: [
                    { id: 'header-bg', type: 'shape', shape: 'rect', name: 'Top', visible: true, x: 0, y: 0, width: 320, height: 80, style: { fill: T('PRIMARY') } },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 100, width: 320, style: { fontSize: 28, fontWeight: 'bold', color: T('TEXT_PRIMARY'), textAlign: 'center' } },
                    { id: 'qr', type: 'qr', name: 'Large QR', visible: true, x: 80, y: 150, width: 160, height: 160 },
                    { id: 'email', type: 'contact_row', name: 'Email', field: 'email', visible: true, x: 40, y: 340, style: { fontSize: 14, color: T('TEXT_PRIMARY'), iconSize: 20, iconColor: T('ICON'), gap: 10 } },
                    { id: 'phone', type: 'contact_row', name: 'Phone', field: 'phone', visible: true, x: 40, y: 380, style: { fontSize: 14, color: T('TEXT_PRIMARY'), iconSize: 20, iconColor: T('ICON'), gap: 10 } },
                    { id: 'links', type: 'link_group', name: 'Social', visible: true, x: 0, y: 430, width: 320, iconSize: 24, gap: 20, layout: 'horizontal', iconColor: T('ICON') }
                ]
            }
        }
    },
    {
        name: 'Creator Links',
        orientation: 'portrait',
        categories: ['Creative'],
        layout_json: {
            portrait: {
                canvas: { width: 320, height: 520, background: T('BG') },
                layers: [
                    { id: 'avatar', type: 'image', name: 'Avatar', visible: true, src: 'avatar', x: 100, y: 40, width: 120, height: 120, borderRadius: 60 },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 0, y: 175, width: 320, style: { fontSize: 24, fontWeight: 'bold', color: T('TEXT_PRIMARY'), textAlign: 'center' } },
                    { id: 'bio', type: 'text', name: 'Bio', visible: true, x: 40, y: 210, width: 240, style: { fontSize: 12, color: T('TEXT_SECONDARY'), textAlign: 'center' }, customValue: 'Digital creator & developer building the future of connection.' },
                    { id: 'links', type: 'link_group', name: 'Primary Links', visible: true, x: 60, y: 260, iconSize: 40, gap: 25, layout: 'horizontal', iconColor: T('ICON') },
                    { id: 'links2', type: 'link_group', name: 'Secondary Links', visible: true, x: 60, y: 320, iconSize: 40, gap: 25, layout: 'horizontal', iconColor: T('ICON') },
                    { id: 'qr', type: 'qr', name: 'QR', visible: true, x: 130, y: 400, width: 60, height: 60 }
                ]
            }
        }
    },
    {
        name: 'Brand Profile',
        orientation: 'landscape',
        categories: ['Corporate'],
        layout_json: {
            landscape: {
                canvas: { width: 400, height: 240, background: T('BG') },
                layers: [
                    { id: 'top', type: 'shape', shape: 'rect', name: 'Left Bar', visible: true, x: 0, y: 0, width: 10, height: 240, style: { fill: T('PRIMARY') } },
                    { id: 'logo', type: 'image', name: 'Logo', visible: true, src: 'logo', x: 40, y: 40, width: 100, height: 40 },
                    { id: 'div', type: 'divider', name: 'Div', visible: true, x: 40, y: 95, width: 320, height: 1, style: { color: T('BORDER') } },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', x: 40, y: 115, style: { fontSize: 20, fontWeight: 'bold', color: T('TEXT_PRIMARY') } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', x: 40, y: 140, style: { fontSize: 12, color: T('TEXT_SECONDARY') } },
                    { id: 'email', type: 'contact_row', name: 'Email', field: 'email', visible: true, x: 40, y: 180, style: { fontSize: 12, color: T('TEXT_PRIMARY'), iconSize: 18, iconColor: T('ICON'), gap: 8 } },
                    { id: 'links', type: 'link_group', name: 'Social', visible: true, x: 260, y: 180, iconSize: 24, gap: 12, layout: 'horizontal', iconColor: T('ICON') }
                ]
            }
        }
    }
];

async function seedPremium() {
    const client = await pool.connect();
    try {
        console.log('🚀 Starting Premium Template Seed...');

        // Get the first palette to use as default pairing
        const paletteRes = await client.query('SELECT id, name FROM palettes ORDER BY id LIMIT 1');
        if (paletteRes.rows.length === 0) {
            throw new Error('No palettes found. Please seed palettes first (seed-architecture-b.mjs).');
        }
        const defaultPaletteId = paletteRes.rows[0].id;
        const defaultPaletteName = paletteRes.rows[0].name;

        for (const layout of PREMIUM_LAYOUTS) {
            console.log(`\n📦 Processing: ${layout.name}...`);

            // 1. Create Layout
            const layoutRes = await client.query(
                `INSERT INTO layouts (name, orientation, layout_json, is_active) VALUES ($1, $2, $3, true) RETURNING id`,
                [layout.name, layout.orientation, JSON.stringify(layout.layout_json)]
            );
            const layoutId = layoutRes.rows[0].id;
            console.log(`   ✅ Layout created (ID: ${layoutId})`);

            // 2. Create Template Pairing
            const slug = layout.name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, categories, is_active) 
                 VALUES ($1, $2, $3, $4, $5, $6, true)`,
                [
                    `${layout.name} (Premium)`,
                    slug,
                    layoutId,
                    defaultPaletteId,
                    layout.orientation,
                    JSON.stringify(layout.categories || [])
                ]
            );
            console.log(`   ✅ Template pairing created with palette "${defaultPaletteName}"`);
        }

        console.log('\n✨ Premium Seeding Complete! 8 templates added.');
    } catch (err) {
        console.error('\n❌ Seed failed:', err.message);
    } finally {
        client.release();
        await pool.end();
    }
}

seedPremium();
