const express = require('express');
const router = express.Router();
const { approveLeave, rejectLeave, viewAllLeaves } = require('../controllers/manager.controller.js');
import { authMiddleware, authorizeRole } from '../middleware/auth.middleware.js';






router.get('/leaves', authMiddleware, authorizeRole('Manager'), viewAllLeaves);       
router.put('/leaves/:id/approve', authMiddleware, authorizeRole('Manager'), approveLeave);
router.put('/leaves/:id/reject', authMiddleware, authorizeRole('Manager'), rejectLeave);
  

module.exports = router;