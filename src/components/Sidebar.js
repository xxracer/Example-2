import React from 'react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <ul className="sidebar-links">
          <li>
            <a href="#programs" onClick={onClose}>Programs</a>
            <ul className="sidebar-sub-links">
              <li><a href="#programs" onClick={onClose}>Kids Program</a></li>
              <li><a href="#programs" onClick={onClose}>Adult Program</a></li>
              <li><a href="#programs" onClick={onClose}>Competition Training</a></li>
              {/* Add more sub-items if needed */}
            </ul>
          </li>
          <li><a href="#schedule" onClick={onClose}>Schedule</a></li>
          <li><a href="#instructors" onClick={onClose}>Instructors</a></li>
          <li><a href="#facility" onClick={onClose}>Our Facility</a></li>
          <li>
            <a href="#more" onClick={onClose}>More</a>
            <ul className="sidebar-sub-links">
               <li><a href="#reviews" onClick={onClose}>Reviews</a></li>
               <li><a href="#faq" onClick={onClose}>FAQ</a></li>
               <li><a href="#contact" onClick={onClose}>Contact</a></li>
            </ul>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;