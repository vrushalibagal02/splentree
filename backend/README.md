# Backend - Spleentree Expense Tracker API

Node.js and Express-based REST API for the Spleentree gamified expense tracker.

## 🎯 Project Structure

```
src/
├── controllers/      # Request handlers
│   ├── authController.js         # Authentication logic
│   ├── expenseController.js      # Expense operations
│   └── gamificationController.js # Points and achievements
│
├── models/          # MongoDB schemas
│   ├── User.js              # User model with gamification fields
│   ├── Expense.js           # Expense model
│   └── Badge.js             # Badge/achievement model
│
├── routes/          # API endpoint definitions
│   ├── authRoutes.js            # /api/auth
│   ├── expenseRoutes.js         # /api/expenses
│   └── gamificationRoutes.js    # /api/gamification
│
├── services/        # Business logic layer
│   ├── authService.js       # User authentication
│   ├── expenseService.js    # Expense operations
│   └── pointsService.js     # Points and XP logic
│
├── middleware/      # Express middleware
│   ├── authMiddleware.js    # JWT verification
│   └── errorHandler.js      # Error handling
│
├── config/         # Configuration files
│   ├── index.js         # App configuration
│   └── database.js      # MongoDB connection
│
├── utils/          # Helper functions
│   └── helpers.js
│
└── index.js        # Application entry point
```

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Setup Environment Variables
Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/spleentree
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
```

### Start Development Server
```bash
npm run dev
```

Server runs at http://localhost:5000

### Production Build
```bash
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Expenses
- `GET /api/expenses` - List all expenses (protected)
- `POST /api/expenses` - Create expense (protected)
- `GET /api/expenses/:id` - Get expense details (protected)
- `PUT /api/expenses/:id` - Update expense (protected)
- `DELETE /api/expenses/:id` - Delete expense (protected)
- `GET /api/expenses/stats` - Get expense statistics (protected)

### Gamification
- `GET /api/gamification/points` - Get user's points and level (protected)
- `GET /api/gamification/streak` - Get streak information (protected)

## 🔐 Authentication

JWT-based authentication:

1. Register or Login to get a token
2. Include token in Authorization header:
   ```
   Authorization: Bearer <token>
   ```
3. Token includes user ID and expires in 7 days

Protected routes use `authMiddleware` to verify tokens.

## 📦 Key Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **cors** - CORS middleware
- **dotenv** - Environment variables

Dev dependencies:
- **nodemon** - Auto-reload on file changes
- **jest** - Testing framework

## 🗄️ Database

MongoDB with Mongoose for schema validation and ODM capabilities.

### Collections

**Users**
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  level: Number,
  totalPoints: Number,
  currentXP: Number,
  badges: Array,
  streak: { current, longest, lastLogDate },
  settings: { currency, monthlyBudget, notifications }
}
```

**Expenses**
```javascript
{
  userId: ObjectId,
  description: String,
  amount: Number,
  category: String,
  date: Date,
  paymentMethod: String,
  notes: String,
  recurring: { isRecurring, frequency }
}
```

**Badges**
```javascript
{
  name: String,
  description: String,
  criteria: String,
  rarity: String,
  icon: String
}
```

## 🎮 Gamification Logic

### Points System
- Earn points for logging expenses
- Points = amount / 10 (1 point per $10 spent)
- Points accumulate in `totalPoints`

### Levels & XP
- 1000 XP per level
- XP resets when leveling up
- Current level displayed on user profile

### Streaks
- Tracked daily
- Increments on consecutive days
- Longest streak recorded

### Badges
- Awards for milestones
- Multiple badge types
- Rarity levels: Common → Legendary

## 🛠️ Development

### File Structure Guidelines

**Controllers**: Handle HTTP requests/responses
**Services**: Contain business logic
**Models**: Define data schema
**Middleware**: Process requests before routes
**Routes**: Define endpoints
**Config**: Project configuration

### Error Handling

Centralized error handling via `errorHandler` middleware:
- Validation errors return 400
- Auth errors return 401
- Not found errors return 404
- Server errors return 500

### Data Validation

Use Mongoose schema validation and express-validator:
```javascript
// Mongoose validation
userSchema.path('email').validate(isValidEmail);

// Request validation
router.post('/expenses', validateRequest, controller);
```

## 📝 Code Comments

All major functions include JSDoc comments:
```javascript
/**
 * Function description
 * @param {Type} param - Parameter description
 * @returns {Type} Return description
 */
```

## 🧪 Testing

Jest setup ready. Run:
```bash
npm test
```

Create test files alongside source files with `.test.js` suffix.

## 🔍 Debugging

Use console.log or integrate with debugging tools:
```bash
node --inspect src/index.js
```

Then open chrome://inspect in Chrome DevTools

## 📚 Resources

- [Express.js Docs](http://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT Explained](https://jwt.io/introduction)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## 💡 Best Practices

1. **Separation of Concerns**: Controllers → Services → Models
2. **Error Handling**: Always catch and handle errors
3. **Validation**: Validate all inputs
4. **Security**: Use environment variables for secrets
5. **Async/Await**: Use modern async patterns
6. **Comments**: Document complex logic
7. **DRY**: Reuse common code in utilities
8. **Indexes**: Create database indexes for queries

## 🚀 Deployment

Before deploying:
1. Set `NODE_ENV=production`
2. Use strong JWT secret
3. Configure MongoDB Atlas for production
4. Enable HTTPS
5. Setup environment variables on host
6. Consider reverse proxy (Nginx)
7. Setup monitoring and logging

## 📧 Support

For issues and questions, check:
- API documentation
- GitHub issues
- Code comments and examples
