import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Plus,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Target,
  Award,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';
import { Modal } from '../components/ui/Modal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { ReadinessRing } from '../components/ui/ReadinessRing';
import { SKILL_CATEGORIES } from '../data/seedData';

const EMPTY_SKILL = {
  name: '',
  category: 'Frontend',
  proficiency: 50,
  target: 85,
  resourceUrl: '',
};

const CAT_STYLE = {
  Frontend: { color: '#0f5c47', badge: 'teal', grad: 'linear-gradient(90deg, #0f5c47, #10b981)' },
  Backend: { color: '#0369a1', badge: 'sky', grad: 'linear-gradient(90deg, #0369a1, #38bdf8)' },
  'CS Fundamentals': { color: '#b45309', badge: 'amber', grad: 'linear-gradient(90deg, #b45309, #f59e0b)' },
  'Design & UX': { color: '#5b3fa6', badge: 'violet', grad: 'linear-gradient(90deg, #5b3fa6, #a78bfa)' },
  'Career & Soft Skills': { color: '#b42336', badge: 'rose', grad: 'linear-gradient(90deg, #b42336, #fb7185)' },
};

export function SkillsPage() {
  const { workspace, metrics, actions } = useCareer();
  const { showToast } = useToast();

  const [category, setCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [milestoneInputs, setMilestoneInputs] = useState({});

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: EMPTY_SKILL });

  const openCreate = () => {
    setEditing(null);
    reset(EMPTY_SKILL);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditing(skill);
    reset({
      name: skill.name,
      category: skill.category,
      proficiency: skill.proficiency,
      target: skill.target,
      resourceUrl: skill.resourceUrl || '',
    });
    setModalOpen(true);
  };

  const onSubmit = (values) => {
    const payload = {
      ...values,
      proficiency: Number(values.proficiency),
      target: Number(values.target),
    };
    if (editing) {
      actions.updateSkill(editing.id, payload);
      showToast(`Updated ${values.name}`);
    } else {
      actions.addSkill(payload);
      showToast(`Added ${values.name}`);
    }
    setModalOpen(false);
  };

  const handleAddMilestone = (skillId) => {
    const text = (milestoneInputs[skillId] || '').trim();
    if (!text) return;
    actions.addSkillMilestone(skillId, text);
    setMilestoneInputs((prev) => ({ ...prev, [skillId]: '' }));
    showToast('Added milestone');
  };

  const filtered = useMemo(
    () =>
      category === 'All'
        ? workspace.skills
        : workspace.skills.filter((s) => s.category === category),
    [workspace.skills, category]
  );

  const totalMilestones = workspace.skills.reduce((sum, s) => sum + s.milestones.length, 0);
  const doneMilestones = workspace.skills.reduce(
    (sum, s) => sum + s.milestones.filter((m) => m.done).length,
    0
  );
  const onTargetCount = workspace.skills.filter((s) => s.proficiency >= s.target).length;

  return (
    <div className="stack-lg">
      {/* Showcase Header Banner */}
      <section className="bento-hero" aria-label="Skill mastery summary">
        <div style={{ maxWidth: 560, position: 'relative', zIndex: 1 }}>
          <div className="hero-eyebrow">
            <Sparkles size={12} />
            Skill Matrix &amp; Roadmaps
          </div>
          <h1>Skill Development</h1>
          <p className="text-sm" style={{ marginTop: 8 }}>
            Map every target role requirement to concrete milestones, live proficiency sliders, and curated resources.
          </p>
          <div className="row-wrap" style={{ marginTop: 18 }}>
            <button type="button" className="btn btn-hero-primary btn-sm" onClick={openCreate}>
              <Plus size={15} />
              Add Target Skill
            </button>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: '#f4f2ec', borderColor: 'rgba(255,255,255,0.18)', padding: '6px 11px' }}>
              <Target size={13} /> {doneMilestones}/{totalMilestones} milestones done
            </span>
            <span className="badge" style={{ background: 'rgba(52,211,153,0.16)', color: '#6ee7b7', borderColor: 'rgba(110,231,183,0.3)', padding: '6px 11px' }}>
              <Award size={13} /> {onTargetCount} on target
            </span>
          </div>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <ReadinessRing value={metrics.avgSkillProficiency} size={108} stroke={9} />
        </div>
      </section>

      {/* Category Filter */}
      <div className="card card-compact row-between">
        <div className="chip-row">
          {['All', ...SKILL_CATEGORIES].map((cat) => {
            const count =
              cat === 'All'
                ? workspace.skills.length
                : workspace.skills.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`chip ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat} <span style={{ opacity: 0.7, marginLeft: 3 }}>{count}</span>
              </button>
            );
          })}
        </div>
        <span className="text-xs text-subtle font-medium">
          Drag sliders to update live mastery
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Sparkles}
            title="No skills in this category"
            description="Track technical concepts, design tools, and interview skills with milestone checklists."
            action={
              <button type="button" className="btn btn-primary btn-sm" onClick={openCreate}>
                <Plus size={14} /> Add Skill
              </button>
            }
          />
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((skill) => {
            const style = CAT_STYLE[skill.category] || CAT_STYLE.Frontend;
            const doneCount = skill.milestones.filter((m) => m.done).length;
            const totalCount = skill.milestones.length;
            const reached = skill.proficiency >= skill.target;
            const gap = Math.max(0, skill.target - skill.proficiency);

            return (
              <article key={skill.id} className="card card-hover skill-card">
                <span className="skill-card-stripe" style={{ background: style.grad }} />

                <div className="row-between" style={{ alignItems: 'flex-start', paddingTop: 4 }}>
                  <div className="stack-sm" style={{ gap: 6 }}>
                    <div className="row-wrap" style={{ gap: 6 }}>
                      <StatusBadge tone={style.badge}>{skill.category}</StatusBadge>
                      {reached ? (
                        <StatusBadge tone="teal">Target reached</StatusBadge>
                      ) : (
                        <StatusBadge tone="neutral">{gap}% to target</StatusBadge>
                      )}
                    </div>
                    <h2 className="card-title" style={{ fontSize: '1.18rem' }}>
                      {skill.name}
                    </h2>
                  </div>

                  <div className="row" style={{ gap: 2 }}>
                    {skill.resourceUrl && (
                      <a
                        href={skill.resourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-icon"
                        aria-label={`Open resource for ${skill.name}`}
                        title="Open learning resource"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() => openEdit(skill)}
                      aria-label={`Edit ${skill.name}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() => {
                        actions.deleteSkill(skill.id);
                        showToast(`Deleted ${skill.name}`, 'info');
                      }}
                      aria-label={`Delete ${skill.name}`}
                      style={{ color: 'var(--color-rose)' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                {/* Tactile Mastery Bar & Custom Slider */}
                <div
                  style={{
                    background: 'var(--color-surface-hover)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 12,
                    padding: '13px 14px',
                  }}
                  className="stack-sm"
                >
                  <div className="row-between">
                    <span className="text-xs font-semibold text-muted">Proficiency Level</span>
                    <span className="mono font-semibold" style={{ fontSize: '0.92rem', color: style.color }}>
                      {skill.proficiency}%{' '}
                      <span className="text-subtle" style={{ fontSize: '0.75rem', fontWeight: 500 }}>
                        / goal {skill.target}%
                      </span>
                    </span>
                  </div>
                  <div className="progress-track progress-track-lg">
                    <div
                      className="progress-fill"
                      style={{ width: `${skill.proficiency}%`, background: style.grad }}
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    className="cn-slider"
                    value={skill.proficiency}
                    onChange={(e) =>
                      actions.updateSkill(skill.id, { proficiency: Number(e.target.value) })
                    }
                    aria-label={`Adjust proficiency for ${skill.name}`}
                  />
                </div>

                {/* Styled Milestones */}
                <div className="stack-sm">
                  <div className="row-between">
                    <span className="text-xs font-semibold text-subtle" style={{ letterSpacing: '0.06em' }}>
                      MILESTONES
                    </span>
                    <span className="mono text-xs font-semibold text-muted">
                      {doneCount}/{totalCount}
                    </span>
                  </div>
                  {skill.milestones.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => actions.toggleSkillMilestone(skill.id, m.id)}
                      className={`skill-milestone-btn ${m.done ? 'done' : ''}`}
                    >
                      {m.done ? (
                        <CheckCircle2 size={17} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                      ) : (
                        <Circle size={17} color="var(--color-border-strong)" style={{ flexShrink: 0 }} />
                      )}
                      <span
                        className="text-sm font-medium"
                        style={{
                          textDecoration: m.done ? 'line-through' : 'none',
                          color: m.done ? 'var(--color-text-subtle)' : 'var(--color-text)',
                        }}
                      >
                        {m.title}
                      </span>
                    </button>
                  ))}

                  <div className="row" style={{ gap: 8, marginTop: 4 }}>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Add a learning milestone..."
                      style={{ padding: '8px 12px', fontSize: '0.8rem' }}
                      value={milestoneInputs[skill.id] || ''}
                      onChange={(e) =>
                        setMilestoneInputs((prev) => ({ ...prev, [skill.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddMilestone(skill.id);
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAddMilestone(skill.id)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Skill' : 'Add Target Skill'}
        subtitle="Define your current level, goal mastery, and study resource."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="skill-form" className="btn btn-primary">
              {editing ? 'Save Changes' : 'Add Skill'}
            </button>
          </>
        }
      >
        <form id="skill-form" className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-field full">
            <label className="form-label" htmlFor="skill-name">Skill Name *</label>
            <input
              id="skill-name"
              className="form-input"
              placeholder="e.g., System Design Fundamentals"
              {...register('name', { required: 'Skill name is required' })}
            />
            {errors.name && <span className="form-error">{errors.name.message}</span>}
          </div>

          <div className="form-field full">
            <label className="form-label" htmlFor="skill-cat">Category</label>
            <select id="skill-cat" className="form-select" {...register('category')}>
              {SKILL_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="skill-prof">Current Level (0–100)</label>
            <input
              id="skill-prof"
              type="number"
              min="0"
              max="100"
              className="form-input"
              {...register('proficiency', { min: 0, max: 100 })}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="skill-target">Target Level (0–100)</label>
            <input
              id="skill-target"
              type="number"
              min="0"
              max="100"
              className="form-input"
              {...register('target', { min: 0, max: 100 })}
            />
          </div>

          <div className="form-field full">
            <label className="form-label" htmlFor="skill-url">Learning Resource URL</label>
            <input
              id="skill-url"
              type="url"
              className="form-input"
              placeholder="https://..."
              {...register('resourceUrl')}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
