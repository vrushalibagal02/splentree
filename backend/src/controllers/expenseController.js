import expenseService from '../services/expenseService.js';
import pointsService from '../services/pointsService.js';

/**
 * Expense Controller
 * Handles expense endpoints
 */

const expenseController = {
  // Create expense
  createExpense: async (req, res, next) => {
    try {
      const { description, amount, category, date, notes, paymentMethod } = req.body;

      if (!description || !amount) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const expense = await expenseService.createExpense(req.userId, {
        description,
        amount: parseFloat(amount),
        category: category || 'Other',
        date: date ? new Date(date) : new Date(),
        notes,
        paymentMethod: paymentMethod || 'Cash',
      });

      // Award points for the expense
      await pointsService.awardPointsForExpense(req.userId, amount);

      res.status(201).json(expense);
    } catch (error) {
      next(error);
    }
  },

  // Get all expenses
  getAllExpenses: async (req, res, next) => {
    try {
      const { category, startDate, endDate } = req.query;

      const expenses = await expenseService.getAllExpenses(req.userId, {
        category,
        startDate,
        endDate,
      });

      res.status(200).json(expenses);
    } catch (error) {
      next(error);
    }
  },

  // Get expense by ID
  getExpenseById: async (req, res, next) => {
    try {
      const expense = await expenseService.getExpenseById(req.userId, req.params.id);
      res.status(200).json(expense);
    } catch (error) {
      if (error.message === 'Expense not found') {
        return res.status(404).json({ message: error.message });
      }
      next(error);
    }
  },

  // Update expense
  updateExpense: async (req, res, next) => {
    try {
      const expense = await expenseService.updateExpense(req.userId, req.params.id, req.body);
      res.status(200).json(expense);
    } catch (error) {
      if (error.message === 'Expense not found') {
        return res.status(404).json({ message: error.message });
      }
      next(error);
    }
  },

  // Delete expense
  deleteExpense: async (req, res, next) => {
    try {
      await expenseService.deleteExpense(req.userId, req.params.id);
      res.status(200).json({ message: 'Expense deleted successfully' });
    } catch (error) {
      if (error.message === 'Expense not found') {
        return res.status(404).json({ message: error.message });
      }
      next(error);
    }
  },

  // Get expense statistics
  getExpenseStats: async (req, res, next) => {
    try {
      const { startDate, endDate } = req.query;
      const stats = await expenseService.getExpenseStats(req.userId, startDate, endDate);
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  },
};

export default expenseController;
