import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Assets', path: '/assets' },
  { label: 'Inventory', path: '/inventory' },
  { label: 'Tickets', path: '/tickets' },
  { label: 'Profile', path: '/profile' }
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div>
          <div className="brand-block">
            <p className="eyebrow">Knovista</p>
            <h2>Frontend UI</h2>
            <p className="muted">Mock-backed operations workspace</p>
          </div>
          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="sidebar-footer">
          <p className="muted">Backend integration pending</p>
          <span>Mock JSON mode enabled</span>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
