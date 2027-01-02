import React, { useState } from 'react';
import {
  LayoutGrid, Users, Calendar, CalendarCheck, UserCheck,
  BedDouble, FileText, Scan, FlaskConical, BarChart3, Bell, LogOut, Menu, X
} from 'lucide-react';

export const NAV_ITEMS = [
  { route: 'dashboard', label: 'Dashboard', icon: <LayoutGrid size={15} /> },
  { route: 'patients', label: 'Patient Management', icon: <Users size={15} /> },
  { route: 'appointments', label: 'Appointments', icon: <Calendar size={15} /> },
  { route: 'followups', label: 'Follow-ups', icon: <CalendarCheck size={15} /> },
  { route: 'opd', label: 'OPD', icon: <UserCheck size={15} /> },
  { route: 'ipd', label: 'IPD', icon: <BedDouble size={15} /> },
  { route: 'billings', label: 'Billings', icon: <FileText size={15} /> },
  { route: 'radiology', label: 'Radiology', icon: <Scan size={15} /> },
  { route: 'laboratory', label: 'Laboratory', icon: <FlaskConical size={15} /> },
  { route: 'reports', label: 'Reports', icon: <BarChart3 size={15} /> },
];

export const Topbar = ({ currentRoute, onNavigate, hidden }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTab =
    ['add-patient', 'fertility-assessment', 'investigations', 'treatments'].includes(currentRoute)
      ? 'patients'
      : currentRoute;

  const handleMobileNavigate = (route) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className={`topbar ${hidden ? 'topbar--hidden' : ''}`}>
        <div className="topbar-left">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="brand" onClick={() => handleMobileNavigate('dashboard')}>
            <img src="/bloomlife-logo.png" alt="BloomLife Hospital" className="brand-logo-img" />
            <span className="brand-sub">Reproductive Medicine</span>
          </div>
        </div>

      <nav className="nav-pill-group">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.route}
            className={`nav-item ${activeTab === item.route ? 'active' : ''}`}
            onClick={() => onNavigate(item.route)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="topbar-right">
        <button className="header-bell-btn" title="Notifications">
          <Bell size={16} />
          <span className="header-bell-badge">3</span>
        </button>
        <div className="user-pill" title="Dr. Ananya Sharma">
          <span className="user-initials">AS</span>
          <div className="user-meta">
            <span className="user-name">Dr. Ananya Sharma</span>
            <span className="user-role">Administrator</span>
          </div>
        </div>
        <button className="header-logout-btn" title="Logout">
          <LogOut size={16} />
        </button>
      </div>
    </header>

    {mobileMenuOpen && (
      <div className="mobile-nav-backdrop" onClick={() => setMobileMenuOpen(false)}>
        <nav
          className="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                type="button"
                className={`mobile-nav-item ${activeTab === item.route ? 'active' : ''}`}
                onClick={() => handleMobileNavigate(item.route)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    )}
    </>
  );
};

export const BottomHeader = ({ currentRoute, onNavigate, visible }) => {
  const activeTab =
    ['add-patient', 'fertility-assessment', 'investigations', 'treatments'].includes(currentRoute)
      ? 'patients'
      : currentRoute;

  return (
    <footer className={`bottom-header ${visible ? 'bottom-header--visible' : ''}`} style={{ justifyContent: 'center' }}>
      <nav className="main-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.route}
            className={`nav-item ${activeTab === item.route ? 'active' : ''}`}
            onClick={() => onNavigate(item.route)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </footer>
  );
};
