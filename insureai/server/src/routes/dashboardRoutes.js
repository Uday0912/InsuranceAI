import express from 'express';
import { getStats, getTrends, getTopCustomers } from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, getStats);
router.get('/trends', protect, getTrends);
router.get('/top-customers', protect, getTopCustomers);

export default router;


