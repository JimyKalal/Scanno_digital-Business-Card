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

async function migrate() {
    const client = await pool.connect();
    try {
        console.log('🚀 Starting Schema Migration (Refining Bcard & Templates)...');

        // 1. Update layouts table
        console.log('Adding "slug" and "sort_order" to "layouts"...');
        await client.query(`
            ALTER TABLE layouts 
            ADD COLUMN IF NOT EXISTS slug TEXT,
            ADD COLUMN IF NOT EXISTS sort_order INTEGER DEFAULT 0;
        `);

        // 2. Update templates table
        console.log('Adding "layout_overrides" to "templates"...');
        await client.query(`
            ALTER TABLE templates 
            ADD COLUMN IF NOT EXISTS layout_overrides JSONB DEFAULT NULL;
        `);

        // 2. Update Bcard table
        console.log('Refining "Bcard" table...');

        // Add new columns
        await client.query(`
            ALTER TABLE "Bcard" 
            ADD COLUMN IF NOT EXISTS template_id UUID REFERENCES templates(id) ON DELETE SET NULL,
            ADD COLUMN IF NOT EXISTS social_links JSONB DEFAULT '[]',
            ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT now();
        `);

        // Remove old individual columns if they exist
        await client.query(`
            ALTER TABLE "Bcard" DROP COLUMN IF EXISTS linkedin;
            ALTER TABLE "Bcard" DROP COLUMN IF EXISTS instagram;
            ALTER TABLE "Bcard" DROP COLUMN IF EXISTS twitter;
        `);

        console.log('✅ Migration successful!');
    } catch (err) {
        console.error('❌ Migration failed:', err);
    } finally {
        client.release();
        await pool.end();
    }
}

migrate();
