import pool from '../config/db.js';

export const getLayouts = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM layouts WHERE is_active = true ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch layouts' });
    }
};

export const createLayout = async (req, res) => {
    const { name, orientation, layout_json, preview_image_url, layout_category } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO layouts (name, orientation, layout_json, preview_image_url, layout_category) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [name || null, orientation || null, layout_json ? JSON.stringify(layout_json) : null, preview_image_url || null, layout_category || 'general']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create layout' });
    }
};

export const updateLayout = async (req, res) => {
    const { id } = req.params;
    const { name, layout_json, preview_image_url } = req.body;
    try {
        const result = await pool.query(
            `UPDATE layouts SET
                name = COALESCE($1, name),
                layout_json = COALESCE($2, layout_json),
                preview_image_url = COALESCE($3, preview_image_url),
                updated_at = now()
             WHERE id::text = $4 RETURNING *`,
            [name || null, layout_json ? JSON.stringify(layout_json) : null, preview_image_url || null, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Layout not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update layout' });
    }
};
