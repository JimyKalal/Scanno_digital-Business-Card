import pool from '../config/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function runMigrations() {
    console.log('⏳ Connecting to database...');
    const client = await pool.connect();
    console.log('📡 Database connected, running migrations...');
    try {
        // ─── TABLE CREATION (Ensure schema is up to date) ─────────────────────────
        await client.query(`
            CREATE TABLE IF NOT EXISTS layouts (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL,
                slug TEXT,
                family VARCHAR(60) DEFAULT 'general',
                sort_order INTEGER DEFAULT 0,
                version INTEGER DEFAULT 1,
                layout_category VARCHAR(60) DEFAULT 'standard_split',
                orientation TEXT NOT NULL,
                layout_json JSONB NOT NULL,
                preview_image_url TEXT,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS palettes (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL,
                version INTEGER DEFAULT 1,
                palette_json JSONB NOT NULL,
                preview_color TEXT,
                mood_tag TEXT,
                compatible_families TEXT[] DEFAULT '{}',
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS templates (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL,
                slug TEXT UNIQUE NOT NULL,
                layout_id UUID REFERENCES layouts(id),
                palette_id UUID REFERENCES palettes(id),
                orientation TEXT NOT NULL,
                categories JSONB DEFAULT '[]',
                persona VARCHAR(60) DEFAULT 'general',
                mood VARCHAR(60) DEFAULT 'professional',
                preview_image_url TEXT,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        await client.query(`
            CREATE TABLE IF NOT EXISTS "Bcard" (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT,
                template_id UUID REFERENCES templates(id) ON DELETE SET NULL,
                template_data JSONB,
                layout_snapshot JSONB,
                palette_snapshot JSONB,
                social_links JSONB DEFAULT '[]',
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        // ─── SCHEMA EVOLUTION (Add columns to existing tables if they don't exist) ───
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS family VARCHAR(60) DEFAULT 'general';`);
        await client.query(`ALTER TABLE palettes ADD COLUMN IF NOT EXISTS compatible_families TEXT[] DEFAULT '{}';`);
        await client.query(`ALTER TABLE "Bcard" ADD COLUMN IF NOT EXISTS layout_snapshot JSONB;`);
        await client.query(`ALTER TABLE "Bcard" ADD COLUMN IF NOT EXISTS palette_snapshot JSONB;`);

        // ─── FRESH WIPE (To avoid duplicate/extra layouts) ───────────────────────
        console.log('🧹 Wiping legacy data for fresh seed...');
        await client.query(`DELETE FROM templates;`);
        await client.query(`DELETE FROM layouts;`);
        await client.query(`DELETE FROM palettes;`);

        // ─── SEED PALETTES ───────────────────────────────────────────────────────
        console.log('🎨 Seeding V2 Palettes...');
        const palettesPath = path.join(__dirname, '../data/palettes_v2.json');
        const { palettes: seedPalettes } = JSON.parse(fs.readFileSync(palettesPath, 'utf8'));

        const pMap = {};
        for (const p of seedPalettes) {
            const res = await client.query(
                `INSERT INTO palettes (name, palette_json, preview_color, mood_tag, compatible_families, is_active) 
                 VALUES ($1, $2, $3, $4, $5, true) RETURNING id`,
                [p.name, JSON.stringify(p.layers ? { colors: p.colors, layers: p.layers } : p.palette_json), p.colors?.accent || '#333', p.mood_tag || 'professional', p.compatible_families || []]
            );
            pMap[p.name] = res.rows[0].id;
        }

        // ─── SEED LAYOUTS ─────────────────────────────────────────────────────────
        console.log('📐 Seeding V2 Layouts...');
        const layoutsPath = path.join(__dirname, '../data/layouts_v2.json');
        const { layouts: seedLayouts } = JSON.parse(fs.readFileSync(layoutsPath, 'utf8'));

        for (const l of seedLayouts) {
            // Normalize: w/h/z -> width/height/z_index.
            const normalizedLayers = l.layers.map(layer => {
                const nl = { ...layer };
                if (layer.width !== undefined) nl.width = Number(layer.width);
                else if (layer.w !== undefined) nl.width = Number(layer.w);

                if (layer.height !== undefined) nl.height = Number(layer.height);
                else if (layer.h !== undefined) nl.height = Number(layer.h);

                if (layer.z_index !== undefined) nl.z_index = Number(layer.z_index);
                else if (layer.z !== undefined) nl.z_index = Number(layer.z);

                if (layer.x !== undefined) nl.x = Number(layer.x);
                if (layer.y !== undefined) nl.y = Number(layer.y);
                
                // Map types to renderer expectations
                if (layer.type === 'link_group')   nl.type = 'social_group';
                if (layer.type === 'socials')      nl.type = 'social_group';
                
                // Remove legacy keys
                delete nl.w; delete nl.h; delete nl.z;
                return nl;
            });

            const layoutJson = {
                family: l.family || 'general',
                landscape: {
                    canvas: { width: 340, height: 200 },
                    layers: normalizedLayers
                }
            };

            const res = await client.query(
                `INSERT INTO layouts (name, orientation, layout_json, family, layout_category, is_active) 
                 VALUES ($1, $2, $3, $4, $5, true) RETURNING id`,
                [l.name, 'landscape', JSON.stringify(layoutJson), l.family || 'general', l.family || 'general']
            );
            const layoutId = res.rows[0].id;

            // Template record (Auto-pick first matching palette or any palette)
            const firstPaletteId = Object.values(pMap)[0];
            const slug = l.name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Math.random().toString(36).substring(7);
            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, categories, persona, mood, is_active)
                 VALUES ($1, $2, $3, $4, 'landscape', $5, 'general', 'professional', true)`,
                [l.name, slug, layoutId, firstPaletteId, JSON.stringify(['Business'])]
            );
        }

        console.log('✅ Database setup complete (Clean 10-preset seed)');
    } catch (err) {
        console.error('❌ Migration failed:', err);
        throw err;
    } finally {
        client.release();
    }
}
