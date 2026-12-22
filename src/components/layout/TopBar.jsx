import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, Plus, Search } from 'lucide-react';
import { useCareer } from '../../context/CareerContext';
import { getInitials } from '../../utils/careerUtils';

const ROUTE_META = {
  '/': { title: 'Overview', subtitle: 'Your career command center at a glance' },
  '/internships': { title: 'Internship Tracker', subtitle: 'Manage applications, stages & deadlines' },
  '/skills': { title: 'Skill Development', subtitle: 'Build role-ready competencies & milestones' },
  '/planner': { title: 'Learning Planner', subtitle: 'Balance weekly study blocks & career tasks' },
  '/progress': { title: 'Career Progress', subtitle: 'Track readiness score, momentum & wins' },
  '/profile': { title: 'Profile', subtitle: 'Academic identity & portfolio links' },
  '/settings': { title: 'Settings', subtitle: 'Theme, study targets & data backup' },
};

export function TopBar({ onMenuClick, onOpenCommand }) {
  const { pathname } = useLocation();
  const { workspace, actions } = useCareer();
  const meta = ROUTE_META[pathname] || ROUTE_META['/'];
  const isDark = workspace.preferences?.theme === 'dark';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="btn-icon btn-icon-bordered mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
        <div style={{ minWidth: 0 }}>
          <div className="topbar-title truncate">{meta.title}</div>
          <div className="topbar-subtitle truncate">{meta.subtitle}</div>
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="cmd-trigger"
          onClick={onOpenCommand}
          aria-label="Open quick jump command palette"
        >
          <span className="row" style={{ gap: 7 }}>
            <Search size={14} />
            <span className="cmd-trigger-text">Quick jump...</span>
          </span>
          <kbd className="kbd">Ctrl K</kbd>
        </button>
        <Link to="/internships" className="btn btn-primary btn-sm">
          <Plus size={15} />
          <span className="avatar-name-hide">Track Role</span>
        </Link>
        <button
          type="button"
          className="btn-icon btn-icon-bordered"
          onClick={actions.toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <Link to="/profile" className="avatar-btn" aria-label="Open profile">
          <div className="avatar-circle">{getInitials(workspace.profile.name)}</div>
          <span className="text-sm font-medium avatar-name-hide" style={{ paddingRight: 2 }}>
            {workspace.profile.name.split(' ')[0]}
          </span>
        </Link>
      </div>
    </header>
  );
}
