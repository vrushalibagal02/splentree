import express from 'express';
import gamificationController from '../controllers/gamificationController.js';

/**
 * Gamification Routes
 * GET    /gamification/points  - Get user's points and level (protected)
 * GET    /gamification/streak  - Get user's streak (protected)
 * GET    /gamification/leaderboard  - Get leaderboard (protected)
 * GET    /gamification/badges  - Get user's badges (protected)
 */

const router = express.Router();

router.get('/points', gamificationController.getPointsAndLevel);
router.get('/streak', gamificationController.getStreak);
router.get('/leaderboard', gamificationController.getLeaderboard);
router.get('/badges', gamificationController.getUserBadges);

export default router;
