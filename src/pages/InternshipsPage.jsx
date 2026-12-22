import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Download,
  ExternalLink,
  Pencil,
  Trash2,
  Briefcase,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';
import { Modal } from '../components/ui/Modal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { CompanyAvatar } from '../components/ui/CompanyAvatar';
import { APPLICATION_STATUSES } from '../data/seedData';
import {
  exportApplicationsCSV,
  getDeadlineMeta,
  getStatusTone,
} from '../utils/careerUtils';

const WORK_MODES = ['Remote', 'Hybrid', 'On-site'];
const SOURCES = ['LinkedIn', 'Internshala', 'Campus', 'Referral', 'Direct', 'Other'];

const EMPTY_FORM = {
  company: '',
  role: '',
  status: 'Applied',
  workMode: 'Remote',
  location: '',
  stipend: '',
  source: 'LinkedIn',
  deadline: '',
  appliedDate: new Date().toISOString().slice(0, 10),
  link: '',
  notes: '',
};

export function InternshipsPage() {
  const { workspace, actions } = useCareer();
  const { showToast } = useToast();

  const [view, setView] = useState('list');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: EMPTY_FORM });

  const openCreate = (defaultStatus = 'Applied') => {
    setEditing(null);
    reset({ ...EMPTY_FORM, status: defaultStatus });
    setModalOpen(true);
  };

  const openEdit = (app) => {
    setEditing(app);
    reset({
      company: app.company,
      role: app.role,
      status: app.status,
      workMode: app.workMode,
      location: app.location || '',
      stipend: app.stipend || '',
      source: app.source || 'LinkedIn',
      deadline: app.deadline || '',
      appliedDate: app.appliedDate || '',
      link: app.link || '',
      notes: app.notes || '',
    });
    setModalOpen(true);
  };

  const onSubmit = (values) => {
    if (editing) {
      actions.updateApplication(editing.id, values);
      showToast(`Updated ${values.company}`);
    } else {
      actions.addApplication(values);
      showToast(`Added ${values.company} to tracker`);
    }
    setModalOpen(false);
  };

  const handleDelete = (app) => {
    actions.deleteApplication(app.id);
    showToast(`Removed ${app.company}`, 'info');
  };

  const handleStatusChange = (id, status) => {
    actions.updateApplication(id, { status });
    showToast(`Moved to ${status}`);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workspace.applications.filter((app) => {
      const matchesQ =
        !q ||
        app.company.toLowerCase().includes(q) ||
        app.role.toLowerCase().includes(q) ||
        (app.location || '').toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      const matchesMode = modeFilter === 'All' || app.workMode === modeFilter;
      return matchesQ && matchesStatus && matchesMode;
    });
  }, [workspace.applications, search, statusFilter, modeFilter]);

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1>Internship &amp; Job Tracker</h1>
          <p>
            Track applications from LinkedIn, Internshala, referrals, and campus drives in one pipeline.
          </p>
        </div>
        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              exportApplicationsCSV(workspace.applications);
              showToast('Exported applications to CSV');
            }}
            disabled={workspace.applications.length === 0}
          >
            <Download size={15} />
            Export CSV
          </button>
          <button type="button" className="btn btn-primary" onClick={() => openCreate()}>
            <Plus size={16} />
            Add Application
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="card card-compact stack">
        <div className="row-between">
          <div className="search-wrap" style={{ maxWidth: 360 }}>
            <Search size={16} />
            <input
              type="search"
              className="form-input"
              placeholder="Search company, role, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search applications"
            />
          </div>
          <div className="row-wrap">
            <select
              className="form-select"
              style={{ width: 'auto', minWidth: 130 }}
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              aria-label="Filter by work mode"
            >
              <option value="All">All Modes</option>
              {WORK_MODES.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <div className="segmented" role="tablist" aria-label="View mode">
              <button
                type="button"
                role="tab"
                aria-selected={view === 'list'}
                className={`segmented-btn ${view === 'list' ? 'active' : ''}`}
                onClick={() => setView('list')}
              >
                <List size={15} />
                List
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'board'}
                className={`segmented-btn ${view === 'board' ? 'active' : ''}`}
                onClick={() => setView('board')}
              >
                <LayoutGrid size={15} />
                Board
              </button>
            </div>
          </div>
        </div>

        <div className="chip-row">
          {['All', ...APPLICATION_STATUSES].map((status) => {
            const count =
              status === 'All'
                ? workspace.applications.length
                : workspace.applications.filter((a) => a.status === status).length;
            return (
              <button
                key={status}
                type="button"
                className={`chip ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status} <span style={{ opacity: 0.7, marginLeft: 3 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Briefcase}
            title="No matching applications"
            description="Adjust your search/filters or add a new internship opportunity to start tracking."
            action={
              <button type="button" className="btn btn-primary btn-sm" onClick={() => openCreate()}>
                <Plus size={14} /> Add Application
              </button>
            }
          />
        </div>
      ) : view === 'list' ? (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company &amp; Role</th>
                  <th>Stage</th>
                  <th>Work Mode</th>
                  <th>Stipend</th>
                  <th>Source</th>
                  <th>Deadline</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((app) => {
                  const dl = getDeadlineMeta(app.deadline);
                  return (
                    <tr key={app.id}>
                      <td>
                        <div className="row" style={{ gap: 11 }}>
                          <CompanyAvatar name={app.company} size={34} />
                          <div>
                            <div className="font-semibold">{app.company}</div>
                            <div className="text-xs text-subtle">{app.role}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <select
                          className="form-select"
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, e.target.value)}
                          aria-label={`Change status for ${app.company}`}
                          style={{
                            width: 'auto',
                            padding: '5px 8px',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                          }}
                        >
                          {APPLICATION_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <span className="text-sm text-muted">
                          {app.workMode}
                          {app.location ? ` · ${app.location}` : ''}
                        </span>
                      </td>
                      <td className="font-medium">{app.stipend || '—'}</td>
                      <td>
                        <StatusBadge tone="neutral">{app.source || 'Direct'}</StatusBadge>
                      </td>
                      <td>
                        <StatusBadge tone={dl.tone}>{dl.label}</StatusBadge>
                      </td>
                      <td>
                        <div className="row" style={{ justifyContent: 'flex-end', gap: 4 }}>
                          {app.link && (
                            <a
                              href={app.link}
                              target="_blank"
                              rel="noreferrer"
                              className="btn-icon"
                              aria-label={`Open job posting for ${app.company}`}
                              title="Open link"
                            >
                              <ExternalLink size={15} />
                            </a>
                          )}
                          <button
                            type="button"
                            className="btn-icon"
                            onClick={() => openEdit(app)}
                            aria-label={`Edit ${app.company}`}
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            onClick={() => handleDelete(app)}
                            aria-label={`Delete ${app.company}`}
                            style={{ color: 'var(--color-rose)' }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="kanban-board" role="region" aria-label="Kanban application board">
          {APPLICATION_STATUSES.map((stage) => {
            const items = filtered.filter((a) => a.status === stage);
            return (
              <div key={stage} className="kanban-col">
                <div className="kanban-col-header">
                  <div className="kanban-col-title">
                    <StatusBadge tone={getStatusTone(stage)}>{stage}</StatusBadge>
                    <span className="text-xs text-subtle">{items.length}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-icon"
                    style={{ padding: 4 }}
                    onClick={() => openCreate(stage)}
                    aria-label={`Add application in ${stage}`}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {items.map((app) => {
                  const dl = getDeadlineMeta(app.deadline);
                  return (
                    <div key={app.id} className="kanban-card">
                      <div className="row" style={{ gap: 9 }}>
                        <CompanyAvatar name={app.company} size={30} />
                        <div style={{ minWidth: 0 }}>
                          <div className="font-semibold truncate" style={{ fontSize: '0.88rem' }}>
                            {app.company}
                          </div>
                          <div className="text-xs text-subtle truncate">{app.role}</div>
                        </div>
                      </div>
                      <div className="row-wrap" style={{ gap: 6 }}>
                        <StatusBadge tone="neutral">{app.workMode}</StatusBadge>
                        {app.stipend && <StatusBadge tone="teal">{app.stipend}</StatusBadge>}
                      </div>
                      {app.deadline && (
                        <div>
                          <StatusBadge tone={dl.tone}>{dl.label}</StatusBadge>
                        </div>
                      )}
                      <div className="row-between" style={{ paddingTop: 4, borderTop: '1px solid var(--color-border)' }}>
                        <select
                          className="form-select"
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, e.target.value)}
                          aria-label={`Move ${app.company} stage`}
                          style={{ padding: '4px 6px', fontSize: '0.72rem', width: 'auto' }}
                        >
                          {APPLICATION_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        <div className="row" style={{ gap: 2 }}>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ padding: 5 }}
                            onClick={() => openEdit(app)}
                            aria-label={`Edit ${app.company}`}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ padding: 5, color: 'var(--color-rose)' }}
                            onClick={() => handleDelete(app)}
                            aria-label={`Delete ${app.company}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Application' : 'Add Internship / Job'}
        subtitle="Keep role details, links, and interview notes organized."
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" form="internship-form" className="btn btn-primary">
              {editing ? 'Save Changes' : 'Add Application'}
            </button>
          </>
        }
      >
        <form id="internship-form" className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-field">
            <label className="form-label" htmlFor="app-company">Company *</label>
            <input
              id="app-company"
              className="form-input"
              placeholder="e.g., Atlassian"
              {...register('company', { required: 'Company name is required' })}
            />
            {errors.company && <span className="form-error">{errors.company.message}</span>}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-role">Role Title *</label>
            <input
              id="app-role"
              className="form-input"
              placeholder="e.g., Frontend Engineering Intern"
              {...register('role', { required: 'Role title is required' })}
            />
            {errors.role && <span className="form-error">{errors.role.message}</span>}
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-status">Stage</label>
            <select id="app-status" className="form-select" {...register('status')}>
              {APPLICATION_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-mode">Work Mode</label>
            <select id="app-mode" className="form-select" {...register('workMode')}>
              {WORK_MODES.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-location">Location</label>
            <input id="app-location" className="form-input" placeholder="e.g., Bengaluru / Remote" {...register('location')} />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-stipend">Stipend / CTC</label>
            <input id="app-stipend" className="form-input" placeholder="e.g., ₹30,000/mo" {...register('stipend')} />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-source">Source</label>
            <select id="app-source" className="form-select" {...register('source')}>
              {SOURCES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="app-deadline">Next Deadline</label>
            <input id="app-deadline" type="date" className="form-input" {...register('deadline')} />
          </div>

          <div className="form-field full">
            <label className="form-label" htmlFor="app-link">Posting URL</label>
            <input id="app-link" type="url" className="form-input" placeholder="https://..." {...register('link')} />
          </div>

          <div className="form-field full">
            <label className="form-label" htmlFor="app-notes">Notes &amp; Prep Reminders</label>
            <textarea
              id="app-notes"
              className="form-textarea"
              placeholder="Recruiter contact, resume version, round format..."
              {...register('notes')}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
