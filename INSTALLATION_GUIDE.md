# INSTALLATION_GUIDE.md

# Spleentree - Installation Guide

Complete step-by-step guide to set up and run the Spleentree application.

## Prerequisites

Before starting, ensure you have:
- **Node.js** 16.x or higher ([Download](https://nodejs.org/))
- **npm** 8.x or higher (comes with Node.js)
- **MongoDB** local or [MongoDB Atlas account](https://www.mongodb.com/cloud/atlas)
- **Git** (optional, for cloning the repo)
- A code editor (VS Code recommended)

## Step 1: Clone or Setup Project

### Option A: Clone from Git
```bash
git clone <repository-url>
cd spleentree
```

### Option B: Manual Setup
```bash
mkdir spleentree
cd spleentree
# Folder structure will be created as per project layout
```

## Step 2: MongoDB Setup

### Option A: Local MongoDB
```bash
# Install MongoDB Community Edition
# For Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
# For Mac: brew install mongodb-community
# For Linux: https://docs.mongodb.com/manual/administration/install-on-linux/

# Start MongoDB
mongod

# Verify connection
mongo
```

### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create new cluster
4. Create database user with password
5. Whitelist your IP address
6. Get connection string (will look like: `mongodb+srv://user:pass@cluster.mongodb.net/spleentree?retryWrites=true&w=majority`)

## Step 3: Backend Setup

### Navigate to Backend
```bash
cd backend
```

### Install Dependencies
```bash
npm install
```

### Configure Environment
```bash
# Copy example file
cp .env.example .env

# Edit .env file with your settings
# Windows (PowerShell or cmd):
notepad .env

# macOS/Linux:
nano .env
# or use your preferred editor
```

### .env Configuration
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/spleentree
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/spleentree?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here_change_in_production
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
```

### Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

You should see:
```
🚀 Server is running on port 5000
📝 Environment: development
✓ MongoDB connected successfully
```

**Keep this terminal open!**

## Step 4: Frontend Setup

### Open New Terminal/Tab
Navigate to frontend folder:
```bash
cd frontend
```

### Install Dependencies
```bash
npm install
```

### Configure Environment
```bash
# Copy example file
cp .env.example .env

# Keep default values or customize:
# VITE_API_URL=http://localhost:5000/api
# VITE_APP_NAME=Spleentree
# VITE_APP_VERSION=1.0.0
```

### Start Frontend Dev Server
```bash
npm run dev
```

You should see:
```
  VITE v5.0.0  ready in 200 ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h to show help
```

## Step 5: Verify Installation

### Test Backend
Open browser and go to:
```
http://localhost:5000/api/health
```

Expected response:
```json
{
  "message": "Server is running"
}
```

### Test Frontend
Open browser and go to:
```
http://localhost:5173
```

You should see the Spleentree landing page.

### Test Full Flow
1. Go to http://localhost:5173
2. Click "Get Started"
3. Create new account with email and password
4. Login with credentials
5. Navigate to Dashboard
6. Add test expense
7. Check if points are awarded

## Step 6: Load Sample Data (Optional)

### Create Sample Badges
```bash
cd backend

# Create a script file or use MongoDB GUI to add:
db.badges.insertMany([
  {
    name: "First Expense",
    description: "Logged your first expense",
    criteria: "log_first_expense",
    rarity: "Common"
  },
  {
    name: "Budget Master",
    description: "Stayed under budget for a month",
    criteria: "under_budget_month",
    rarity: "Uncommon"
  },
  {
    name: "500 Club",
    description: "Track $500 in expenses",
    criteria: "track_500",
    rarity: "Rare"
  }
])
```

## Troubleshooting

### Backend Won't Start

**Error: "MongoDB connection failed"**
- Check MongoDB is running: `mongod`
- Verify MONGODB_URI in .env
- For Atlas, ensure IP is whitelisted
- Check internet connection

**Error: "Port 5000 already in use"**
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>

# Or change PORT in .env
```

**Error: "JWT_SECRET is missing"**
- Ensure .env file exists
- Add JWT_SECRET=<any-random-string>

### Frontend Won't Start

**Error: "Cannot find module"**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Error: "API connection refused"**
- Ensure backend is running on port 5000
- Check VITE_API_URL in .env
- Verify firewall settings

**Port 5173 already in use**
```bash
# Change port in vite.config.js or:
npm run dev -- --port 3000
```

### MongoDB Issues

**Error: "mongod: command not found"**
- MongoDB not installed or not in PATH
- Install from https://www.mongodb.com/try/download/community

**Cannot connect to Atlas**
- Check connection string format
- Verify credentials (username/password)
- Whitelist your IP in network access
- Ensure cluster is running

### CORS Errors

If you get CORS errors:
1. Ensure backend is running
2. Check VITE_API_URL matches backend address
3. Verify CORS is enabled in backend (should be by default)

## Development Workflow

### Running Both Frontend and Backend

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: http://localhost:5173

### Rebuilding After Changes

**Backend**: Auto-reloads with nodemon
**Frontend**: Auto-recompiles with Vite

Just save files and refresh browser (or auto-refreshes).

## Building for Production

### Build Backend
```bash
cd backend
npm run build  # or just: npm start
```

### Build Frontend
```bash
cd frontend
npm run build
```

Creates optimized `dist/` folder ready to deploy.

### Preview Production Build
```bash
npm run preview
```

## Next Steps

1. **Read Documentation**
   - [Main README](./README.md)
   - [API Documentation](./API_DOCUMENTATION.md)
   - [Backend README](./backend/README.md)
   - [Frontend README](./frontend/README.md)

2. **Start Developing**
   - Create features
   - Add new API endpoints
   - Enhance UI components

3. **Testing**
   - Test expense creation
   - Test gamification features
   - Test authentication flows

4. **Deployment** (Later)
   - Configure production environment
   - Deploy backend to service (Heroku, AWS, etc.)
   - Deploy frontend to CDN (Vercel, Netlify, etc.)

## Getting Help

- Check `.env.example` files for required variables
- Read README files in each folder
- Check code comments for implementation details
- Search error messages in project files

## Quick Checklist

- [ ] Node.js and npm installed
- [ ] MongoDB installed or Atlas account created
- [ ] Backend folder .env configured
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend running (`npm run dev`)
- [ ] Frontend folder .env configured
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Frontend running (`npm run dev`)
- [ ] Can access http://localhost:5173
- [ ] Can register and login
- [ ] Can add expenses
- [ ] Backend health check works

---

**Congratulations! Your Spleentree instance is ready! 🎉**
