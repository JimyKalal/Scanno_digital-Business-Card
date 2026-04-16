import pool from './config/db.js';

async function verify() {
    const client = await pool.connect();
    try {
        const layouts = await client.query('SELECT name, layout_json FROM layouts');
        console.log(`Total Layouts: ${layouts.rows.length}`);
        
        layouts.rows.forEach(l => {
            const lj = l.layout_json;
            if (!lj || !lj.portrait) {
                console.log(`- ${l.name}: ❌ NO PORTRAIT DATA`);
                return;
            }
            const firstLayer = lj.portrait.layers[0];
            const hasLegacy = firstLayer.w !== undefined || firstLayer.h !== undefined || firstLayer.z !== undefined;
            const hasNew = firstLayer.width !== undefined || firstLayer.height !== undefined || firstLayer.z_index !== undefined;
            
            console.log(`- ${l.name}: legacy? ${hasLegacy}, new? ${hasNew}`);
            if (hasLegacy) {
                console.log('🚨 FAIL: Legacy w/h/z properties found!');
            }
        });

        const templateCount = await client.query('SELECT count(*) FROM templates');
        console.log(`Total Templates: ${templateCount.rows[0].count}`);

    } finally {
        client.release();
        process.exit(0);
    }
}

verify().catch(console.error);
