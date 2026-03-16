import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = ({ toggleTheme, darkMode }) => {
  return (
    <header className="header">
      <nav className="nav">
        <NavLink to="/" className="logo">John Carlo Portfolio</NavLink>
        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/reflection">Reflection</NavLink></li>
          <li><NavLink to="/skills">Skills</NavLink></li>
        </ul>
        <button onClick={toggleTheme} className="theme-toggle">
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  );
};

export default Header;