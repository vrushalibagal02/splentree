import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

/**
 * Header Component
 * Displays navigation and user profile menu
 */
function Header() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">🌳 Spleentree</h1>
        <nav className="nav">
          <button onClick={() => navigate('/dashboard')}>Dashboard</button>
          <button onClick={() => navigate('/expenses')}>Expenses</button>
          <button onClick={() => navigate('/analytics')}>Analytics</button>
          <button onClick={() => navigate('/gamification')}>Gamification</button>
        </nav>
        <div className="user-menu">
          <button
            className="user-toggle"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            👤 Profile
          </button>
          {showUserMenu && (
            <div className="dropdown-menu">
              <button onClick={() => navigate('/profile')}>My Profile</button>
              <button onClick={() => navigate('/settings')}>Settings</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
