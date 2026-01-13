import { Customer } from '../models/Customer.js';
import { success, fail } from '../utils/responseHelpers.js';

export async function listCustomers(_req, res) {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    return success(res, customers);
  } catch (error) {
    return fail(res, 'Failed to fetch customers', 500);
  }
}

export async function createCustomer(req, res) {
  try {
    const customer = await Customer.create(req.body);
    return success(res, customer, 201);
  } catch (error) {
    return fail(res, 'Failed to create customer', 400);
  }
}

export async function getCustomer(req, res) {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return fail(res, 'Customer not found', 404);
    }
    return success(res, customer);
  } catch (error) {
    return fail(res, 'Failed to fetch customer', 500);
  }
}

export async function updateCustomer(req, res) {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!customer) {
      return fail(res, 'Customer not found', 404);
    }
    return success(res, customer);
  } catch (error) {
    return fail(res, 'Failed to update customer', 400);
  }
}

export async function deleteCustomer(req, res) {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return fail(res, 'Customer not found', 404);
    }
    return success(res, { message: 'Customer deleted successfully' });
  } catch (error) {
    return fail(res, 'Failed to delete customer', 500);
  }
}

