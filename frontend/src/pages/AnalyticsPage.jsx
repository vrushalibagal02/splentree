import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './AnalyticsPage.css';

/**
 * Analytics Page Component
 * Displays spending analytics with charts
 */
function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('month');

  // Sample data for charts
  const monthlyData = [
    { month: 'Jan', spending: 1200, budget: 2000 },
    { month: 'Feb', spending: 1400, budget: 2000 },
    { month: 'Mar', spending: 1100, budget: 2000 },
    { month: 'Apr', spending: 1600, budget: 2000 },
    { month: 'May', spending: 900, budget: 2000 },
    { month: 'Jun', spending: 1300, budget: 2000 },
  ];

  const categoryData = [
    { category: 'Food', amount: 450 },
    { category: 'Transport', amount: 200 },
    { category: 'Entertainment', amount: 150 },
    { category: 'Shopping', amount: 300 },
    { category: 'Utilities', amount: 250 },
    { category: 'Other', amount: 100 },
  ];

  return (
    <div className="analytics-page">
      <h1>Analytics & Reports</h1>

      {/* Time Range Filter */}
      <div className="filters">
        <label>Time Range:</label>
        <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
          <option value="custom">Custom</option>
        </select>
      </div>

      {/* Summary Stats */}
      <div className="summary-stats">
        <div className="stat-box">
          <h3>Total Spent</h3>
          <p className="stat-amount">$6,500.00</p>
        </div>
        <div className="stat-box">
          <h3>Average Per Day</h3>
          <p className="stat-amount">$30.95</p>
        </div>
        <div className="stat-box">
          <h3>Highest Expense</h3>
          <p className="stat-amount">$200.00</p>
        </div>
        <div className="stat-box">
          <h3>Budget Remaining</h3>
          <p className="stat-amount">$3,500.00</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-container">
        {/* Monthly Trend */}
        <div className="chart-card">
          <h2>Spending Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="spending" stroke="#667eea" />
              <Line type="monotone" dataKey="budget" stroke="#f39c12" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="chart-card">
          <h2>Spending by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Details */}
      <div className="category-details">
        <h2>Spending by Category</h2>
        <table className="details-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
              <th>Percentage</th>
              <th>Transactions</th>
            </tr>
          </thead>
          <tbody>
            {categoryData.map((item) => (
              <tr key={item.category}>
                <td>{item.category}</td>
                <td>${item.amount.toFixed(2)}</td>
                <td>{((item.amount / 1450) * 100).toFixed(1)}%</td>
                <td>5</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AnalyticsPage;
