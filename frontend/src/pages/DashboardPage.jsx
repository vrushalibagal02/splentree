import React, { useEffect, useState } from 'react';
import './DashboardPage.css';

/**
 * Dashboard Page Component
 * Main dashboard showing overview of user's finances and gamification stats
 */
function DashboardPage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch dashboard data from API
    // const fetchDashboard = async () => {
    //   try {
    //     const data = await expenseService.getDashboard();
    //     setDashboardData(data);
    //   } catch (error) {
    //     console.error('Failed to fetch dashboard:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchDashboard();

    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) return <div className="dashboard-page">Loading...</div>;

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>

      <div className="dashboard-grid">
        {/* Total Spent Card */}
        <div className="stats-card">
          <h3>Total Spent This Month</h3>
          <p className="stat-value">$1,250.00</p>
          <p className="stat-label">Up 15% from last month</p>
        </div>

        {/* Points Card */}
        <div className="stats-card highlight">
          <h3>Your Points</h3>
          <p className="stat-value">2,450</p>
          <p className="stat-label">🔥 Keep saving to earn more!</p>
        </div>

        {/* Level Card */}
        <div className="stats-card">
          <h3>Current Level</h3>
          <p className="stat-value">Level 5</p>
          <p className="stat-label">750 XP to next level</p>
        </div>

        {/* Badges Card */}
        <div className="stats-card">
          <h3>Badges Earned</h3>
          <p className="stat-value">12</p>
          <p className="stat-label">Great progress! 🎖️</p>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button className="action-btn">+ Add Expense</button>
          <button className="action-btn">View Analytics</button>
          <button className="action-btn">Check Badges</button>
        </div>
      </section>

      {/* Recent Expenses */}
      <section className="recent-section">
        <h2>Recent Expenses</h2>
        <table className="expenses-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-03-20</td>
              <td>Food</td>
              <td>Lunch</td>
              <td>$15.00</td>
            </tr>
            <tr>
              <td>2024-03-19</td>
              <td>Transport</td>
              <td>Gas</td>
              <td>$40.00</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default DashboardPage;
