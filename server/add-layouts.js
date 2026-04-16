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

const EXTRA_LAYOUTS = [
    {
        name: 'Elegant Stack',
        orientation: 'horizontal',
        layout_json: {
            canvas: { width: 400, height: 240, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'bg-accent', type: 'shape', shape: 'rect', name: 'Background Accent', visible: true, position: { desktop: { x: 50, y: 0 } }, width: { desktop: 50 }, height: { desktop: 100 }, style: { backgroundColor: T('SECONDARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 0.5 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 10, y: 25 } }, size: { desktop: 28 }, style: { fontFamily: 'Montserrat', fontWeight: 700, color: T('TEXT_PRIMARY'), letterSpacing: 2, textAlign: 'left' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 10, y: 45 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('PRIMARY'), letterSpacing: 3, textAlign: 'left' } },
                { id: 'divider', type: 'shape', shape: 'rect', name: 'Divider', visible: true, position: { desktop: { x: 10, y: 60 } }, width: { desktop: 15 }, height: { desktop: 1 }, style: { backgroundColor: T('PRIMARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 10, y: 70 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 1, textAlign: 'left' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 10, y: 80 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 1, textAlign: 'left' } },
            ]
        }
    },
    {
        name: 'Modern Split Vertical',
        orientation: 'vertical',
        layout_json: {
            canvas: { width: 320, height: 500, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'top-block', type: 'shape', shape: 'rect', name: 'Top Block', visible: true, position: { desktop: { x: 0, y: 0 } }, width: { desktop: 100 }, height: { desktop: 50 }, style: { backgroundColor: T('SECONDARY'), borderRadius: 0, borderWidth: 0, borderColor: T('BORDER'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 20 } }, size: { desktop: 28 }, style: { fontFamily: 'Playfair Display', fontWeight: 800, color: T('PRIMARY'), letterSpacing: -1, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 0, y: 35 } }, size: { desktop: 12 }, style: { fontFamily: 'Inter', fontWeight: 600, color: T('TEXT_PRIMARY'), letterSpacing: 2, textAlign: 'center' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 65 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'phone', type: 'text', name: 'Phone', visible: true, field: 'phone', position: { desktop: { x: 0, y: 75 } }, size: { desktop: 11 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_SECONDARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        }
    },
    {
        name: 'Minimal Bordered',
        orientation: 'horizontal',
        layout_json: {
            canvas: { width: 400, height: 240, background: T('BG'), showGrid: false, gridSize: 10, snapToGrid: true },
            layers: [
                { id: 'border-frame', type: 'shape', shape: 'rect', name: 'Border Frame', visible: true, position: { desktop: { x: 4, y: 6.6 } }, width: { desktop: 92 }, height: { desktop: 86 }, style: { backgroundColor: 'transparent', borderRadius: 0, borderWidth: 2, borderColor: T('PRIMARY'), opacity: 1 } },
                { id: 'name', type: 'text', name: 'Name', visible: true, field: 'name', position: { desktop: { x: 0, y: 30 } }, size: { desktop: 24 }, style: { fontFamily: 'Inter', fontWeight: 900, color: T('TEXT_PRIMARY'), letterSpacing: 0, textAlign: 'center' } },
                { id: 'title', type: 'text', name: 'Title', visible: true, field: 'title', position: { desktop: { x: 0, y: 48 } }, size: { desktop: 10 }, style: { fontFamily: 'Inter', fontWeight: 500, color: T('TEXT_SECONDARY'), letterSpacing: 2, textAlign: 'center' } },
                { id: 'email', type: 'text', name: 'Email', visible: true, field: 'email', position: { desktop: { x: 0, y: 68 } }, size: { desktop: 9 }, style: { fontFamily: 'Inter', fontWeight: 400, color: T('TEXT_PRIMARY'), letterSpacing: 0, textAlign: 'center' } },
            ]
        }
    }
];

async function run() {
    const client = await pool.connect();
    try {
        console.log('📐 Adding new Layouts...');
        for (const l of EXTRA_LAYOUTS) {
            await client.query(
                `INSERT INTO layouts (name, orientation, layout_json, is_active) VALUES ($1, $2, $3, true)`,
                [l.name, l.orientation, JSON.stringify(l.layout_json)]
            );
            console.log(`  ✅ Layout: ${l.name}`);
        }
        console.log('🎉 Done adding layouts!');
    } catch (e) {
        console.error(e);
    } finally {
        client.release();
        pool.end();
    }
}

run();
