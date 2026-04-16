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

async function setup() {
    const client = await pool.connect();
    try {
        console.log('🚀 Starting Architecture B Setup...');

        // Enable UUID extension
        await client.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');

        // 1. layouts Table
        console.log('Creating "layouts" table...');
        await client.query(`
            CREATE TABLE IF NOT EXISTS layouts (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                name TEXT NOT NULL,
                version INTEGER DEFAULT 1,
                orientation TEXT NOT NULL CHECK (orientation IN ('horizontal', 'vertical')),
                layout_json JSONB NOT NULL,
                preview_image_url TEXT,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        // 2. palettes Table
        console.log('Creating "palettes" table...');
        await client.query(`
            CREATE TABLE IF NOT EXISTS palettes (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                name TEXT NOT NULL,
                version INTEGER DEFAULT 1,
                palette_json JSONB NOT NULL,
                preview_color TEXT,
                mood_tag TEXT,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        // 3. templates Table
        console.log('Creating "templates" table...');
        await client.query(`
            CREATE TABLE IF NOT EXISTS templates (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                name TEXT NOT NULL,
                slug TEXT UNIQUE,
                layout_id UUID REFERENCES layouts(id) ON DELETE RESTRICT,
                palette_id UUID REFERENCES palettes(id) ON DELETE RESTRICT,
                orientation TEXT NOT NULL,
                categories JSONB DEFAULT '[]',
                preview_image_url TEXT,
                is_active BOOLEAN DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()
            );
        `);

        // Add indexes for templates
        await client.query('CREATE INDEX IF NOT EXISTS idx_templates_layout_id ON templates(layout_id);');
        await client.query('CREATE INDEX IF NOT EXISTS idx_templates_palette_id ON templates(palette_id);');

        // 4. Modify Bcard Table
        console.log('Modifying "Bcard" table...');
        await client.query(`
            ALTER TABLE "Bcard" 
            ADD COLUMN IF NOT EXISTS template_id UUID REFERENCES templates(id) ON DELETE SET NULL;
        `);

        console.log('✅ Architecture B Setup Complete!');
    } catch (err) {
        console.error('❌ Setup failed:', err);
    } finally {
        client.release();
        await pool.end();
    }
}

setup();
