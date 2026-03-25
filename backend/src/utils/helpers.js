/**
 * Utility Functions
 * Common helper functions used throughout the application
 */

// Format date to YYYY-MM-DD
export const formatDate = (date) => {
  return date.toISOString().split('T')[0];
};

// Calculate percentage
export const calculatePercentage = (value, total) => {
  return total === 0 ? 0 : ((value / total) * 100).toFixed(2);
};

// Validate email format
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Round to 2 decimal places
export const roundToTwo = (num) => {
  return Math.round(num * 100) / 100;
};
