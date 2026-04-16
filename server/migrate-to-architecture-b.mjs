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

// ─── Standard Token Set ──────────────────────────────────────────────────────
const STANDARD_TOKENS = ['BG', 'PRIMARY', 'SECONDARY', 'TEXT_PRIMARY', 'TEXT_SECONDARY', 'BORDER', 'ACCENT', 'ICON'];

// Helper to tokenize colors into strict 8-token architecture
function tokenizeTemplate(template) {
    const layout = JSON.parse(JSON.stringify(template));
    const palette = {};

    // Initialize palette with all tokens
    STANDARD_TOKENS.forEach(t => palette[t] = '#ffffff');

    // Simple mapping logic for migration
    const map = (color, token) => {
        if (!color) return undefined;
        palette[token] = color;
        return { token };
    };

    // 1. Map Canvas Background
    if (layout.canvas.background) {
        layout.canvas.background = map(layout.canvas.background, 'BG');
    }

    // 2. Map Layers (Heuristic Mapping)
    layout.layers.forEach(layer => {
        if (layer.type === 'text') {
            if (layer.field === 'name') {
                layer.style.color = map(layer.style.color, 'TEXT_PRIMARY');
            } else if (layer.field === 'title') {
                layer.style.color = map(layer.style.color, 'TEXT_SECONDARY');
            } else {
                layer.style.color = map(layer.style.color, 'TEXT_SECONDARY');
            }
        } else if (layer.type === 'shape') {
            if (layer.name?.toLowerCase().includes('bar') || layer.name?.toLowerCase().includes('accent')) {
                layer.style.backgroundColor = map(layer.style.backgroundColor, 'PRIMARY');
            } else if (layer.name?.toLowerCase().includes('divider') || layer.name?.toLowerCase().includes('line')) {
                layer.style.backgroundColor = map(layer.style.backgroundColor, 'BORDER');
                layer.style.borderColor = map(layer.style.borderColor, 'BORDER');
            } else {
                layer.style.backgroundColor = map(layer.style.backgroundColor, 'SECONDARY');
            }
        } else if (layer.type === 'image') {
            // Images don't have tokens usually, but might have border
            if (layer.borderColor) layer.borderColor = map(layer.borderColor, 'BORDER');
        }
    });

    return { layoutJson: layout, paletteJson: palette };
}

async function migrate() {
    const client = await pool.connect();
    try {
        console.log('🌱 Starting Migration...');

        const sourceTemplates = [
            {
                id: 'cybercore',
                name: 'Cyber Core',
                orientation: 'horizontal',
                categories: ['Modern', 'Dark'],
                canvas: { width: 400, height: 240, background: '#0a0a0c' },
                layers: [
                    { id: 'bg-acc', type: 'shape', shape: 'gradient', name: 'Glow', visible: true, position: { desktop: { x: -10, y: -10 } }, width: { desktop: 120 }, height: { desktop: 120 }, style: { gradient: 'radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.15) 0%, transparent 50%)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
                    { id: 'line-top', type: 'shape', shape: 'rect', name: 'Tech Bar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 2 }, style: { backgroundColor: '#06b6d4', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 8, y: 20 } }, size: { desktop: 24 }, style: { fontFamily: 'Montserrat', fontWeight: 900, color: '#ffffff', letterSpacing: 2, textAlign: 'left' } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 8, y: 38 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 700, color: '#06b6d4', letterSpacing: 4, textAlign: 'left' } },
                    { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 8, y: 55 } }, width: { desktop: 30 }, height: { desktop: 0.5 }, style: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
                ]
            },
            {
                id: 'luxury-gold',
                name: 'Luxury Gold',
                orientation: 'horizontal',
                categories: ['Elegant'],
                canvas: { width: 400, height: 240, background: '#111111' },
                layers: [
                    { id: 'gold-bar', type: 'shape', shape: 'rect', name: 'Accent', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 5 }, height: { desktop: 100 }, style: { backgroundColor: '#d4af37', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 15, y: 30 } }, size: { desktop: 28 }, style: { fontFamily: 'Playfair Display', fontWeight: 700, color: '#ffffff', letterSpacing: 1, textAlign: 'left' } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 15, y: 50 } }, size: { desktop: 10 }, style: { fontFamily: 'Montserrat', fontWeight: 400, color: '#d4af37', letterSpacing: 3, textAlign: 'left' } },
                ]
            },
            {
                id: 'v-clean-figma',
                name: 'Clean Designer',
                orientation: 'vertical',
                categories: ['Modern'],
                canvas: { width: 320, height: 500, background: '#ffffff' },
                layers: [
                    { id: 'top-bar', type: 'shape', shape: 'rect', name: 'Top Bar', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 15 }, style: { backgroundColor: '#000000', borderRadius: 0, borderWidth: 0, borderColor: '', opacity: 1 } },
                    { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 45 } }, size: { desktop: 28 }, style: { fontFamily: 'Poppins', fontWeight: 800, color: '#000000', letterSpacing: -1, textAlign: 'center' } },
                    { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 0, y: 52 } }, size: { desktop: 12 }, style: { fontFamily: 'Inter', fontWeight: 500, color: '#666666', letterSpacing: 0, textAlign: 'center' } },
                ]
            }
        ];

        for (const st of sourceTemplates) {
            console.log(`Migrating: ${st.name}...`);
            const { layoutJson, paletteJson } = tokenizeTemplate(st);

            // 1. Insert Layout
            const layoutResult = await client.query(
                `INSERT INTO layouts (name, orientation, layout_json) VALUES ($1, $2, $3) RETURNING id`,
                [`Layout: ${st.name}`, st.orientation, JSON.stringify(layoutJson)]
            );
            const layoutId = layoutResult.rows[0].id;

            // 2. Insert Palette
            const paletteResult = await client.query(
                `INSERT INTO palettes (name, palette_json, preview_color) VALUES ($1, $2, $3) RETURNING id`,
                [`Palette: ${st.name}`, JSON.stringify(paletteJson), paletteJson['COLOR_1'] || '#fff']
            );
            const paletteId = paletteResult.rows[0].id;

            // 3. Insert Template
            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, categories) 
                 VALUES ($1, $2, $3, $4, $5, $6)`,
                [st.name, st.id, layoutId, paletteId, st.orientation, JSON.stringify(st.categories)]
            );
        }

        console.log('✅ Migration Complete!');
    } catch (err) {
        console.error('❌ Migration failed:', err);
    } finally {
        client.release();
        await pool.end();
    }
}

migrate();
