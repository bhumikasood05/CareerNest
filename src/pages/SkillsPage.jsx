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
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';
import { Modal } from '../components/ui/Modal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { SKILL_CATEGORIES } from '../data/seedData';

const EMPTY_SKILL = {
  name: '',
  category: 'Frontend',
  proficiency: 50,
  target: 85,
  resourceUrl: '',
};

export function SkillsPage() {
  const { workspace, actions } = useCareer();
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

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1>Skill Development</h1>
          <p>Connect target role requirements to concrete learning milestones and mastery levels.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} />
          Add Skill
        </button>
      </div>

      {/* Category Filter */}
      <div className="chip-row">
        {['All', ...SKILL_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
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
            const doneCount = skill.milestones.filter((m) => m.done).length;
            const totalCount = skill.milestones.length;
            return (
              <div key={skill.id} className="card card-hover stack">
                <div className="row-between" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <StatusBadge tone="indigo">{skill.category}</StatusBadge>
                    <h2 className="card-title" style={{ marginTop: 8, fontSize: '1.08rem' }}>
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

                {/* Proficiency slider + progress bar */}
                <div className="stack-sm">
                  <div className="row-between text-xs">
                    <span className="text-muted font-medium">Current Proficiency</span>
                    <span className="mono font-semibold">
                      {skill.proficiency}% <span className="text-subtle">/ target {skill.target}%</span>
                    </span>
                  </div>
                  <div className="progress-track progress-track-lg">
                    <div
                      className={`progress-fill ${skill.proficiency >= skill.target ? 'teal' : ''}`}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={skill.proficiency}
                    onChange={(e) =>
                      actions.updateSkill(skill.id, { proficiency: Number(e.target.value) })
                    }
                    aria-label={`Adjust proficiency for ${skill.name}`}
                    style={{ width: '100%', accentColor: 'var(--color-primary)', cursor: 'pointer' }}
                  />
                </div>

                {/* Milestones */}
                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 12 }} className="stack-sm">
                  <div className="row-between">
                    <span className="text-xs font-semibold text-subtle">
                      MILESTONES ({doneCount}/{totalCount})
                    </span>
                  </div>
                  {skill.milestones.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => actions.toggleSkillMilestone(skill.id, m.id)}
                      className="row"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        padding: '4px 0',
                        textAlign: 'left',
                      }}
                    >
                      {m.done ? (
                        <CheckCircle2 size={16} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                      ) : (
                        <Circle size={16} color="var(--color-border-strong)" style={{ flexShrink: 0 }} />
                      )}
                      <span
                        className="text-sm"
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
                      placeholder="Add a milestone..."
                      style={{ padding: '7px 10px', fontSize: '0.8rem' }}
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
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleAddMilestone(skill.id)}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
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
