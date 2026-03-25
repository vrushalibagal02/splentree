import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

/**
 * Home Page Component
 * Landing page for unauthenticated users
 */
function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>🌳 Welcome to Spleentree</h1>
        <p className="tagline">Your Gamified Expense Tracker</p>
      </header>

      <section className="features">
        <div className="feature-card">
          <h3>💰 Track Expenses</h3>
          <p>Easily add, edit, and categorize your expenses</p>
        </div>
        <div className="feature-card">
          <h3>🎮 Gamification</h3>
          <p>Earn points, unlock badges, and level up</p>
        </div>
        <div className="feature-card">
          <h3>📊 Analytics</h3>
          <p>Visualize your spending patterns with charts</p>
        </div>
      </section>

      <section className="cta">
        <button
          className="btn-primary"
          onClick={() => navigate('/login')}
        >
          Get Started
        </button>
      </section>
    </div>
  );
}

export default HomePage;
