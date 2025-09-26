import React from 'react';
import './Header.css';

const Header = ({ onMenuClick, isSidebarOpen }) => {
  return (
    <header className="site-header">
      <div
        className={`hamburger-icon ${isSidebarOpen ? 'open' : ''}`}
        onClick={onMenuClick}
        role="button"
        aria-label="Toggle menu"
      >
        <div className="bar1"></div>
        <div className="bar2"></div>
        <div className="bar3"></div>
      </div>
    </header>
  );
};

export default Header;