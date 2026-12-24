import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Plus,
  CalendarClock,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Clock,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';
import { Modal } from '../components/ui/Modal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { DAYS_OF_WEEK, SKILL_CATEGORIES } from '../data/seedData';
import { getPriorityTone } from '../utils/careerUtils';

const PRIORITIES = ['High', 'Medium', 'Low'];

const EMPTY_TASK = {
  title: '',
  day: 'Mon',
  hours: 1.5,
  priority: 'Medium',
  category: 'Frontend',
};

export function PlannerPage() {
  const { workspace, metrics, actions } = useCareer();
  const { showToast } = useToast();

  const [dayFilter, setDayFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: EMPTY_TASK });

  const weeklyGoal = Number(workspace.preferences?.weeklyStudyGoalHours) || 14;
  const pct = Math.min(100, Math.round((metrics.completedHours / weeklyGoal) * 100));

  const openCreate = () => {
    setEditing(null);
    reset({ ...EMPTY_TASK, day: dayFilter === 'All' ? 'Mon' : dayFilter });
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    reset({
      title: task.title,
      day: task.day,
      hours: task.hours,
      priority: task.priority,
      category: task.category,
    });
    setModalOpen(true);
  };

  const onSubmit = (values) => {
    const payload = { ...values, hours: Number(values.hours) || 1 };
    if (editing) {
      actions.updateTask(editing.id, payload);
      showToast('Updated study goal');
    } else {
      actions.addTask(payload);
      showToast('Added study goal');
    }
    setModalOpen(false);
  };

  const filtered = useMemo(() => {
    return workspace.tasks.filter((t) => {
      const okDay = dayFilter === 'All' || t.day === dayFilter;
      const okStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Done' ? t.completed : !t.completed);
      return okDay && okStatus;
    });
  }, [workspace.tasks, dayFilter, statusFilter]);

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1>Learning Planner</h1>
          <p>Structure realistic weekly study sessions alongside placement prep and coursework.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} />
          Add Study Goal
        </button>
      </div>

      {/* Weekly Target Card */}
      <div className="card stack">
        <div className="row-between">
          <div className="row" style={{ gap: 12 }}>
            <div className="stat-icon indigo">
              <Clock size={18} />
            </div>
            <div>
              <div className="font-semibold">Weekly Focus Target</div>
              <div className="text-xs text-subtle">
                {metrics.completedHours}h completed of {weeklyGoal}h goal · {metrics.totalPlannedHours}h planned
              </div>
            </div>
          </div>
          <StatusBadge tone={pct >= 100 ? 'teal' : 'indigo'}>{pct}% complete</StatusBadge>
        </div>
        <div className="progress-track progress-track-lg">
          <div className={`progress-fill ${pct >= 100 ? 'teal' : ''}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Day & Status Filters */}
      <div className="card card-compact row-between">
        <div className="chip-row">
          {['All', ...DAYS_OF_WEEK].map((day) => (
            <button
              key={day}
              type="button"
              className={`chip ${dayFilter === day ? 'active' : ''}`}
              onClick={() => setDayFilter(day)}
            >
              {day}
            </button>
          ))}
        </div>
        <div className="segmented" role="tablist" aria-label="Task status filter">
          {['All', 'Pending', 'Done'].map((st) => (
            <button
              key={st}
              type="button"
              className={`segmented-btn ${statusFilter === st ? 'active' : ''}`}
              onClick={() => setStatusFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Tasks List */}
      <div className="stack-sm" style={{ gap: 10 }}>
        {filtered.length === 0 ? (
          <div className="card">
            <EmptyState
              icon={CalendarClock}
              title="No study goals scheduled"
              description="Add a focused learning task for this day so your weekly plan stays achievable."
              action={
                <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
                  <Plus size={14} /> Add Study Goal
                </button>
              }
            />
          </div>
        ) : (
          filtered.map((task) => (
            <div
              key={task.id}
              className={`task-card-row priority-${task.priority} ${task.completed ? 'is-done' : ''}`}
            >
              <button
                type="button"
                onClick={() => actions.toggleTask(task.id)}
                className="row"
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  flex: 1,
                  minWidth: 0,
                }}
              >
                {task.completed ? (
                  <CheckCircle2 size={20} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                ) : (
                  <Circle size={20} color="var(--color-border-strong)" style={{ flexShrink: 0 }} />
                )}
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-semibold"
                    style={{
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? 'var(--color-text-subtle)' : 'var(--color-text)',
                    }}
                  >
                    {task.title}
                  </div>
                  <div className="row-wrap text-xs text-subtle" style={{ marginTop: 4 }}>
                    <StatusBadge tone="neutral">{task.day}</StatusBadge>
                    <span>{task.hours}h block</span>
                    <span>·</span>
                    <span>{task.category}</span>
                  </div>
                </div>
              </button>
              <div className="row" style={{ gap: 6, flexShrink: 0 }}>
                <StatusBadge tone={getPriorityTone(task.priority)}>{task.priority}</StatusBadge>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => openEdit(task)}
                  aria-label={`Edit ${task.title}`}
                >
                  <Pencil size={15} />
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => {
                    actions.deleteTask(task.id);
                    showToast('Removed study goal', 'info');
                  }}
                  aria-label={`Delete ${task.title}`}
                  style={{ color: 'var(--color-rose)' }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Study Goal' : 'Add Study Goal'}
        subtitle="Break big prep topics into focused, realistic blocks."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="task-form" className="btn btn-primary">
              {editing ? 'Save Changes' : 'Add Goal'}
            </button>
          </>
        }
      >
        <form id="task-form" className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-field full">
            <label className="form-label" htmlFor="task-title">Task Title *</label>
            <input
              id="task-title"
              className="form-input"
              placeholder="e.g., Revise React Router loaders & dynamic routes"
              {...register('title', { required: 'Please enter a task title' })}
            />
            {errors.title && <span className="form-error">{errors.title.message}</span>}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="task-day">Day</label>
            <select id="task-day" className="form-select" {...register('day')}>
              {DAYS_OF_WEEK.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="task-hours">Duration (hours)</label>
            <input
              id="task-hours"
              type="number"
              step="0.5"
              min="0.5"
              max="12"
              className="form-input"
              {...register('hours')}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="task-priority">Priority</label>
            <select id="task-priority" className="form-select" {...register('priority')}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="task-cat">Category</label>
            <select id="task-cat" className="form-select" {...register('category')}>
              {SKILL_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
}
