import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

/**
 * Sidebar Component
 * Provides quick navigation menu
 */
function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Expenses', path: '/expenses', icon: '💰' },
    { label: 'Analytics', path: '/analytics', icon: '📈' },
    { label: 'Gamification', path: '/gamification', icon: '🎮' },
    { label: 'Categories', path: '/categories', icon: '🏷️' },
  ];

  return (
    <aside className="sidebar">
      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.path}>
            <button onClick={() => navigate(item.path)}>
              {item.icon} {item.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
