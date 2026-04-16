import pool from '../config/db.js';

export const getPalettes = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM palettes WHERE is_active = true ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch palettes' });
    }
};

export const createPalette = async (req, res) => {
    const { name, palette_json, preview_color, mood_tag, compatible_categories } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO palettes (name, palette_json, preview_color, mood_tag, compatible_categories) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [name, JSON.stringify(palette_json), preview_color, mood_tag, JSON.stringify(compatible_categories || [])]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create palette' });
    }
};
