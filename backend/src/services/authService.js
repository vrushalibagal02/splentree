import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import config from '../config/index.js';

/**
 * Authentication Service
 * Handles user registration, login, and token generation
 */

const authService = {
  // Register a new user
  register: async (name, email, password) => {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new Error('Email already in use');
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
    });

    await user.save();

    return {
      userId: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    };
  },

  // Login user
  login: async (email, password) => {
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    return {
      userId: user._id,
      name: user.name,
      email: user.email,
      level: user.level,
      totalPoints: user.totalPoints,
      token: generateToken(user._id),
    };
  },

  // Get user by ID
  getUserById: async (userId) => {
    const user = await User.findById(userId).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  },

  // Update user profile
  updateProfile: async (userId, updates) => {
    const allowedUpdates = ['name', 'settings'];
    const filteredUpdates = {};

    Object.keys(updates).forEach((key) => {
      if (allowedUpdates.includes(key)) {
        filteredUpdates[key] = updates[key];
      }
    });

    const user = await User.findByIdAndUpdate(userId, filteredUpdates, {
      new: true,
      runValidators: true,
    });

    return user;
  },
};

/**
 * Generate JWT token
 */
const generateToken = (userId) => {
  return jwt.sign({ userId }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
};

export default authService;
