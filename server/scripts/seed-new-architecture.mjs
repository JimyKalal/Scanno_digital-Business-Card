import fs from 'fs';
import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../.env') });

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres123',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'scanno_cards',
});

async function seed() {
    console.log('🌱 Seeding new architecture layouts and palettes...');
    const client = await pool.connect();
    try {
        const layoutsPath = path.join(__dirname, '../data/layouts_seed.json');
        const palettesPath = path.join(__dirname, '../data/palettes_seed.json');
        
        const layoutsArr = JSON.parse(fs.readFileSync(layoutsPath, 'utf8'));
        const palettesArr = JSON.parse(fs.readFileSync(palettesPath, 'utf8'));

        try { await client.query('DELETE FROM "Bcard"'); } catch(e) {}
        try { await client.query('DELETE FROM cards'); } catch(e) {}
        
        await client.query('DELETE FROM templates');
        await client.query('DELETE FROM layouts');
        await client.query('DELETE FROM palettes');
        
        // Ensure columns exist for Step 4
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS layout_category TEXT`);
        await client.query(`ALTER TABLE palettes ADD COLUMN IF NOT EXISTS compatible_categories JSONB`);
        await client.query(`ALTER TABLE "Bcard" ADD COLUMN IF NOT EXISTS layout_snapshot JSONB`);
        await client.query(`ALTER TABLE "Bcard" ADD COLUMN IF NOT EXISTS palette_snapshot JSONB`);
        await client.query(`ALTER TABLE templates ADD COLUMN IF NOT EXISTS persona TEXT`);
        await client.query(`ALTER TABLE templates ADD COLUMN IF NOT EXISTS mood TEXT`);

        const pMap = {};
        for (const p of palettesArr) {
            const res = await client.query(
                `INSERT INTO palettes (name, palette_json, preview_color, mood_tag, compatible_categories, is_active) VALUES ($1, $2, $3, $4, $5, true) RETURNING id`,
                [p.name, JSON.stringify(p), p.colors?.accent || '#000000', p.category || 'Professional', JSON.stringify(p.compatible_categories || [])]
            );
            pMap[p.id] = res.rows[0].id;
        }

        const lMap = {};
        for (const l of layoutsArr) {
            const layoutJson = { portrait: { canvas: l.canvas, layers: l.layers }, landscape: { canvas: l.canvas, layers: l.layers } };
            const res = await client.query(
                `INSERT INTO layouts (name, orientation, layout_category, layout_json, is_active) VALUES ($1, $2, $3, $4, true) RETURNING id`,
                [l.name, 'portrait', l.category || 'standard_split', JSON.stringify(layoutJson)]
            );
            lMap[l.id] = res.rows[0].id;
        }
        
        let tCount = 0;
        for (const l of layoutsArr) {
            const layoutId = lMap[l.id];
            
            const matchingPalette = palettesArr.find(p => p.compatible_categories.includes(l.category));
            const paletteId = matchingPalette ? pMap[matchingPalette.id] : Object.values(pMap)[0];
            
            const slug = l.name.toLowerCase().replace(/ /g, '-');
            await client.query(
                `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, categories, persona, mood, is_active) 
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)`,
                [l.name, slug, layoutId, paletteId, 'portrait', JSON.stringify([l.category]), 'Professional', matchingPalette ? matchingPalette.name : 'Unknown']
            );
            tCount++;
        }

        console.log(`✨ Seed complete! ${layoutsArr.length} layouts, ${palettesArr.length} palettes, ${tCount} templates.`);
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
    } finally {
        client.release();
        process.exit();
    }
}
seed();
