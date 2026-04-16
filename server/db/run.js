import { runMigrations } from './setup.js';
runMigrations().then(() => {
    console.log('Migrations successful');
    process.exit(0);
}).catch(err => {
    console.error('Migration failed:', err);
    process.exit(1);
});
