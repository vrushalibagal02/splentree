import api from './api.js';

/**
 * Gamification Service
 * Handles API calls for gamification features
 */

const gamificationService = {
  // Get user's points and level
  getPointsAndLevel: async () => {
    return await api.get('/gamification/points');
  },

  // Get user's streak
  getStreak: async () => {
    return await api.get('/gamification/streak');
  },

  // Get leaderboard
  getLeaderboard: async (limit = 10) => {
    return await api.get(`/gamification/leaderboard?limit=${limit}`);
  },

  // Get user's badges
  getUserBadges: async () => {
    return await api.get('/gamification/badges');
  },
};

export default gamificationService;