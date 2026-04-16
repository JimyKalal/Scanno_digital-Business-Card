import { runMigrations } from './db/setup.js';

async function migrate() {
    try {
        await runMigrations();
        console.log('🏁 Migration finished successfully');
        process.exit(0);
    } catch (err) {
        console.error('❌ Migration failed:', err);
        process.exit(1);
    }
}

migrate();
