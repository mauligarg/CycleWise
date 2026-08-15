import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiGrid,
  FiCalendar,
  FiEdit3,
  FiClock,
  FiPieChart,
  FiUser,
  FiLogOut,
  FiX,
  FiHeart
} from 'react-icons/fi';
import { getSettings, logoutUser, getPeriodRecords, getProfile } from '../../utils/storage';
import { calculateCycleStats } from '../../utils/cycleCalculations';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { path: '/tracking', label: 'Daily Log', icon: FiEdit3 },
  { path: '/calendar', label: 'Calendar', icon: FiCalendar },
  { path: '/history', label: 'Cycle History', icon: FiClock },
];

const PHASES = [
  { key: "menstrual", label: "Menstrual", range: [1, 5], color: "var(--phase-menstrual)" },
  { key: "follicular", label: "Follicular", range: [6, 13], color: "var(--phase-follicular)" },
  { key: "ovulation", label: "Ovulation", range: [14, 16], color: "var(--phase-ovulation)" },
  { key: "luteal", label: "Luteal", range: [17, 30], color: "var(--phase-luteal)" },
];

function MiniPhaseRing({ day = 1, avgCycleLength = 28, currentPhaseName = 'Follicular', size = 44 }) {
  const strokeWidth = 5;
  const r = (size - strokeWidth) / 2;
  const cx = size / 2, cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const markerFrac = (day - 0.5) / avgCycleLength;
  const markerAngle = markerFrac * 360 - 90;
  const markerRad = (markerAngle * Math.PI) / 180;
  const mx = cx + r * Math.cos(markerRad);
  const my = cy + r * Math.sin(markerRad);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--bg-surface-hover)" strokeWidth={strokeWidth} />
      {PHASES.map((p) => {
        const startFrac = (p.range[0] - 1) / avgCycleLength;
        const endFrac = p.range[1] / avgCycleLength;
        const startAngle = startFrac * 360 - 90 + 3;
        const endAngle = endFrac * 360 - 90 - 3;
        const len = Math.max(0, ((endAngle - startAngle) / 360) * circumference);
        const offset = ((startAngle + 90) / 360) * circumference;
        const isActive = p.key === (currentPhaseName || '').toLowerCase();
        return (
          <circle
            key={p.key}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={p.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${len} ${circumference}`}
            strokeDashoffset={-offset}
            strokeLinecap="round"
            opacity={isActive ? 1 : 0.4}
          />
        );
      })}
      <circle cx={mx} cy={my} r={3} fill="var(--bg-surface)" stroke="var(--color-primary)" strokeWidth={2} />
    </svg>
  );
}

const Sidebar = ({ isMobileOpen, onCloseMobile }) => {
  const [settings, setSettings] = useState(getSettings());
  const [stats, setStats] = useState(calculateCycleStats(getPeriodRecords(), getProfile()));
  const navigate = useNavigate();

  useEffect(() => {
    const handleUpdate = () => {
      setSettings(getSettings());
      setStats(calculateCycleStats(getPeriodRecords(), getProfile()));
    };
    window.addEventListener('cyclewise_data_updated', handleUpdate);
    return () => window.removeEventListener('cyclewise_data_updated', handleUpdate);
  }, []);

  const handleLogout = () => {
    logoutUser();
    if (onCloseMobile) onCloseMobile();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="sidebar-mobile-backdrop"
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(36, 31, 33, 0.4)',
            zIndex: 998,
            backdropFilter: 'blur(3px)'
          }}
        />
      )}

      <aside className={`cw-sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        {/* Brand Header */}
        <div className="cw-sidebar-header">
          <NavLink to="/dashboard" className="cw-brand" onClick={onCloseMobile}>
            <div className="cw-brand-logo">
              <FiHeart size={16} color="#ffffff" fill="#ffffff" />
            </div>
            <div className="cw-brand-text">
              <span className="cw-brand-title cw-display">CycleWise</span>
              <span className="cw-brand-tagline">Cycle & Wellness</span>
            </div>
          </NavLink>
          <button className="cw-sidebar-close" onClick={onCloseMobile} aria-label="Close Sidebar">
            <FiX />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="cw-sidebar-nav">
          <div className="cw-nav-group-label cw-mono">HEALTH MENU</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `cw-nav-item ${isActive ? 'active' : ''}`
                }
                onClick={onCloseMobile}
              >
                <Icon className="cw-nav-icon" size={16} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Actions & Current Cycle Indicator */}
        <div className="cw-sidebar-footer">
          <div className="cw-sidebar-cycle-mini">
            <MiniPhaseRing
              day={stats.currentCycleDay}
              avgCycleLength={stats.avgCycleLength}
              currentPhaseName={stats.currentPhase?.name}
            />
            <div className="cw-mini-info">
              <div className="day-text">Day {stats.currentCycleDay}</div>
              <div className="phase-text">{stats.currentPhase?.name || 'Follicular'} phase</div>
            </div>
          </div>

          <div className="cw-footer-btn-row">
            <button className="cw-logout-btn" onClick={handleLogout}>
              <FiLogOut />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </aside>

      <style>{`
        .cw-sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          z-index: 999;
          transition: transform var(--transition-normal);
          padding: 1.25rem 0.85rem;
        }

        .cw-sidebar-header {
          height: 52px;
          padding: 0 0.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .cw-brand {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .cw-brand-logo {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          background: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cw-brand-text {
          display: flex;
          flex-direction: column;
        }

        .cw-brand-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.1;
        }

        .cw-brand-tagline {
          font-size: 0.68rem;
          color: var(--text-muted);
        }

        .cw-sidebar-close {
          display: none;
          font-size: 1.2rem;
          color: var(--text-muted);
          padding: 0.25rem;
        }

        .cw-sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          overflow-y: auto;
        }

        .cw-nav-group-label {
          font-size: 10.5px;
          letter-spacing: 0.08em;
          color: var(--text-light);
          padding: 0 0.5rem;
          margin-bottom: 0.5rem;
        }

        .cw-nav-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.6rem 0.75rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          font-weight: 500;
          font-size: 0.85rem;
          transition: all var(--transition-fast);
        }

        .cw-nav-item:hover {
          background: var(--bg-surface-hover);
          color: var(--text-main);
        }

        .cw-nav-item.active {
          background: var(--color-primary-light);
          color: var(--color-primary);
          font-weight: 600;
        }

        .cw-sidebar-footer {
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .cw-sidebar-cycle-mini {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.4rem 0.5rem;
        }

        .cw-mini-info {
          display: flex;
          flex-direction: column;
        }

        .cw-mini-info .day-text {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .cw-mini-info .phase-text {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: capitalize;
        }

        .cw-footer-btn-row {
          display: flex;
          align-items: center;
          width: 100%;
        }

        .cw-logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.825rem;
          font-weight: 500;
          color: var(--text-muted);
          transition: all var(--transition-fast);
        }

        .cw-logout-btn:hover {
          background: var(--bg-surface-hover);
          color: var(--color-rose-dark);
        }

        @media (max-width: 992px) {
          .cw-sidebar {
            transform: translateX(-100%);
          }
          .cw-sidebar.mobile-open {
            transform: translateX(0);
          }
          .cw-sidebar-close {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
