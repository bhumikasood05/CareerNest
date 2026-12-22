import { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  Award,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { APPLICATION_STATUSES, SKILL_CATEGORIES } from '../data/seedData';
import { formatDate } from '../utils/careerUtils';

const DONUT_COLORS = ['#a8a29e', '#0284c7', '#6d28d9', '#d96b27', '#0f5c47', '#d93046'];

function ChartTip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="chart-tooltip">
      <div className="font-semibold">{item.name}</div>
      <div className="text-muted">{item.value}</div>
    </div>
  );
}

export function ProgressPage() {
  const { workspace, metrics, actions } = useCareer();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Project');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const statusData = APPLICATION_STATUSES.map((status, idx) => ({
    name: status,
    value: workspace.applications.filter((a) => a.status === status).length,
    color: DONUT_COLORS[idx],
  })).filter((d) => d.value > 0);

  const skillByCategory = SKILL_CATEGORIES.map((cat) => {
    const items = workspace.skills.filter((s) => s.category === cat);
    const avg = items.length
      ? Math.round(items.reduce((sum, s) => sum + Number(s.proficiency || 0), 0) / items.length)
      : 0;
    return { category: cat.replace(' & Soft Skills', ''), avg };
  });

  const checklistDone = workspace.readinessChecklist.filter((i) => i.done).length;
  const checklistTotal = workspace.readinessChecklist.length;

  const handleAddWin = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    actions.addMilestone({ title: title.trim(), category, note: note.trim(), date });
    setTitle('');
    setNote('');
    setModalOpen(false);
    showToast('Logged career milestone');
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1>Career Progress &amp; Readiness</h1>
          <p>Measure both application outcomes and daily preparation momentum.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
          <Plus size={16} />
          Log Milestone
        </button>
      </div>

      {/* Readiness Hero Card */}
      <div
        className="card row-between"
        style={{
          background: 'linear-gradient(125deg, var(--color-primary-soft) 0%, var(--color-surface) 60%, var(--color-teal-soft) 100%)',
          borderColor: 'var(--color-primary-border)',
          gap: 24,
        }}
      >
        <div className="stack-sm" style={{ maxWidth: 560 }}>
          <StatusBadge tone="indigo">Holistic Readiness Index</StatusBadge>
          <h2 style={{ fontSize: '2.1rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
            {metrics.readinessScore} <span className="text-subtle" style={{ fontSize: '1.1rem', fontWeight: 500 }}>/ 100</span>
          </h2>
          <p className="text-sm text-muted">
            Balanced across active applications (25%), average skill mastery (30%), weekly study hours (20%), and placement readiness checklist (25%).
          </p>
        </div>
        <div style={{ minWidth: 220, flex: '1 1 220px', maxWidth: 300 }}>
          <div className="row-between text-xs text-muted" style={{ marginBottom: 6 }}>
            <span className="row" style={{ gap: 5 }}>
              <TrendingUp size={14} color="var(--color-teal)" />
              Overall Progress
            </span>
            <span className="font-semibold">{metrics.readinessScore}%</span>
          </div>
          <div className="progress-track progress-track-lg">
            <div className="progress-fill teal" style={{ width: `${metrics.readinessScore}%` }} />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Application Status Distribution</h2>
              <p className="card-description">Snapshot of your current search pipeline</p>
            </div>
          </div>
          {statusData.length === 0 ? (
            <p className="text-sm text-subtle">Add applications to generate the breakdown chart.</p>
          ) : (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={88}
                    paddingAngle={3}
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
          <div className="row-wrap" style={{ marginTop: 10, justifyContent: 'center' }}>
            {statusData.map((d) => (
              <span key={d.name} className="row text-xs text-muted" style={{ gap: 6 }}>
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    background: d.color,
                    display: 'inline-block',
                  }}
                />
                {d.name} ({d.value})
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Skill Mastery by Category</h2>
              <p className="card-description">Average proficiency percentage across domains</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillByCategory} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis
                  dataKey="category"
                  tick={{ fill: 'var(--color-text-subtle)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: 'var(--color-text-subtle)', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ChartTip />} cursor={{ fill: 'var(--color-surface-subtle)' }} />
                <Bar dataKey="avg" name="Avg Mastery (%)" fill="var(--color-teal)" radius={[7, 7, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Checklist + Timeline */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Placement Readiness Checklist</h2>
              <p className="card-description">
                {checklistDone} of {checklistTotal} essentials completed
              </p>
            </div>
            <StatusBadge tone={checklistDone === checklistTotal && checklistTotal > 0 ? 'teal' : 'indigo'}>
              {checklistTotal ? Math.round((checklistDone / checklistTotal) * 100) : 0}%
            </StatusBadge>
          </div>
          <div>
            {workspace.readinessChecklist.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => actions.toggleReadinessItem(item.id)}
                className="list-row"
                style={{
                  width: '100%',
                  background: 'transparent',
                  borderLeft: 'none',
                  borderRight: 'none',
                  borderTop: 'none',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                }}
              >
                {item.done ? (
                  <CheckCircle2 size={18} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                ) : (
                  <Circle size={18} color="var(--color-border-strong)" style={{ flexShrink: 0 }} />
                )}
                <span
                  className="text-sm font-medium"
                  style={{
                    textDecoration: item.done ? 'line-through' : 'none',
                    color: item.done ? 'var(--color-text-subtle)' : 'var(--color-text)',
                  }}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Career Wins Timeline</h2>
              <p className="card-description">Celebrate interviews, projects, offers &amp; skills</p>
            </div>
            <Award size={18} color="var(--color-primary)" />
          </div>
          {workspace.milestones.length === 0 ? (
            <p className="text-sm text-subtle">Log your first project launch, interview invite, or skill win.</p>
          ) : (
            <div className="timeline">
              {workspace.milestones.map((win) => (
                <div key={win.id} className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="row-between" style={{ alignItems: 'flex-start' }}>
                    <div>
                      <div className="font-semibold text-sm">{win.title}</div>
                      <div className="row-wrap" style={{ gap: 6, marginTop: 4 }}>
                        <StatusBadge tone="indigo">{win.category}</StatusBadge>
                        <span className="text-xs text-subtle">{formatDate(win.date)}</span>
                      </div>
                      {win.note && (
                        <p className="text-xs text-muted" style={{ marginTop: 5 }}>
                          {win.note}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      className="btn-icon"
                      style={{ padding: 4, color: 'var(--color-text-subtle)' }}
                      onClick={() => actions.deleteMilestone(win.id)}
                      aria-label={`Delete milestone ${win.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Log Career Milestone"
        subtitle="Record wins to track your long-term growth."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="milestone-form" className="btn btn-primary">
              Save Milestone
            </button>
          </>
        }
      >
        <form id="milestone-form" className="form-grid" onSubmit={handleAddWin}>
          <div className="form-field full">
            <label className="form-label" htmlFor="win-title">Milestone Title *</label>
            <input
              id="win-title"
              className="form-input"
              required
              placeholder="e.g., Cleared technical round at Postman"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="win-cat">Type</label>
            <select id="win-cat" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Offer">Offer</option>
              <option value="Interview">Interview</option>
              <option value="Project">Project</option>
              <option value="Skill">Skill</option>
              <option value="Certification">Certification</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="win-date">Date</label>
            <input id="win-date" type="date" className="form-input" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="form-field full">
            <label className="form-label" htmlFor="win-note">Short Note</label>
            <textarea
              id="win-note"
              className="form-textarea"
              placeholder="What went well or what you learned..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
