import { Prediction } from '../models/Prediction.js';
import { Customer } from '../models/Customer.js';
import { callMlService } from '../services/mlService.js';
import { success, fail } from '../utils/responseHelpers.js';

export async function predictForPayload(req, res) {
  try {
    const payload = req.body;
    const mlResult = await callMlService(payload);
    const record = await Prediction.create({
      rawPayload: payload,
      probability: mlResult.probability,
      priority: mlResult.priority,
      explanations: mlResult.explanations
    });
    return success(res, record, 201);
  } catch (error) {
    console.error('Predict for payload error:', error);
    return fail(res, error.message || 'Failed to create prediction', 500);
  }
}

export async function predictForCustomer(req, res) {
  try {
    const { customerId } = req.params;
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return fail(res, 'Customer not found', 404);
    }
    const mlResult = await callMlService(customer.toObject());
    const record = await Prediction.create({
      customer: customerId,
      rawPayload: customer,
      probability: mlResult.probability,
      priority: mlResult.priority,
      explanations: mlResult.explanations
    });
    return success(res, record, 201);
  } catch (error) {
    console.error('Predict for customer error:', error);
    return fail(res, error.message || 'Failed to create prediction', 500);
  }
}

export async function getPrediction(req, res) {
  try {
    const { id } = req.params;
    const record = await Prediction.findById(id).populate('customer');
    if (!record) {
      return fail(res, 'Prediction not found', 404);
    }
    return success(res, record);
  } catch (error) {
    console.error('Get prediction error:', error);
    return fail(res, error.message || 'Failed to get prediction', 500);
  }
}

export async function getAllPredictions(req, res) {
  try {
    const predictions = await Prediction.find()
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })
      .limit(100);
    return success(res, predictions);
  } catch (error) {
    console.error('Get all predictions error:', error);
    return fail(res, error.message || 'Failed to get predictions', 500);
  }
}





