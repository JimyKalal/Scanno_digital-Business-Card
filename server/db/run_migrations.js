import { runMigrations } from './setup.js';

async function execute() {
    try {
        await runMigrations();
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

execute();
