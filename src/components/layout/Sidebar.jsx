import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Sparkles,
  CalendarClock,
  TrendingUp,
  UserCircle,
  Settings,
  Compass,
  X,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

const PRIMARY_LINKS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/internships', label: 'Internships', icon: Briefcase, badgeKey: 'applications' },
  { to: '/skills', label: 'Skills', icon: Sparkles, badgeKey: 'skills' },
  { to: '/planner', label: 'Learning Planner', icon: CalendarClock },
  { to: '/progress', label: 'Career Progress', icon: TrendingUp },
];

const SECONDARY_LINKS = [
  { to: '/profile', label: 'Profile', icon: UserCircle },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ isOpen, onClose }) {
  const { workspace } = useCareer();

  const getBadge = (key) => {
    if (key === 'applications') return workspace.applications.length;
    if (key === 'skills') return workspace.skills.length;
    return null;
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="row-between" style={{ paddingRight: 4 }}>
          <div className="sidebar-brand">
            <div className="sidebar-brand-mark" aria-hidden="true">
              <Compass size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="sidebar-brand-name">CareerNest</div>
              <div className="sidebar-brand-sub">Student Career OS</div>
            </div>
          </div>
          {isOpen && (
            <button
              type="button"
              className="btn-icon mobile-menu-btn"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="sidebar-nav">
          {PRIMARY_LINKS.map((item) => {
            const Icon = item.icon;
            const badge = item.badgeKey ? getBadge(item.badgeKey) : null;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.label}</span>
                {badge !== null && <span className="nav-item-badge">{badge}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-nav-bottom">
          <div className="sidebar-section-label" style={{ paddingTop: 4 }}>
            Account
          </div>
          {SECONDARY_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
          <NavLink
            to="/welcome"
            onClick={onClose}
            className="nav-item"
            style={{ marginTop: 6, fontSize: '0.8rem', color: 'var(--color-text-subtle)' }}
          >
            <span>Onboarding Preview</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
