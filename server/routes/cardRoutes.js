import express from 'express';
import { createCard, getUserCards, getCardById } from '../controllers/cardController.js';

const router = express.Router();

router.post('/', createCard);
router.get('/', getUserCards);
router.get('/:id', getCardById);

export default router;
