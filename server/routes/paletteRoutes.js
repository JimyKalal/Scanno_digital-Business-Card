import express from 'express';
import { getPalettes, createPalette } from '../controllers/paletteController.js';

const router = express.Router();

router.get('/', getPalettes);
router.post('/', createPalette);

export default router;
