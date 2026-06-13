import React from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/assets': 'Assets',
  '/inventory': 'Inventory',
  '/tickets': 'Tickets',
  '/profile': 'Profile'
};

const Navbar = ({ onToggleSidebar, user, onLogout }) => {
  const location = useLocation();
  const currentPage = pageTitles[location.pathname] ?? 'Dashboard';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button" onClick={onToggleSidebar} aria-label="Toggle navigation">
          ☰
        </button>
        <div>
          <p className="eyebrow">Operations portal</p>
          <h1>{currentPage}</h1>
        </div>
      </div>
      <div className="topbar-right">
        <div className="user-pill">
          <div>
            <strong>{user?.name ?? 'Demo User'}</strong>
            <p>{user?.role ?? 'Operations'}</p>
          </div>
        </div>
        <button className="ghost-button" onClick={onLogout}>Log out</button>
      </div>
    </header>
  );
};

export default Navbar;
