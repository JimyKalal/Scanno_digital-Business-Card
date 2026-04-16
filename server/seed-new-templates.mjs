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

const newTemplates = [
    {
        id: 'geo-split',
        name: 'Geometric Split',
        orientation: 'horizontal',
        categories: ['Professional', 'Modern'],
        palette: {
            name: 'Palette: Geo Split',
            json: {
                BG: '#f8fafc',
                PRIMARY: '#0f172a',
                SECONDARY: '#3b82f6',
                TEXT_PRIMARY: '#0f172a',
                TEXT_SECONDARY: '#64748b',
                BORDER: '#e2e8f0',
                ACCENT: '#3b82f6',
                ICON: '#ffffff'
            }
        },
        layout: {
            name: 'Layout: Geometric Split',
            json: {
                id: 'tmpl-geo',
                name: 'Geometric Split',
                layout: 'horizontal',
                canvas: {
                    width: 560,
                    height: 320,
                    background: { token: 'BG' },
                    showGrid: true,
                    gridSize: 10,
                    snapToGrid: true
                },
                layers: [
                    // Left Dark Panel
                    {
                        id: 'l-panel',
                        type: 'shape',
                        name: 'Side Panel',
                        visible: true,
                        shape: 'rect',
                        position: { desktop: { x: 0, y: 0 } },
                        width: { desktop: 35 },
                        height: { desktop: 100 },
                        style: {
                            backgroundColor: { token: 'PRIMARY' },
                            borderRadius: 0,
                            borderWidth: 0,
                            borderColor: { token: 'BORDER' },
                            opacity: 1
                        }
                    },
                    // Avatar Area (Overlapping the split)
                    {
                        id: 'l-avatar',
                        type: 'image',
                        name: 'Profile Picture',
                        visible: true,
                        src: 'avatar',
                        position: { desktop: { x: 25, y: 15 } },
                        width: { desktop: 20 },
                        height: { desktop: 35 },
                        borderRadius: 9999,
                        objectFit: 'cover',
                        opacity: 1
                    },
                    // Name & Title (Right Side)
                    {
                        id: 'l-name',
                        type: 'text',
                        name: 'Full Name',
                        visible: true,
                        field: 'name',
                        position: { desktop: { x: 50, y: 20 } },
                        size: { desktop: 28 },
                        style: { fontFamily: 'Outfit', fontWeight: 800, color: { token: 'TEXT_PRIMARY' }, letterSpacing: -0.5, textAlign: 'left' }
                    },
                    {
                        id: 'l-title',
                        type: 'text',
                        name: 'Job Title',
                        visible: true,
                        field: 'title',
                        position: { desktop: { x: 50, y: 32 } },
                        size: { desktop: 13 },
                        style: { fontFamily: 'Inter', fontWeight: 500, color: { token: 'SECONDARY' }, letterSpacing: 1, textAlign: 'left' }
                    },
                    // Divider
                    {
                        id: 'l-div',
                        type: 'shape',
                        name: 'Divider',
                        visible: true,
                        shape: 'rect',
                        position: { desktop: { x: 50, y: 45 } },
                        width: { desktop: 40 },
                        height: { desktop: 0.5 },
                        style: { backgroundColor: { token: 'BORDER' }, borderRadius: 0, borderWidth: 0, borderColor: { token: 'BORDER' }, opacity: 1 }
                    },
                    // Company & Contact
                    {
                        id: 'l-company',
                        type: 'text',
                        name: 'Company',
                        visible: true,
                        field: 'company',
                        position: { desktop: { x: 50, y: 52 } },
                        size: { desktop: 12 },
                        style: { fontFamily: 'Inter', fontWeight: 700, color: { token: 'TEXT_PRIMARY' }, letterSpacing: 0, textAlign: 'left' }
                    },
                    {
                        id: 'l-email',
                        type: 'text',
                        name: 'Email',
                        visible: true,
                        field: 'email',
                        position: { desktop: { x: 50, y: 62 } },
                        size: { desktop: 11 },
                        style: { fontFamily: 'Inter', fontWeight: 400, color: { token: 'TEXT_SECONDARY' }, letterSpacing: 0, textAlign: 'left' }
                    },
                    {
                        id: 'l-phone',
                        type: 'text',
                        name: 'Phone',
                        visible: true,
                        field: 'phone',
                        position: { desktop: { x: 50, y: 70 } },
                        size: { desktop: 11 },
                        style: { fontFamily: 'Inter', fontWeight: 400, color: { token: 'TEXT_SECONDARY' }, letterSpacing: 0, textAlign: 'left' }
                    },
                    // Social Links (Left Side, Bottom)
                    {
                        id: 'l-links',
                        type: 'link_group',
                        name: 'Social Links',
                        visible: true,
                        position: { desktop: { x: 4, y: 70 } },
                        layout: 'vertical',
                        gap: 12,
                        iconSize: 14,
                        iconColor: { token: 'ICON' },
                        textColor: { token: 'ICON' },
                        fontSize: 9,
                        fontFamily: 'Inter',
                        maxLinks: 3
                    }
                ]
            }
        }
    }
];

async function seed() {
    const client = await pool.connect();
    try {
        console.log('🌱 Seeding Professional Templates...');
        for (const t of newTemplates) {
            // Check if exists
            const check = await client.query('SELECT id FROM templates WHERE slug = $1', [t.id]);
            if (check.rows.length > 0) {
                console.log(`Skipping ${t.name}, already exists.`);
                continue;
            }

            // 1. Layout
            const layoutResult = await client.query(
                `INSERT INTO layouts (name, orientation, layout_json) VALUES ($1, $2, $3) RETURNING id`,
                [t.layout.name, t.orientation, JSON.stringify(t.layout.json)]
            );
            const layoutId = layoutResult.rows[0].id;

            // 2. Palette
            const paletteResult = await client.query(
                `INSERT INTO palettes (name, palette_json, preview_color) VALUES ($1, $2, $3) RETURNING id`,
                [t.palette.name, JSON.stringify(t.palette.json), t.palette.json['PRIMARY']]
            );
            const paletteId = paletteResult.rows[0].id;

            // 3. Template
            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, categories) 
                 VALUES ($1, $2, $3, $4, $5, $6)`,
                [t.name, t.id, layoutId, paletteId, t.orientation, JSON.stringify(t.categories)]
            );
            console.log(`✅ Emplaced: ${t.name}`);
        }
        console.log('Done!');
    } catch (err) {
        console.error('❌ Seeding failed:', err);
    } finally {
        client.release();
        await pool.end();
    }
}

seed();
