import { User } from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
import { success, fail } from '../utils/responseHelpers.js';

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return fail(res, 'Please provide all fields', 400);
    }

    if (password.length < 6) {
      return fail(res, 'Password must be at least 6 characters', 400);
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return fail(res, 'User already exists', 400);
    }

    const user = await User.create({ name, email, password });
    
    return success(res, {
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    }, 201);
  } catch (error) {
    console.error('Register error:', error);
    return fail(res, error.message || 'Registration failed', 500);
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return fail(res, 'Please provide email and password', 400);
    }

    const user = await User.findOne({ email });
    
    if (!user) {
      return fail(res, 'Invalid credentials', 401);
    }

    const isMatch = await user.matchPassword(password);
    
    if (!isMatch) {
      return fail(res, 'Invalid credentials', 401);
    }

    return success(res, {
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return fail(res, error.message || 'Login failed', 500);
  }
}

export async function getMe(req, res) {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return fail(res, 'User not found', 404);
    }
    return success(res, {
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Get me error:', error);
    return fail(res, error.message || 'Failed to get user', 500);
  }
}





