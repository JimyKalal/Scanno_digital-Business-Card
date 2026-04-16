import pool from '../config/db.js';

const CARD_DIMENSIONS = { width: 340, height: 200 };
const SAFE_AREA = { minX: 8, minY: 8, maxX: 332, maxY: 192 };

function rotateLayer(layer) {
    const x_old = layer.x || 0;
    const y_old = layer.y || 0;
    const w_old = layer.width || layer.w || 0;
    const h_old = layer.height || layer.h || 0;

    const nl = { ...layer };
    
    // 90° Rotation Transform:
    // x_new = y_old
    // y_new = 340 - x_old - w_old
    nl.x = y_old;
    nl.y = CARD_DIMENSIONS.width - x_old - w_old;
    
    // Swap width and height if they were definitely set
    if (layer.width !== undefined || layer.w !== undefined) {
        nl.width = h_old;
        nl.height = w_old;
    }

    // Standardize to width/height, remove w/h
    delete nl.w;
    delete nl.h;

    return nl;
}

function validateAndBuffer(layer) {
    // Force bounds within 340x200
    const w = layer.width || 0;
    const h = layer.height || 0;

    if (layer.x < 0) layer.x = 0;
    if (layer.y < 0) layer.y = 0;
    if (layer.x + w > CARD_DIMENSIONS.width) layer.x = CARD_DIMENSIONS.width - w;
    if (layer.y + h > CARD_DIMENSIONS.height) layer.y = CARD_DIMENSIONS.height - h;

    return layer;
}

async function normalize() {
    console.log('🚀 Starting Landscape Normalization...');
    const client = await pool.connect();

    try {
        // 1. Normalize Layouts
        console.log('--- Processing Layouts ---');
        const { rows: layouts } = await client.query('SELECT * FROM layouts');
        
        for (const layout of layouts) {
            let lj = layout.layout_json;
            let needsUpdate = false;
            let newLj = {};

            // If it's the old nested structure { portrait, landscape }, flatten to landscape
            if (lj.portrait || lj.landscape) {
                console.log(`  > Flattening nested structure for: ${layout.name}`);
                const source = lj.portrait || lj.landscape || lj.front || lj;
                newLj = {
                    canvas: source.canvas,
                    layers: source.layers
                };
                needsUpdate = true;
            } else {
                newLj = { ...lj };
            }

            // Check if rotation is needed
            if (newLj.canvas?.width === 200 && newLj.canvas?.height === 340) {
                console.log(`  > Rotating Vertical -> Landscape: ${layout.name}`);
                newLj.canvas = { width: 340, height: 200 };
                newLj.layers = newLj.layers.map(l => validateAndBuffer(rotateLayer(l)));
                needsUpdate = true;
            } else {
                // Even if not rotating, ensure standard dimensions and versioning
                if (newLj.canvas) {
                    newLj.canvas = { width: 340, height: 200 };
                    newLj.layers = newLj.layers.map(l => validateAndBuffer(l));
                    needsUpdate = true;
                }
            }

            newLj.version = 1;

            if (needsUpdate) {
                await client.query(
                    'UPDATE layouts SET layout_json = $1, orientation = $2, version = $3 WHERE id = $4',
                    [JSON.stringify(newLj), 'landscape', 1, layout.id]
                );
            }
        }

        // 2. Normalize Templates (Orientation field)
        console.log('--- Processing Templates ---');
        await client.query("UPDATE templates SET orientation = 'landscape'");

        // 3. Normalize Bcard Snapshots
        console.log('--- Processing Bcard Snapshots ---');
        const { rows: bcards } = await client.query('SELECT * FROM "Bcard"');
        for (const bcard of bcards) {
            if (bcard.layout_snapshot) {
                let snap = bcard.layout_snapshot;
                if (snap.canvas?.width === 200) {
                    snap.canvas = { width: 340, height: 200 };
                    snap.layers = (snap.layers || []).map(l => validateAndBuffer(rotateLayer(l)));
                    await client.query('UPDATE "Bcard" SET layout_snapshot = $1 WHERE id = $2', [JSON.stringify(snap), bcard.id]);
                }
            }
        }

        console.log('✅ Normalization Complete!');
    } catch (err) {
        console.error('❌ Normalization failed:', err);
    } finally {
        client.release();
        process.exit();
    }
}

normalize();
