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

async function updateSchema() {
    const client = await pool.connect();
    try {
        console.log('🚀 Updating layouts schema...');

        // Add new columns
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;`);
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS sort_order INTEGER;`);
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS version TEXT;`);
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS description TEXT;`);
        await client.query(`ALTER TABLE layouts ADD COLUMN IF NOT EXISTS orientation_support JSONB;`);

        // Handle ID type change
        console.log('🔄 Changing ID types to TEXT...');

        // 1. Drop constraints that depend on the UUID type
        await client.query(`ALTER TABLE templates DROP CONSTRAINT IF EXISTS templates_layout_id_fkey;`);

        // 2. Alter column types
        await client.query(`ALTER TABLE layouts ALTER COLUMN id TYPE TEXT;`);
        await client.query(`ALTER TABLE templates ALTER COLUMN layout_id TYPE TEXT;`);

        // 3. Re-add foreign key constraint
        await client.query(`ALTER TABLE templates ADD CONSTRAINT templates_layout_id_fkey FOREIGN KEY (layout_id) REFERENCES layouts(id);`);

        console.log('✅ Schema updated successfully!');
    } catch (err) {
        console.error('❌ Schema update failed:', err);
    } finally {
        client.release();
        await pool.end();
    }
}

updateSchema();
