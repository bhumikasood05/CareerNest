import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';

export function WelcomePage() {
  const { workspace, actions } = useCareer();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(workspace.profile.name || '');
  const [college, setCollege] = useState(workspace.profile.college || '');
  const [targetRole, setTargetRole] = useState(workspace.profile.targetRole || '');
  const [weeklyStudyGoalHours, setWeeklyStudyGoalHours] = useState(
    workspace.preferences.weeklyStudyGoalHours || 14
  );

  const finish = (useDemo) => {
    actions.completeOnboarding({
      name,
      college,
      targetRole,
      weeklyStudyGoalHours,
      useDemo,
    });
    showToast(useDemo ? 'Workspace loaded with sample data' : 'Fresh workspace created');
    navigate('/');
  };

  return (
    <div className="welcome-page">
      <div className="welcome-hero">
        <div className="row" style={{ gap: 11 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.22)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <Compass size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem' }}>
              CareerNest
            </div>
            <div style={{ fontSize: '0.72rem', opacity: 0.8 }}>
              Your Career. Your Growth. Your Future.
            </div>
          </div>
        </div>

        <div className="stack" style={{ maxWidth: 460, margin: '48px 0' }}>
          <h1 style={{ color: '#fff', fontSize: '2.3rem', lineHeight: 1.15, fontWeight: 800 }}>
            One calm workspace for your entire career journey.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.98rem' }}>
            Stop juggling disconnected spreadsheets, sticky notes, and job portals. Track internships, build target skills, plan weekly study blocks, and measure placement readiness in one place.
          </p>
          <div className="stack-sm" style={{ marginTop: 8 }}>
            {[
              'Dual-view Internship Tracker (Table + Kanban + CSV)',
              'Role-linked Skill Roadmaps with milestone checklists',
              'Weekly Learning Planner & live Readiness Score',
            ].map((point) => (
              <div key={point} className="row" style={{ gap: 9, color: 'rgba(255,255,255,0.92)', fontSize: '0.88rem' }}>
                <CheckCircle2 size={17} color="#5eead4" style={{ flexShrink: 0 }} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)' }}>
          Auspify Technologies UI/UX Development Internship · Task 6 Case Study by Bhumika Sood
        </div>
      </div>

      <div className="welcome-form-side">
        <div className="card welcome-card stack-lg" style={{ padding: 28 }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Set up your workspace</h2>
            <p className="text-sm text-muted" style={{ marginTop: 4 }}>
              No signup walls — everything stays privately in your browser.
            </p>
          </div>

          <div className="stack">
            <div className="form-field">
              <label className="form-label" htmlFor="ob-name">Your Name</label>
              <input
                id="ob-name"
                className="form-input"
                placeholder="e.g., Bhumika Sood"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="ob-college">Degree / College</label>
              <input
                id="ob-college"
                className="form-input"
                placeholder="e.g., B.Tech Computer Science"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="ob-role">Target Role</label>
              <input
                id="ob-role"
                className="form-input"
                placeholder="e.g., Frontend / UI-UX Engineering Intern"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="ob-goal">Weekly Study Goal (hours)</label>
              <input
                id="ob-goal"
                type="number"
                min="2"
                max="50"
                className="form-input"
                value={weeklyStudyGoalHours}
                onChange={(e) => setWeeklyStudyGoalHours(e.target.value)}
              />
            </div>
          </div>

          <div className="stack-sm">
            <button type="button" className="btn btn-primary" onClick={() => finish(true)} style={{ width: '100%', padding: '11px 16px' }}>
              <Sparkles size={16} />
              Launch with Sample Data
              <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => finish(false)} style={{ width: '100%' }}>
              Start with Blank Workspace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
