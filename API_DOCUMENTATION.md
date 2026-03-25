# Spleentree API Documentation

## Overview

Spleentree is a gamified expense tracker API. Users can track expenses, earn points, and compete with others through a gamification system.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Most endpoints require authentication. Include JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Response Format

All responses are JSON:

```json
{
  "data": {...},
  "message": "Success message or error",
  "error": null
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `409` - Conflict
- `500` - Server Error

---

## Endpoints

### Authentication

#### Register
```
POST /auth/register
```

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response (201):
```json
{
  "userId": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGci..."
}
```

#### Login
```
POST /auth/login
```

Request:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response (200):
```json
{
  "userId": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "level": 5,
  "totalPoints": 2450,
  "token": "eyJhbGci..."
}
```

#### Get Current User
```
GET /auth/me (Protected)
```

Response (200):
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "level": 5,
  "totalPoints": 2450,
  "currentXP": 450
}
```

#### Update Profile
```
PUT /auth/profile (Protected)
```

Request:
```json
{
  "name": "Jane Doe",
  "settings": {
    "monthlyBudget": 3000,
    "currency": "USD"
  }
}
```

Response (200): Updated user object

---

### Expenses

#### Get All Expenses
```
GET /expenses (Protected)
```

Query Parameters:
- `category` - Filter by category
- `startDate` - Start date (YYYY-MM-DD)
- `endDate` - End date (YYYY-MM-DD)

Response (200):
```json
[
  {
    "_id": "...",
    "userId": "...",
    "description": "Lunch",
    "amount": 15.00,
    "category": "Food",
    "date": "2024-03-20T00:00:00Z",
    "paymentMethod": "Credit Card"
  }
]
```

#### Create Expense
```
POST /expenses (Protected)
```

Request:
```json
{
  "description": "Lunch at restaurant",
  "amount": 25.50,
  "category": "Food",
  "date": "2024-03-20",
  "paymentMethod": "Credit Card",
  "notes": "With colleagues"
}
```

Response (201): Created expense object

#### Get Expense by ID
```
GET /expenses/:id (Protected)
```

Response (200): Expense object

#### Update Expense
```
PUT /expenses/:id (Protected)
```

Request: Any expense field to update

Response (200): Updated expense object

#### Delete Expense
```
DELETE /expenses/:id (Protected)
```

Response (200):
```json
{
  "message": "Expense deleted successfully"
}
```

#### Get Expense Statistics
```
GET /expenses/stats (Protected)
```

Query Parameters:
- `startDate` - Start date (optional)
- `endDate` - End date (optional)

Response (200):
```json
{
  "totalSpent": 1250.00,
  "averageExpense": 31.25,
  "expenseCount": 40,
  "byCategory": {
    "Food": 450.00,
    "Transport": 200.00,
    "Entertainment": 150.00,
    "Shopping": 300.00,
    "Utilities": 150.00
  },
  "expenses": [...]
}
```

---

### Gamification

#### Get Points and Level
```
GET /gamification/points (Protected)
```

Response (200):
```json
{
  "totalPoints": 2450,
  "currentLevel": 5,
  "currentXP": 450,
  "xpToNextLevel": 550
}
```

#### Get Streak
```
GET /gamification/streak (Protected)
```

Response (200):
```json
{
  "current": 26,
  "longest": 45,
  "lastLogDate": "2024-03-20T10:30:00Z"
}
```

---

## Error Responses

### Bad Request (400)
```json
{
  "message": "Missing required fields"
}
```

### Unauthorized (401)
```json
{
  "message": "Invalid token"
}
```

### Not Found (404)
```json
{
  "message": "Expense not found"
}
```

### Conflict (409)
```json
{
  "message": "Email already exists"
}
```

### Server Error (500)
```json
{
  "message": "Internal server error"
}
```

---

## Examples

### Register and Login

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

### Create and List Expenses

```bash
# Create expense (requires token)
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "description":"Dinner",
    "amount":45.50,
    "category":"Food",
    "date":"2024-03-20"
  }'

# Get all expenses
curl -X GET http://localhost:5000/api/expenses \
  -H "Authorization: Bearer <token>"

# Get expenses for a specific date range
curl -X GET "http://localhost:5000/api/expenses?startDate=2024-03-01&endDate=2024-03-31" \
  -H "Authorization: Bearer <token>"
```

### Get Gamification Stats

```bash
curl -X GET http://localhost:5000/api/gamification/points \
  -H "Authorization: Bearer <token>"
```

---

## Rate Limiting

Currently no rate limiting. Implement based on deployment needs.

## Pagination

Currently no pagination. For large datasets, add query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

---

## Changelog

### v1.0.0
- Initial API release
- Authentication with JWT
- Expense management
- Gamification system
- Analytics endpoints
