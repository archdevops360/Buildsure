import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, LogOut, Building2 } from 'lucide-react';

export default function Header({ onLogout }) {
  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="brand-logo" style={{ textDecoration: 'none' }}>
          <div className="brand-logo-icon">
            <Building2 size={20} />
          </div>
          <span>BuildSure <span style={{ color: '#00A389' }}>360</span></span>
        </Link>
      </div>

      <div className="header-right">
        <button className="icon-btn" title="Notifications">
          <Bell size={18} />
          <span className="notification-badge"></span>
        </button>

        <button className="btn-logout" onClick={onLogout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
