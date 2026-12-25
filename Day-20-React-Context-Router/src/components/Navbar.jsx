import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

// Exercise 2: Navigation bar using React Router NavLink
export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">Student Portal</Link>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/students">Student</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </nav>
      <div className="nav-actions">
        <button className="btn sm secondary" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>
        {isAuthenticated ? (
          <button className="btn sm danger" onClick={handleLogout}>
            Logout ({user.role})
          </button>
        ) : (
          <Link to="/login" className="btn sm">Login</Link>
        )}
      </div>
    </header>
  );
}
