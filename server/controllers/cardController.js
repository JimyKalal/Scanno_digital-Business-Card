import pool from '../config/db.js';

export const createCard = async (req, res) => {
    const { name, template_id, layout_snapshot, palette_snapshot, template_data, social_links } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO "Bcard" (name, template_id, layout_snapshot, palette_snapshot, template_data, social_links, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
             RETURNING id`,
            [name, template_id, layout_snapshot, palette_snapshot, template_data, social_links || []]
        );
        res.status(201).json({ id: result.rows[0].id, message: 'Card created successfully' });
    } catch (err) {
        console.error('Error creating card:', err);
        res.status(500).json({ error: 'Failed to create card' });
    }
};

export const getUserCards = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM "Bcard" ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching cards:', err);
        res.status(500).json({ error: 'Failed to fetch cards' });
    }
};

export const getCardById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('SELECT * FROM "Bcard" WHERE id = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Card not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error fetching card:', err);
        res.status(500).json({ error: 'Failed to fetch card' });
    }
};
