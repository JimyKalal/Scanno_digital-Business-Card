import express from 'express';
import layoutRoutes from './layoutRoutes.js';
import paletteRoutes from './paletteRoutes.js';
import templateRoutes from './templateRoutes.js';
import cardRoutes from './cardRoutes.js';

const router = express.Router();

router.use('/layouts', layoutRoutes);
router.use('/palettes', paletteRoutes);
router.use('/templates', templateRoutes);
router.use('/cards', cardRoutes);

export default router;
