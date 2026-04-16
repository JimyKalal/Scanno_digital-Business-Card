import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: 'postgres123',
});

async function run() {
    const client = await pool.connect();
    try {
        const palettes = await client.query('SELECT * FROM palettes');
        console.log('Palettes in DB:', palettes.rows.length);
        console.log('Sample Palette:', palettes.rows[0]);
    } catch (e) {
        console.error(e);
    } finally {
        client.release();
        pool.end();
    }
}
run();
