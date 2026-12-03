import React from 'react';
import './Navbar.css';
import { FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdminOrOrganiser = user && (user.role === 'SuperAdmin' || user.role === 'EventOrganiser');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>EventSys</h1>
      </div>
      <ul className="navbar-links">
        <li><a href="/events">Event List</a></li>
        {isAdminOrOrganiser && (
          <>
            <li><a href="/event-create">Create Event</a></li>
            <li><a href="/event-update">Update Event</a></li>
            <li><a href="/reports">Reports</a></li>
          </>
        )}
        {!user ? (
          <li><a href="/login">Login / Register</a></li>
        ) : (
          <li>
            <a href="#logout" onClick={handleLogout}>
              Logout ({user.name} - {user.role})
            </a>
          </li>
        )}
      </ul>
      <div className="navbar-profile">
        <FaUserCircle size={30} />
      </div>
    </nav>
  );
};

export default Navbar;