import express from 'express';
import authMiddleware from '../middleware/auth.middleware.js';
import { applyForLeave } from '../controllers/leaveController.js';

const router = express.Router();

router.post('/apply', authMiddleware, applyForLeave);

export default router;