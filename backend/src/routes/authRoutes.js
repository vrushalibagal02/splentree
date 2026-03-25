import express from 'express';
import authController from '../controllers/authController.js';

/**
 * Authentication Routes
 * POST   /auth/register - Register new user
 * POST   /auth/login    - Login user
 * GET    /auth/me       - Get current user (protected)
 * PUT    /auth/profile  - Update user profile (protected)
 */

const router = express.Router();

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes (require authentication)
router.get('/me', authController.getCurrentUser);
router.put('/profile', authController.updateProfile);

export default router;
