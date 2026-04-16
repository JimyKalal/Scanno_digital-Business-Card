import express from 'express';
import { getLayouts, createLayout, updateLayout } from '../controllers/layoutController.js';

const router = express.Router();

router.get('/', getLayouts);
router.post('/', createLayout);
router.put('/:id', updateLayout);

export default router;
