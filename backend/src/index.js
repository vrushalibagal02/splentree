import express from 'express';
import cors from 'cors';
import config from './config/index.js';
import { connectDB } from './config/database.js';
import authMiddleware from './middleware/authMiddleware.js';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import gamificationRoutes from './routes/gamificationRoutes.js';

/**
 * Main Application File
 * Initializes Express server and sets up middleware/routes
 */

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB(config.mongodb.uri);

// Public Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// Protected Routes (require authentication)
app.use('/api/expenses', authMiddleware, expenseRoutes);
app.use('/api/gamification', authMiddleware, gamificationRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📝 Environment: ${config.env}`);
});

export default app;
