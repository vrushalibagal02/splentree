import authService from '../services/authService.js';

/**
 * Authentication Controller
 * Handles authentication endpoints
 */

const authController = {
  // Register endpoint
  register: async (req, res, next) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const user = await authService.register(name, email, password);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  },

  // Login endpoint
  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password required' });
      }

      const user = await authService.login(email, password);
      res.status(200).json(user);
    } catch (error) {
      if (error.message === 'Invalid credentials') {
        return res.status(401).json({ message: error.message });
      }
      next(error);
    }
  },

  // Get current user
  getCurrentUser: async (req, res, next) => {
    try {
      const user = await authService.getUserById(req.userId);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },

  // Update profile
  updateProfile: async (req, res, next) => {
    try {
      const user = await authService.updateProfile(req.userId, req.body);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  },
};

export default authController;
