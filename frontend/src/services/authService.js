import apiClient from './api';

/**
 * Authentication Service
 * Handles user registration, login, and token management
 */

const authService = {
  // User registration
  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData);
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }
    return response;
  },

  // User login
  login: async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password });
    if (response.token) {
      localStorage.setItem('authToken', response.token);
    }
    return response;
  },

  // User logout
  logout: () => {
    localStorage.removeItem('authToken');
  },

  // Get current user
  getCurrentUser: async () => {
    return apiClient.get('/auth/me');
  },

  // Update user profile
  updateProfile: async (userData) => {
    return apiClient.put('/auth/profile', userData);
  },
};

export default authService;
