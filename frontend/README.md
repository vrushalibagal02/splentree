# Frontend - Spleentree Expense Tracker

This is the frontend application for Spleentree, built with React and Vite.

## 🎯 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Layout.jsx      # Main layout with header and sidebar
│   ├── Header.jsx      # Navigation header
│   ├── Sidebar.jsx     # Navigation sidebar
│   └── *.css           # Component styles
│
├── pages/           # Page components
│   ├── HomePage.jsx      # Landing page
│   ├── LoginPage.jsx     # Authentication page
│   ├── DashboardPage.jsx # Main dashboard
│   ├── ExpensesPage.jsx  # Expense management
│   ├── AnalyticsPage.jsx # Charts and analytics
│   └── GamificationPage.jsx # Achievements and leaderboard
│
├── services/        # API service layer
│   ├── api.js            # Base API client with interceptors
│   ├── authService.js    # Authentication API calls
│   └── expenseService.js # Expense API calls
│
├── context/         # React Context for global state
├── hooks/           # Custom React hooks
├── utils/           # Utility functions
├── assets/          # Images, fonts, etc.
├── App.jsx          # Root component with routing
├── main.jsx         # React DOM and initialization
└── index.css        # Global styles
```

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Opens at http://localhost:5173

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📦 Key Dependencies

- **react** - UI library
- **react-router-dom** - Client-side routing
- **axios** - HTTP client
- **recharts** - Data visualization
- **zustand** - State management (optional)

## 🎨 Styling

The application uses CSS modules and global styles:
- `index.css` - Global styles and variables
- Component-level CSS files for scoped styles
- Color scheme: Purple/Blue gradient (#667eea, #764ba2)
- Responsive design with mobile-first approach

## 🔌 API Integration

All API calls go through the `api.js` service which:
- Handles base URL configuration from environment variables
- Automatically includes JWT tokens in headers
- Redirects to login on 401 Unauthorized
- Parses error responses consistently

### Using API Services

```javascript
import expenseService from '@/services/expenseService';

// Get all expenses
const expenses = await expenseService.getAllExpenses();

// Create new expense
const newExpense = await expenseService.createExpense({
  description: 'Lunch',
  amount: 15.00,
  category: 'Food'
});
```

## 🔐 Authentication

Token-based authentication:
- Tokens stored in localStorage
- Auto-included in all API requests
- Automatically cleared on 401 responses
- Token available via `localStorage.getItem('authToken')`

## 📱 Responsive Design

Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚨 Error Handling

All API service methods include error handling. Wrap calls in try-catch:

```javascript
try {
  const data = await expenseService.getAllExpenses();
} catch (error) {
  console.error('Error:', error.message);
}
```

## 🔄 State Management

Using React hooks and context API for state:
- useState for component state
- useEffect for side effects
- useContext for global state (if using Context API)

## 📄 Environment Variables

Create `.env` file (copy from `.env.example`):
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Spleentree
```

Access in code: `import.meta.env.VITE_API_URL`

## 🧪 Testing

Testing setup ready with Jest (configure in package.json)

## 💡 Tips

1. Keep components small and focused
2. Extract logic into custom hooks
3. Use services for all API calls
4. Keep styles modular and scoped
5. Update README when adding new major features

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
