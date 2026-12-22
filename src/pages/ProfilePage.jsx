import { useForm } from 'react-hook-form';
import {
  MapPin,
  GraduationCap,
  ExternalLink,
  Save,
  Briefcase,
  Sparkles,
  Award,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';
import { StatusBadge } from '../components/ui/StatusBadge';
import { getInitials } from '../utils/careerUtils';

export function ProfilePage() {
  const { workspace, metrics, actions } = useCareer();
  const { showToast } = useToast();

  const { register, handleSubmit } = useForm({
    values: workspace.profile,
  });

  const onSubmit = (values) => {
    actions.updateProfile(values);
    showToast('Profile saved');
  };

  const topSkills = [...workspace.skills]
    .sort((a, b) => Number(b.proficiency) - Number(a.proficiency))
    .slice(0, 6);

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1>Profile</h1>
          <p>Your student career identity, links, and top skills snapshot.</p>
        </div>
      </div>

      <div className="grid-asymmetric">
        {/* Editable Profile Form */}
        <form className="card stack" onSubmit={handleSubmit(onSubmit)}>
          <div className="row-between">
            <div>
              <h2 className="card-title">Personal &amp; Career Details</h2>
              <p className="card-description">Saved automatically in your browser workspace</p>
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              <Save size={15} />
              Save Profile
            </button>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label className="form-label" htmlFor="prof-name">Full Name</label>
              <input id="prof-name" className="form-input" {...register('name')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-headline">Headline</label>
              <input id="prof-headline" className="form-input" {...register('headline')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-college">Degree / College</label>
              <input id="prof-college" className="form-input" {...register('college')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-grad">Graduation Year</label>
              <input id="prof-grad" className="form-input" {...register('graduationYear')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-role">Target Role</label>
              <input id="prof-role" className="form-input" {...register('targetRole')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-loc">Location</label>
              <input id="prof-loc" className="form-input" {...register('location')} />
            </div>
            <div className="form-field full">
              <label className="form-label" htmlFor="prof-bio">Bio</label>
              <textarea id="prof-bio" className="form-textarea" {...register('bio')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-github">GitHub URL</label>
              <input id="prof-github" type="url" className="form-input" placeholder="https://github.com/..." {...register('githubUrl')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="prof-linkedin">LinkedIn URL</label>
              <input id="prof-linkedin" type="url" className="form-input" placeholder="https://linkedin.com/in/..." {...register('linkedinUrl')} />
            </div>
            <div className="form-field full">
              <label className="form-label" htmlFor="prof-portfolio">Portfolio / Case Study URL</label>
              <input id="prof-portfolio" type="url" className="form-input" placeholder="https://..." {...register('portfolioUrl')} />
            </div>
          </div>
        </form>

        {/* Live Preview Card */}
        <div className="stack">
          <div className="card stack">
            <div className="row" style={{ gap: 14 }}>
              <div className="avatar-circle avatar-circle-lg">
                {getInitials(workspace.profile.name)}
              </div>
              <div style={{ minWidth: 0 }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{workspace.profile.name}</h2>
                <p className="text-sm text-muted">{workspace.profile.headline}</p>
              </div>
            </div>

            {workspace.profile.bio && (
              <p className="text-sm text-muted">{workspace.profile.bio}</p>
            )}

            <div className="stack-sm text-xs text-subtle">
              <div className="row" style={{ gap: 7 }}>
                <GraduationCap size={15} />
                <span>
                  {workspace.profile.college || 'College not set'} · Class of {workspace.profile.graduationYear}
                </span>
              </div>
              <div className="row" style={{ gap: 7 }}>
                <MapPin size={15} />
                <span>{workspace.profile.location || 'Location not set'}</span>
              </div>
            </div>

            <div className="row-wrap" style={{ paddingTop: 6 }}>
              {workspace.profile.githubUrl && (
                <a href={workspace.profile.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                  GitHub <ExternalLink size={13} />
                </a>
              )}
              {workspace.profile.portfolioUrl && (
                <a href={workspace.profile.portfolioUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                  Portfolio <ExternalLink size={13} />
                </a>
              )}
              {workspace.profile.linkedinUrl && (
                <a href={workspace.profile.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                  LinkedIn <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>

          <div className="card stack">
            <h3 className="card-title">Snapshot Metrics</h3>
            <div className="grid-3" style={{ gap: 10 }}>
              <div style={{ background: 'var(--color-surface-subtle)', borderRadius: 10, padding: 12, textAlign: 'center' }}>
                <Briefcase size={15} color="var(--color-primary)" />
                <div className="font-semibold" style={{ fontSize: '1.1rem', marginTop: 4 }}>
                  {metrics.totalApplications}
                </div>
                <div className="text-xs text-subtle">Apps</div>
              </div>
              <div style={{ background: 'var(--color-surface-subtle)', borderRadius: 10, padding: 12, textAlign: 'center' }}>
                <Sparkles size={15} color="var(--color-teal)" />
                <div className="font-semibold" style={{ fontSize: '1.1rem', marginTop: 4 }}>
                  {metrics.avgSkillProficiency}%
                </div>
                <div className="text-xs text-subtle">Mastery</div>
              </div>
              <div style={{ background: 'var(--color-surface-subtle)', borderRadius: 10, padding: 12, textAlign: 'center' }}>
                <Award size={15} color="var(--color-amber)" />
                <div className="font-semibold" style={{ fontSize: '1.1rem', marginTop: 4 }}>
                  {metrics.readinessScore}
                </div>
                <div className="text-xs text-subtle">Readiness</div>
              </div>
            </div>

            {topSkills.length > 0 && (
              <div className="stack-sm" style={{ paddingTop: 4 }}>
                <span className="text-xs font-semibold text-subtle">TOP SKILLS</span>
                <div className="row-wrap">
                  {topSkills.map((s) => (
                    <StatusBadge key={s.id} tone="indigo">
                      {s.name} · {s.proficiency}%
                    </StatusBadge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
