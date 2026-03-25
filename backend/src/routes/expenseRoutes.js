import express from 'express';
import expenseController from '../controllers/expenseController.js';

/**
 * Expense Routes
 * GET    /expenses              - Get all expenses (protected)
 * POST   /expenses              - Create new expense (protected)
 * GET    /expenses/:id          - Get expense by ID (protected)
 * PUT    /expenses/:id          - Update expense (protected)
 * DELETE /expenses/:id          - Delete expense (protected)
 * GET    /expenses/stats        - Get expense statistics (protected)
 */

const router = express.Router();

// All expense routes are protected
router.get('/', expenseController.getAllExpenses);
router.post('/', expenseController.createExpense);
router.get('/stats', expenseController.getExpenseStats);
router.get('/:id', expenseController.getExpenseById);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

export default router;
