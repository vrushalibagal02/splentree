import Expense from '../models/Expense.js';

/**
 * Expense Service
 * Handles all expense-related business logic
 */

const expenseService = {
  // Create a new expense
  createExpense: async (userId, expenseData) => {
    const expense = new Expense({
      ...expenseData,
      userId,
    });

    await expense.save();

    // Update user's streak
    // TODO: Call pointsService.updateStreak(userId)

    return expense;
  },

  // Get all expenses for a user
  getAllExpenses: async (userId, filters = {}) => {
    const query = { userId };

    if (filters.category) {
      query.category = filters.category;
    }

    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) {
        query.date.$gte = new Date(filters.startDate);
      }
      if (filters.endDate) {
        query.date.$lte = new Date(filters.endDate);
      }
    }

    const expenses = await Expense.find(query).sort({ date: -1 });
    return expenses;
  },

  // Get expense by ID
  getExpenseById: async (userId, expenseId) => {
    const expense = await Expense.findOne({
      _id: expenseId,
      userId,
    });

    if (!expense) {
      throw new Error('Expense not found');
    }

    return expense;
  },

  // Update expense
  updateExpense: async (userId, expenseId, updates) => {
    const expense = await Expense.findOneAndUpdate(
      { _id: expenseId, userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!expense) {
      throw new Error('Expense not found');
    }

    return expense;
  },

  // Delete expense
  deleteExpense: async (userId, expenseId) => {
    const expense = await Expense.findOneAndDelete({
      _id: expenseId,
      userId,
    });

    if (!expense) {
      throw new Error('Expense not found');
    }

    return expense;
  },

  // Get expense statistics
  getExpenseStats: async (userId, startDate, endDate) => {
    const query = { userId };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        query.date.$gte = new Date(startDate);
      }
      if (endDate) {
        query.date.$lte = new Date(endDate);
      }
    }

    const expenses = await Expense.find(query);

    // Calculate statistics
    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const avgExpense = expenses.length > 0 ? totalSpent / expenses.length : 0;

    const byCategory = {};
    expenses.forEach((exp) => {
      if (!byCategory[exp.category]) {
        byCategory[exp.category] = 0;
      }
      byCategory[exp.category] += exp.amount;
    });

    return {
      totalSpent,
      averageExpense: avgExpense,
      expenseCount: expenses.length,
      byCategory,
      expenses,
    };
  },
};

export default expenseService;
