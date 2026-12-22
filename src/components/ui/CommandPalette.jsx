import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  LayoutDashboard,
  Briefcase,
  Sparkles,
  CalendarClock,
  TrendingUp,
  UserCircle,
  Settings,
  Sun,
  Moon,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { useCareer } from '../../context/CareerContext';

export function CommandPalette({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { workspace, actions } = useCareer();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const items = useMemo(() => {
    const isDark = workspace.preferences?.theme === 'dark';
    const base = [
      { id: 'nav-dash', group: 'Navigate', label: 'Overview Dashboard', icon: LayoutDashboard, run: () => navigate('/') },
      { id: 'nav-int', group: 'Navigate', label: 'Internship Tracker', icon: Briefcase, run: () => navigate('/internships') },
      { id: 'nav-sk', group: 'Navigate', label: 'Skill Development', icon: Sparkles, run: () => navigate('/skills') },
      { id: 'nav-plan', group: 'Navigate', label: 'Learning Planner', icon: CalendarClock, run: () => navigate('/planner') },
      { id: 'nav-prog', group: 'Navigate', label: 'Career Progress', icon: TrendingUp, run: () => navigate('/progress') },
      { id: 'nav-prof', group: 'Navigate', label: 'Profile', icon: UserCircle, run: () => navigate('/profile') },
      { id: 'nav-set', group: 'Navigate', label: 'Settings', icon: Settings, run: () => navigate('/settings') },
      { id: 'nav-wel', group: 'Navigate', label: 'Onboarding Preview', icon: Compass, run: () => navigate('/welcome') },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        icon: isDark ? Sun : Moon,
        run: () => actions.toggleTheme(),
      },
    ];

    const appMatches = workspace.applications.slice(0, 6).map((app) => ({
      id: `app-${app.id}`,
      group: 'Applications',
      label: `${app.company} — ${app.role}`,
      meta: app.status,
      icon: Briefcase,
      run: () => navigate('/internships'),
    }));

    const skillMatches = workspace.skills.slice(0, 4).map((sk) => ({
      id: `sk-${sk.id}`,
      group: 'Skills',
      label: sk.name,
      meta: `${sk.proficiency}%`,
      icon: Sparkles,
      run: () => navigate('/skills'),
    }));

    const all = [...base, ...appMatches, ...skillMatches];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.meta || '').toLowerCase().includes(q)
    );
  }, [workspace, actions, navigate, query]);

  if (!isOpen) return null;

  const grouped = items.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-panel">
        <div className="cmd-input-wrap">
          <Search size={17} color="var(--color-text-subtle)" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Jump to a page, application, skill, or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="kbd">ESC</kbd>
        </div>
        <div className="cmd-results">
          {items.length === 0 ? (
            <div className="text-sm text-subtle" style={{ padding: '24px 16px', textAlign: 'center' }}>
              No results matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            Object.entries(grouped).map(([group, groupItems]) => (
              <div key={group} style={{ marginBottom: 8 }}>
                <div className="cmd-group-label">{group}</div>
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="cmd-item"
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                    >
                      <span className="cmd-item-left">
                        <Icon size={15} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="cmd-item-right">
                        {item.meta && <span className="badge badge-neutral">{item.meta}</span>}
                        <ArrowRight size={13} />
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
