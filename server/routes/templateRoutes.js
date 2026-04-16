import express from 'express';
import { getTemplates, getTemplateById, createTemplate, deleteTemplate, pickTemplate, getLayouts, getPalettes, updateLayout, updatePalette } from '../controllers/templateController.js';

const router = express.Router();

router.get('/', getTemplates);
router.get('/layouts', getLayouts);
router.get('/palettes', getPalettes);
router.get('/:id', getTemplateById);
router.post('/', createTemplate);
router.delete('/:id', deleteTemplate);
router.post('/pick', pickTemplate);

router.put('/layouts/:id', updateLayout);
router.put('/palettes/:id', updatePalette);

export default router;
