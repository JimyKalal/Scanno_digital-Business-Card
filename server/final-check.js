import pool from './config/db.js';

async function check() {
    try {
        const [l, p, t] = await Promise.all([
            pool.query('SELECT count(*) FROM layouts'),
            pool.query('SELECT count(*) FROM palettes'),
            pool.query('SELECT count(*) FROM templates')
        ]);
        console.log(`Layouts: ${l.rows[0].count}`);
        console.log(`Palettes: ${p.rows[0].count}`);
        console.log(`Templates: ${t.rows[0].count}`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

check();
