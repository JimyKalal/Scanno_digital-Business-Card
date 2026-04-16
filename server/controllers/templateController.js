import pool from '../config/db.js';

// ─── GET all templates ──────────────────────────────────────────────────────

export const getTemplates = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT t.id, t.name, t.slug, t.orientation, t.categories, t.persona, t.mood,
                    t.preview_image_url, t.is_active,
                    l.id as layout_id, l.name as layout_name, l.layout_json, l.layout_category,
                    p.id as palette_id, p.name as palette_name, p.palette_json,
                    p.compatible_categories
             FROM templates t
             JOIN layouts l ON t.layout_id = l.id
             JOIN palettes p ON t.palette_id = p.id
             WHERE t.is_active = true
             ORDER BY t.created_at DESC`
        );

        const formatted = result.rows.map(row => ({
            id:                row.id,
            name:              row.name,
            slug:              row.slug,
            orientation:       row.orientation,
            categories:        row.categories,
            persona:           row.persona,
            mood:              row.mood,
            preview_image_url: row.preview_image_url,
            layout: {
                id:              row.layout_id,
                name:            row.layout_name,
                layout_category: row.layout_category,
                json:            row.layout_json,
            },
            palette: {
                id:                    row.palette_id,
                name:                  row.palette_name,
                compatible_categories: row.compatible_categories,
                json:                  row.palette_json,
            },
        }));

        res.json(formatted);
    } catch (err) {
        console.error('getTemplates error:', err);
        res.status(500).json({ error: 'Failed to fetch templates' });
    }
};

// ─── GET single template ──────────────────────────────────────────────────────

export const getTemplateById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            `SELECT t.*, l.layout_json, l.layout_category, p.palette_json, p.compatible_categories
             FROM templates t
             JOIN layouts l ON t.layout_id = l.id
             JOIN palettes p ON t.palette_id = p.id
             WHERE t.id::text = $1 OR t.slug = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Template not found' });
        }

        const data = result.rows[0];
        return res.json({
            id:                data.id,
            name:              data.name,
            slug:              data.slug,
            orientation:       data.orientation,
            categories:        data.categories,
            persona:           data.persona,
            mood:              data.mood,
            preview_image_url: data.preview_image_url,
            layout: {
                id:              data.layout_id,
                layout_category: data.layout_category,
                json:            data.layout_json,
            },
            palette: {
                id:                    data.palette_id,
                compatible_categories: data.compatible_categories,
                json:                  data.palette_json,
            },
        });
    } catch (err) {
        console.error('getTemplateById error:', err);
        res.status(500).json({ error: 'Failed to fetch template' });
    }
};

// ─── CREATE template ──────────────────────────────────────────────────────────

export const createTemplate = async (req, res) => {
    const { name, slug, layout_id, palette_id, orientation, categories, persona, mood, preview_image_url } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO templates (name, slug, layout_id, palette_id, orientation, categories, persona, mood, preview_image_url, is_active)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true) RETURNING *`,
            [
                name           || null,
                slug           || null,
                layout_id      || null,
                palette_id     || null,
                orientation    || null,
                JSON.stringify(categories || []),
                persona        || 'general',
                mood           || 'professional',
                preview_image_url || null,
            ]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('createTemplate error:', err);
        res.status(500).json({ error: 'Failed to create template' });
    }
};

// ─── DELETE template (soft delete) ───────────────────────────────────────────

export const deleteTemplate = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            `UPDATE templates SET is_active = false WHERE id::text = $1 RETURNING id`,
            [id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Template not found' });
        res.json({ success: true, id: result.rows[0].id });
    } catch (err) {
        console.error('deleteTemplate error:', err);
        res.status(500).json({ error: 'Failed to delete template' });
    }
};

// ─── GET all layouts ────────────────────────────────────────────────────────

export const getLayouts = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM layouts ORDER BY name ASC`);
        res.json(result.rows);
    } catch (err) {
        console.error('getLayouts error:', err);
        res.status(500).json({ error: 'Failed to fetch layouts' });
    }
};

// ─── GET all palettes ───────────────────────────────────────────────────────

export const getPalettes = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM palettes ORDER BY name ASC`);
        res.json(result.rows);
    } catch (err) {
        console.error('getPalettes error:', err);
        res.status(500).json({ error: 'Failed to fetch palettes' });
    }
};

// ─── UPDATE layout ───────────────────────────────────────────────────────────

export const updateLayout = async (req, res) => {
    const { id } = req.params;
    const { name, layout_json, layout_category } = req.body;
    try {
        const result = await pool.query(
            `UPDATE layouts SET name = COALESCE($1, name), layout_json = COALESCE($2, layout_json), layout_category = COALESCE($3, layout_category), updated_at = NOW()
             WHERE id::text = $4 RETURNING *`,
            [name, layout_json ? JSON.stringify(layout_json) : null, layout_category, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Layout not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error('updateLayout error:', err);
        res.status(500).json({ error: 'Failed to update layout' });
    }
};

// ─── UPDATE palette ──────────────────────────────────────────────────────────

export const updatePalette = async (req, res) => {
    const { id } = req.params;
    const { name, palette_json, compatible_categories, mood_tag, preview_color } = req.body;
    try {
        const result = await pool.query(
            `UPDATE palettes SET 
                name = COALESCE($1, name), 
                palette_json = COALESCE($2, palette_json), 
                compatible_categories = COALESCE($3, compatible_categories),
                mood_tag = COALESCE($4, mood_tag),
                preview_color = COALESCE($5, preview_color),
                updated_at = NOW()
             WHERE id::text = $6 RETURNING *`,
            [
                name, 
                palette_json ? JSON.stringify(palette_json) : null, 
                compatible_categories ? JSON.stringify(compatible_categories) : null,
                mood_tag,
                preview_color,
                id
            ]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Palette not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error('updatePalette error:', err);
        res.status(500).json({ error: 'Failed to update palette' });
    }
};

// ─── PICK template → snapshot into Bcard ─────────────────────────────────────
// This is the "snapshot on pick" operation.
// When a user selects a template, we copy layout_json + palette_json into the Bcard row.
// From this point, the Bcard uses its own immutable snapshots — admin edits to layout/palette
// will NEVER affect existing Bcard rows.

export const pickTemplate = async (req, res) => {
    const { template_id, name, template_data } = req.body;
    try {
        if (!template_id) return res.status(400).json({ error: 'template_id required' });

        // Load the full layout_json and palette_json at pick time
        const tmplResult = await pool.query(
            `SELECT l.layout_json, p.palette_json
             FROM templates t
             JOIN layouts l ON t.layout_id = l.id
             JOIN palettes p ON t.palette_id = p.id
             WHERE t.id::text = $1`,
            [template_id]
        );

        if (tmplResult.rows.length === 0) {
            return res.status(404).json({ error: 'Template not found' });
        }

        const { layout_json, palette_json } = tmplResult.rows[0];

        // Create the Bcard row with immutable snapshots
        const bcardResult = await pool.query(
            `INSERT INTO "Bcard" (name, template_id, template_data, layout_snapshot, palette_snapshot)
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [
                name || null,
                template_id,
                template_data ? JSON.stringify(template_data) : null,
                JSON.stringify(layout_json),
                JSON.stringify(palette_json),
            ]
        );

        res.status(201).json(bcardResult.rows[0]);
    } catch (err) {
        console.error('pickTemplate error:', err);
        res.status(500).json({ error: 'Failed to pick template' });
    }
};

