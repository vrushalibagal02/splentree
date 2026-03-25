# Spleentree - Gamified Expense Tracker 🌳

A full-stack web application that transforms expense tracking into a gamified experience. Track your spending, earn points, level up, and compete on leaderboards!

## 🎮 Features

### Core Features
- **User Authentication**: Secure login and registration
- **Expense Management**: Add, edit, delete, and categorize expenses
- **Budget Tracking**: Set monthly budgets and track progress
- **Payment Methods**: Support for various payment methods

### Gamification System
- **Points System**: Earn points for tracking expenses and saving money
- **Levels & XP**: Progress through levels by accumulating XP
- **Badges & Achievements**: Unlock badges for various milestones
- **Daily Streaks**: Maintain streaks for consistent tracking
- **Leaderboard**: Compete with other users

### Analytics & Insights
- **Spending Charts**: Visualize expenses with interactive charts
- **Category Breakdown**: See spending distribution by category
- **Monthly Trends**: Track spending patterns over time
- **Statistics**: View average expenses and budget comparisons

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-time Updates**: Instant feedback on actions
- **Dark Mode Ready**: Modern UI components

## 🏗️ Project Structure

```
spleentree/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── context/         # React context for state
│   │   ├── hooks/           # Custom React hooks
│   │   ├── utils/           # Utility functions
│   │   └── assets/          # Static assets
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/                  # Node.js + Express backend
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── config/          # Configuration files
│   │   └── utils/           # Helper functions
│   ├── package.json
│   ├── index.js             # Entry point
│   └── .env.example
│
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd spleentree
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI and JWT secret
npm run dev
```

3. **Setup Frontend** (in a new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register     - Register new user
POST   /api/auth/login        - Login user
GET    /api/auth/me           - Get current user (protected)
PUT    /api/auth/profile      - Update profile (protected)
```

### Expense Endpoints
```
GET    /api/expenses          - Get all expenses (protected)
POST   /api/expenses          - Create new expense (protected)
GET    /api/expenses/:id      - Get expense by ID (protected)
PUT    /api/expenses/:id      - Update expense (protected)
DELETE /api/expenses/:id      - Delete expense (protected)
GET    /api/expenses/stats    - Get statistics (protected)
```

### Gamification Endpoints
```
GET    /api/gamification/points  - Get points and level (protected)
GET    /api/gamification/streak  - Get streak info (protected)
```

## 🔧 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/spleentree
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Spleentree
VITE_APP_VERSION=1.0.0
```

## 🛠️ Development

### Running in Development Mode

**Backend:**
```bash
cd backend
npm run dev    # Runs with nodemon for auto-reload
```

**Frontend:**
```bash
cd frontend
npm run dev    # Runs Vite dev server
```

### Building for Production

**Backend:**
```bash
cd backend
npm start      # Regular npm start
```

**Frontend:**
```bash
cd frontend
npm run build  # Creates optimized build
npm run preview # Preview production build
```

## 📦 Dependencies

### Frontend
- **React 18**: UI framework
- **React Router**: Client-side routing
- **Vite**: Fast build tool
- **Recharts**: Data visualization
- **Axios**: HTTP client
- **Zustand**: State management

### Backend
- **Express**: Web framework
- **Mongoose**: MongoDB ODM
- **JWT**: Authentication
- **Bcryptjs**: Password hashing
- **Cors**: Cross-origin requests
- **Dotenv**: Environment variables

## 🔐 Security Features

- JWT-based authentication with token expiration
- Password hashing with bcryptjs
- Protected API endpoints with authentication middleware
- CORS enabled for secure cross-origin requests
- Input validation on both frontend and backend
- MongoDB index optimization for query performance

## 📊 Database Schema

### User Collection
- name, email, password
- level, totalPoints, currentXP
- badges, streak tracking
- user settings (currency, budget, notifications)

### Expense Collection
- userId, description, amount, category
- date, paymentMethod, notes
- recurring expense support
- timestamp tracking

### Badge Collection
- name, description, icon
- criteria, rarity level

## 🎯 Future Enhancements

- [ ] Social features (friend groups, team competitions)
- [ ] Recurring expense automation
- [ ] Budget alerts and notifications
- [ ] Export reports (PDF, CSV)
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and predictions
- [ ] Multi-currency support
- [ ] Bank account integration
- [ ] Machine learning for spending insights
- [ ] Voice transactions

## 📝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Authors

- Spleentree Development Team

## 📧 Support

For support, email support@spleentree.com or open an issue on GitHub.

---

**Happy tracking and leveling up! 🚀💰**
