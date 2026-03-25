import User from '../models/User.js';

/**
 * Points Service
 * Handles points and XP calculations for the gamification system
 */

const pointsService = {
  // Award points for an expense with difficulty multiplier
  awardPointsForExpense: async (userId, amount, difficulty = 'normal') => {
    // Base points calculation
    const basePoints = Math.floor(amount / 10);

    // Difficulty multipliers
    const multipliers = {
      easy: 1.5,
      normal: 1.0,
      hard: 2.0,
      expert: 3.0
    };

    const multiplier = multipliers[difficulty] || 1.0;
    const points = Math.floor(basePoints * multiplier);

    const user = await User.findById(userId);
    user.totalPoints += points;
    user.currentXP += points;

    // Check for level up (1000 XP per level)
    const levelUpThreshold = 1000;
    while (user.currentXP >= levelUpThreshold) {
      user.level += 1;
      user.currentXP -= levelUpThreshold;
    }

    await user.save();

    return {
      pointsAwarded: points,
      totalPoints: user.totalPoints,
      currentLevel: user.level,
      currentXP: user.currentXP,
      difficulty,
      multiplier
    };
  },

  // Get user's current points and level
  getUserPointsAndLevel: async (userId) => {
    const user = await User.findById(userId);
    return {
      totalPoints: user.totalPoints,
      currentLevel: user.level,
      currentXP: user.currentXP,
      xpToNextLevel: 1000 - user.currentXP,
    };
  },

  // Update user streak
  updateStreak: async (userId) => {
    const user = await User.findById(userId);
    const today = new Date().toDateString();
    const lastLogDate = user.streak.lastLogDate
      ? new Date(user.streak.lastLogDate).toDateString()
      : null;

    if (lastLogDate === today) {
      // Already logged today
      return user.streak;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toDateString();

    if (lastLogDate === yesterdayString) {
      // Continuing streak
      user.streak.current += 1;
    } else {
      // Streak broken, start new one
      user.streak.current = 1;
    }

    if (user.streak.current > user.streak.longest) {
      user.streak.longest = user.streak.current;
    }

    user.streak.lastLogDate = new Date();
    await user.save();

    return user.streak;
  },
};

export default pointsService;
