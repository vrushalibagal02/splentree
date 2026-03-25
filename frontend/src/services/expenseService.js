import apiClient from './api';

/**
 * Expense Service
 * Handles all expense-related API calls
 */

const expenseService = {
  // Get all expenses
  getAllExpenses: async () => {
    return apiClient.get('/expenses');
  },

  // Get expense by ID
  getExpenseById: async (id) => {
    return apiClient.get(`/expenses/${id}`);
  },

  // Create new expense
  createExpense: async (expenseData) => {
    return apiClient.post('/expenses', expenseData);
  },

  // Update expense
  updateExpense: async (id, expenseData) => {
    return apiClient.put(`/expenses/${id}`, expenseData);
  },

  // Delete expense
  deleteExpense: async (id) => {
    return apiClient.delete(`/expenses/${id}`);
  },

  // Get expenses by category
  getExpensesByCategory: async (category) => {
    return apiClient.get(`/expenses/category/${category}`);
  },

  // Get expense statistics
  getExpenseStats: async (startDate, endDate) => {
    return apiClient.get('/expenses/stats', {
      params: { startDate, endDate },
    });
  },
};

export default expenseService;
