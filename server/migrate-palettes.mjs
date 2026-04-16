import pool from './config/db.js';

async function migrate() {
    console.log('⏳ Starting palette migration...');
    const client = await pool.connect();
    try {
        const res = await client.query('SELECT id, name, palette_json FROM palettes');
        console.log(`🔍 Found ${res.rows.length} palettes to check.`);

        for (const row of res.rows) {
            const p = row.palette_json;
            let updated = false;

            const rules = {
                TEXT_SUB: p.TEXT_SECONDARY || p.TEXT_PRIMARY || '#666666',
                TEXT_ON_ACCENT: '#ffffff',
                TEXT_ON_ACCENT_SUB: p.SECONDARY || '#f0f0f0',
                TEXT_ON_ACCENT_SUBTLE: 'rgba(255,255,255,0.2)',
                ACCENT_SUBTLE: p.ACCENT ? `${p.ACCENT}1a` : 'rgba(0,0,0,0.1)'
            };

            for (const [key, fallback] of Object.entries(rules)) {
                if (!p[key]) {
                    p[key] = fallback;
                    updated = true;
                }
            }

            if (updated) {
                await client.query(
                    'UPDATE palettes SET palette_json = $1 WHERE id = $2',
                    [JSON.stringify(p), row.id]
                );
                console.log(`✅ Updated palette: ${row.name}`);
            } else {
                console.log(`ℹ️ Palette already up to date: ${row.name}`);
            }
        }
    } catch (err) {
        console.error('❌ Migration failed:', err);
    } finally {
        client.release();
        await pool.end();
        console.log('🏁 Migration process finished.');
    }
}

migrate();
