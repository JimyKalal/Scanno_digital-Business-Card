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

async function run() {
    const client = await pool.connect();
    try {
        console.log('Renaming layout_overrides to layout_json...');
        await client.query('ALTER TABLE templates RENAME COLUMN layout_overrides TO layout_json');
        console.log('✅ Done renaming layout_overrides!');
    } catch(e) {
        if (e.message.includes('column "layout_json" of relation "templates" already exists')) {
            console.log('✅ Already renamed!');
        } else {
            console.error('❌ Failed:', e.message);
        }
    } finally {
        client.release();
        process.exit(0);
    }
}
run();
