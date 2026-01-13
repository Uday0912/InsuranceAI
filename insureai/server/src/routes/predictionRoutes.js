import express from 'express';
import {
  predictForPayload,
  predictForCustomer,
  getPrediction,
  getAllPredictions
} from '../controllers/predictionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, predictForPayload);
router.post('/:customerId', protect, predictForCustomer);
router.get('/', protect, getAllPredictions);
router.get('/by-id/:id', protect, getPrediction);

export default router;





