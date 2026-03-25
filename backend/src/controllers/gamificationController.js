import pointsService from '../services/pointsService.js';
import User from '../models/User.js';

/**
 * Gamification Controller
 * Handles points, levels, badges, and streaks
 */

const gamificationController = {
  // Get user's points and level
  getPointsAndLevel: async (req, res, next) => {
    try {
      const stats = await pointsService.getUserPointsAndLevel(req.userId);
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  },

  // Get user's streak
  getStreak: async (req, res, next) => {
    try {
      const streak = await pointsService.updateStreak(req.userId);
      res.status(200).json(streak);
    } catch (error) {
      next(error);
    }
  },

  // Get leaderboard
  getLeaderboard: async (req, res, next) => {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const leaderboard = await User.find({})
        .select('name totalPoints level')
        .sort({ totalPoints: -1 })
        .limit(limit)
        .lean();

      // Add rank to each user
      const rankedLeaderboard = leaderboard.map((user, index) => ({
        rank: index + 1,
        name: user.name,
        points: user.totalPoints,
        level: user.level,
      }));

      res.status(200).json(rankedLeaderboard);
    } catch (error) {
      next(error);
    }
  },

  // Get user badges
  getUserBadges: async (req, res, next) => {
    try {
      const user = await User.findById(req.userId).populate('badges.badgeId');
      res.status(200).json(user.badges);
    } catch (error) {
      next(error);
    }
  },
};

export default gamificationController;
