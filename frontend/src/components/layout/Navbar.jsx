import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiMoon, FiSun } from 'react-icons/fi';
import { getProfile, getSettings, saveSettings } from '../../utils/storage';

const Navbar = ({ onOpenMobile }) => {
  const [profile, setProfile] = useState(getProfile());
  const [settings, setSettings] = useState(getSettings());
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleUpdate = () => {
      setProfile(getProfile());
      setSettings(getSettings());
    };
    window.addEventListener('cyclewise_data_updated', handleUpdate);
    return () => window.removeEventListener('cyclewise_data_updated', handleUpdate);
  }, []);

  const toggleTheme = () => {
    const currentSettings = getSettings();
    const newTheme = currentSettings.theme === 'dark' ? 'light' : 'dark';
    const updated = { ...currentSettings, theme: newTheme };
    setSettings(updated);
    saveSettings(updated);
  };

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard': return 'Dashboard';
      case '/calendar': return 'Monthly Calendar';
      case '/tracking': return 'Daily Tracking';
      case '/history': return 'Cycle History';
      case '/profile': return 'My Profile';
      case '/settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  const userInitial = (profile.name || 'User').charAt(0).toUpperCase();

  return (
    <header className="cw-navbar">
      <div className="cw-navbar-left">
        <button
          className="cw-btn-icon cw-menu-btn"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
        >
          <FiMenu />
        </button>
        <h1 className="cw-display cw-navbar-title">{getPageTitle()}</h1>
      </div>

      <div className="cw-navbar-right">
        {/* Theme Toggle Button */}
        <button className="cw-icon-button" onClick={toggleTheme} aria-label="Toggle theme">
          {settings.theme === 'dark' ? <FiSun size={15} color="var(--color-amber)" /> : <FiMoon size={15} color="var(--color-plum)" />}
        </button>

        {/* User Profile Pill */}
        <NavLink to="/profile" className="cw-user-avatar-btn">
          <span>{userInitial}</span>
        </NavLink>
      </div>

      <style>{`
        .cw-navbar {
          height: var(--navbar-height);
          background: var(--bg-primary);
          border-bottom: 1px solid var(--border-color);
          padding: 0 2.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 99;
          transition: background var(--transition-normal);
        }

        .cw-navbar-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .cw-menu-btn {
          display: none;
        }

        .cw-navbar-title {
          font-size: 1.5rem;
          font-weight: 500;
          color: var(--text-main);
          margin: 0;
        }

        .cw-navbar-right {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .cw-icon-button {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: var(--bg-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-main);
          transition: all var(--transition-fast);
        }

        .cw-icon-button:hover {
          border-color: var(--color-primary);
        }

        .cw-user-avatar-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--color-primary-light);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-primary);
          font-weight: 600;
          font-size: 13px;
          text-decoration: none;
          transition: all var(--transition-fast);
        }

        .cw-user-avatar-btn:hover {
          opacity: 0.88;
        }

        @media (max-width: 992px) {
          .cw-navbar {
            padding: 0 1.25rem;
          }
          .cw-menu-btn {
            display: inline-flex;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
