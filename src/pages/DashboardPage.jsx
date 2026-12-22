import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from 'recharts';
import {
  Briefcase,
  CalendarClock,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Clock,
  CheckCircle2,
  Circle,
  Award,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { ReadinessRing } from '../components/ui/ReadinessRing';
import { CompanyAvatar } from '../components/ui/CompanyAvatar';
import {
  getDeadlineMeta,
  getStatusTone,
  getPriorityTone,
} from '../utils/careerUtils';
import { APPLICATION_STATUSES, DAYS_OF_WEEK } from '../data/seedData';

const STAGE_COLORS = {
  Saved: '#94a3b8',
  Applied: '#0ea5e9',
  Assessment: '#8b5cf6',
  Interview: '#f59e0b',
  Offer: '#14b8a6',
  Rejected: '#f43f5e',
};

function CustomChartTooltip({ active, payload, label, suffix = '' }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="font-semibold" style={{ marginBottom: 2 }}>
        {label}
      </div>
      <div className="text-muted">
        {payload[0].value}
        {suffix}
      </div>
    </div>
  );
}

export function DashboardPage() {
  const { workspace, metrics, actions } = useCareer();
  const firstName = workspace.profile.name.split(' ')[0] || 'there';

  const funnelData = APPLICATION_STATUSES.map((status) => ({
    status,
    count: workspace.applications.filter((a) => a.status === status).length,
  }));

  const weeklyHoursData = DAYS_OF_WEEK.map((day) => {
    const dayTasks = workspace.tasks.filter((t) => t.day === day);
    const completed = dayTasks
      .filter((t) => t.completed)
      .reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
    return { day, hours: Math.round(completed * 10) / 10 };
  });

  const upcomingDeadlines = [...workspace.applications]
    .filter((a) => a.deadline && a.status !== 'Rejected' && a.status !== 'Offer')
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 4);

  const focusTasks = workspace.tasks.slice(0, 5);
  const weeklyGoal = Number(workspace.preferences?.weeklyStudyGoalHours) || 14;
  const goalPct = Math.min(100, Math.round((metrics.completedHours / weeklyGoal) * 100));
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });

  return (
    <div className="stack-lg">
      {/* Premium Hero Banner */}
      <section className="hero-banner" aria-label="Welcome summary">
        <div style={{ maxWidth: 620 }}>
          <div className="hero-eyebrow">
            <Sparkles size={12} />
            {todayLabel} · Auspify Task 6 Case Study
          </div>
          <h1 style={{ fontSize: '1.78rem', fontWeight: 800, lineHeight: 1.18 }}>
            {greeting}, {firstName}
          </h1>
          <p className="text-sm text-muted" style={{ marginTop: 6 }}>
            Target role:{' '}
            <strong style={{ color: 'var(--color-text)' }}>{workspace.profile.targetRole}</strong>
            {' · '}
            {metrics.interviewsCount > 0
              ? `${metrics.interviewsCount} active interview${metrics.interviewsCount === 1 ? '' : 's'} in motion.`
              : 'Stay consistent with applications and daily skill blocks.'}
          </p>
          <div className="row-wrap" style={{ marginTop: 16 }}>
            <Link to="/internships" className="btn btn-primary btn-sm">
              <Briefcase size={15} />
              Manage Pipeline
            </Link>
            <Link to="/planner" className="btn btn-secondary btn-sm">
              <CalendarClock size={15} />
              Plan Week
            </Link>
            <Link to="/progress" className="btn btn-ghost btn-sm">
              Analytics <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <Link to="/progress" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <ReadinessRing value={metrics.readinessScore} size={108} stroke={9} />
        </Link>
      </section>

      {/* KPI Cards */}
      <section className="grid-4" aria-label="Key career metrics">
        <StatCard
          label="Active Applications"
          value={metrics.activeApplications}
          icon={Briefcase}
          tone="indigo"
          meta={`${metrics.totalApplications} total tracked · ${metrics.offersCount} offer${metrics.offersCount === 1 ? '' : 's'}`}
        />
        <StatCard
          label="Interviews Scheduled"
          value={metrics.interviewsCount}
          icon={Award}
          tone="amber"
          meta={metrics.interviewsCount > 0 ? 'Keep prep notes updated' : 'Move apps forward to prep'}
        />
        <StatCard
          label="Avg Skill Mastery"
          value={`${metrics.avgSkillProficiency}%`}
          icon={Sparkles}
          tone="teal"
          meta={`Across ${workspace.skills.length} tracked skill${workspace.skills.length === 1 ? '' : 's'}`}
        />
        <StatCard
          label="Study Hours This Week"
          value={`${metrics.completedHours}h`}
          icon={Clock}
          tone="sky"
          meta={`${goalPct}% of ${weeklyGoal}h weekly goal`}
        />
      </section>

      {/* Analytics Row */}
      <section className="grid-asymmetric">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Application Pipeline Breakdown</h2>
              <p className="card-description">Current distribution across hiring stages</p>
            </div>
            <Link to="/internships" className="btn btn-ghost btn-sm">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {workspace.applications.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="No applications yet"
              description="Add your first internship or job role to visualize your hiring pipeline."
              action={
                <Link to="/internships" className="btn btn-primary btn-sm">
                  Add Application
                </Link>
              }
            />
          ) : (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis
                    dataKey="status"
                    tick={{ fill: 'var(--color-text-subtle)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: 'var(--color-text-subtle)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomChartTooltip suffix=" role(s)" />} cursor={{ fill: 'var(--color-surface-subtle)' }} />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={44}>
                    {funnelData.map((entry) => (
                      <Cell key={entry.status} fill={STAGE_COLORS[entry.status]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Weekly Study Momentum</h2>
              <p className="card-description">Completed focus hours by day</p>
            </div>
            <StatusBadge tone={goalPct >= 70 ? 'teal' : 'indigo'}>{goalPct}% goal</StatusBadge>
          </div>
          <div className="chart-container" style={{ height: 210 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyHoursData} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: 'var(--color-text-subtle)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: 'var(--color-text-subtle)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomChartTooltip suffix="h completed" />} cursor={{ fill: 'var(--color-surface-subtle)' }} />
                <Bar dataKey="hours" fill="var(--color-primary)" radius={[7, 7, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ marginTop: 12 }}>
            <div className="row-between text-xs text-subtle" style={{ marginBottom: 6 }}>
              <span>Weekly Progress</span>
              <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                {metrics.completedHours}h / {weeklyGoal}h
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill teal" style={{ width: `${goalPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row: Deadlines + Focus Tasks */}
      <section className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Upcoming Deadlines</h2>
              <p className="card-description">Applications needing attention soon</p>
            </div>
            <Link to="/internships" className="btn btn-ghost btn-sm">
              Tracker <ArrowRight size={14} />
            </Link>
          </div>
          {upcomingDeadlines.length === 0 ? (
            <p className="text-sm text-subtle">No upcoming deadlines right now. You are all caught up.</p>
          ) : (
            <div>
              {upcomingDeadlines.map((app) => {
                const deadline = getDeadlineMeta(app.deadline);
                return (
                  <div key={app.id} className="list-row">
                    <div className="row" style={{ minWidth: 0, gap: 11 }}>
                      <CompanyAvatar name={app.company} size={34} />
                      <div style={{ minWidth: 0 }}>
                        <div className="font-semibold truncate">{app.role}</div>
                        <div className="text-xs text-subtle truncate">
                          {app.company} · {app.workMode}
                        </div>
                      </div>
                    </div>
                    <div className="row" style={{ gap: 8, flexShrink: 0 }}>
                      <StatusBadge tone={getStatusTone(app.status)}>{app.status}</StatusBadge>
                      <StatusBadge tone={deadline.tone}>{deadline.label}</StatusBadge>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">This Week&apos;s Focus Tasks</h2>
              <p className="card-description">
                {metrics.completedTasks} of {metrics.totalTasks} completed
              </p>
            </div>
            <Link to="/planner" className="btn btn-ghost btn-sm">
              Planner <ArrowRight size={14} />
            </Link>
          </div>
          {focusTasks.length === 0 ? (
            <p className="text-sm text-subtle">Add weekly learning tasks in the Learning Planner.</p>
          ) : (
            <div>
              {focusTasks.map((task) => (
                <div key={task.id} className="list-row">
                  <button
                    type="button"
                    onClick={() => actions.toggleTask(task.id)}
                    className="row"
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      textAlign: 'left',
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    {task.completed ? (
                      <CheckCircle2 size={18} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                    ) : (
                      <Circle size={18} color="var(--color-border-strong)" style={{ flexShrink: 0 }} />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-medium truncate"
                        style={{
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? 'var(--color-text-subtle)' : 'var(--color-text)',
                        }}
                      >
                        {task.title}
                      </div>
                      <div className="text-xs text-subtle">
                        {task.day} · {task.hours}h · {task.category}
                      </div>
                    </div>
                  </button>
                  <StatusBadge tone={getPriorityTone(task.priority)}>{task.priority}</StatusBadge>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Subtle readiness callout */}
      <div
        className="card card-compact row-between"
        style={{
          background: 'linear-gradient(90deg, var(--color-primary-soft) 0%, var(--color-teal-soft) 100%)',
          borderColor: 'var(--color-primary-border)',
        }}
      >
        <div className="row" style={{ gap: 12 }}>
          <div className="stat-icon indigo">
            <TrendingUp size={18} />
          </div>
          <div>
            <div className="font-semibold">Placement Readiness Score: {metrics.readinessScore}/100</div>
            <div className="text-xs text-muted">
              Calculated from active applications, skill mastery, weekly study consistency, and checklist completion.
            </div>
          </div>
        </div>
        <Link to="/progress" className="btn btn-secondary btn-sm">
          Explore Analytics <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
