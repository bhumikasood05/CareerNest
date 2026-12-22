export const makeId = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'CN';

export const formatDate = (isoDate) => {
  if (!isoDate) return '—';
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const getDaysUntil = (isoDate) => {
  if (!isoDate) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target - now) / (1000 * 60 * 60 * 24));
};

export const getDeadlineMeta = (isoDate) => {
  const days = getDaysUntil(isoDate);
  if (days === null) return { label: 'No date', tone: 'neutral', days: null };
  if (days < 0) return { label: `${Math.abs(days)}d overdue`, tone: 'rose', days };
  if (days === 0) return { label: 'Due today', tone: 'rose', days };
  if (days <= 3) return { label: `In ${days}d`, tone: 'amber', days };
  if (days <= 7) return { label: `In ${days}d`, tone: 'sky', days };
  return { label: formatDate(isoDate), tone: 'neutral', days };
};

export const getStatusTone = (status) => {
  switch (status) {
    case 'Saved':
      return 'neutral';
    case 'Applied':
      return 'sky';
    case 'Assessment':
      return 'violet';
    case 'Interview':
      return 'amber';
    case 'Offer':
      return 'teal';
    case 'Rejected':
      return 'rose';
    default:
      return 'neutral';
  }
};

export const getPriorityTone = (priority) => {
  if (priority === 'High') return 'rose';
  if (priority === 'Medium') return 'amber';
  return 'teal';
};

export const computeReadinessScore = (workspace) => {
  const apps = workspace.applications || [];
  const skills = workspace.skills || [];
  const tasks = workspace.tasks || [];
  const checklist = workspace.readinessChecklist || [];

  // Weighted components (0-100)
  const appScore = Math.min(100, (apps.filter((a) => a.status !== 'Saved').length / 6) * 100);
  const skillScore = skills.length
    ? skills.reduce((sum, s) => sum + (Number(s.proficiency) || 0), 0) / skills.length
    : 0;
  const completedHours = tasks
    .filter((t) => t.completed)
    .reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
  const goalHours = Math.max(1, Number(workspace.preferences?.weeklyStudyGoalHours) || 12);
  const learningScore = Math.min(100, (completedHours / goalHours) * 100);
  const checklistScore = checklist.length
    ? (checklist.filter((item) => item.done).length / checklist.length) * 100
    : 0;

  return Math.round(appScore * 0.25 + skillScore * 0.3 + learningScore * 0.2 + checklistScore * 0.25);
};

export const exportApplicationsCSV = (applications) => {
  const headers = [
    'Company',
    'Role',
    'Status',
    'Work Mode',
    'Location',
    'Stipend',
    'Source',
    'Applied Date',
    'Deadline',
    'Link',
    'Notes',
  ];
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = applications.map((a) =>
    [
      a.company,
      a.role,
      a.status,
      a.workMode,
      a.location,
      a.stipend,
      a.source,
      a.appliedDate,
      a.deadline,
      a.link,
      a.notes,
    ]
      .map(escape)
      .join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `careernest-applications-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
