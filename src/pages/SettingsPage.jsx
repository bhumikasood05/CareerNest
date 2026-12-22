import { useRef } from 'react';
import {
  Sun,
  Moon,
  Download,
  Upload,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { useToast } from '../components/ui/ToastProvider';

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="list-row">
      <div>
        <div className="font-semibold text-sm">{label}</div>
        <div className="text-xs text-subtle">{description}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`toggle ${checked ? 'on' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );
}

export function SettingsPage() {
  const { workspace, actions } = useCareer();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const isDark = workspace.preferences.theme === 'dark';

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      actions.importBackup(text);
      showToast('Backup restored successfully');
    } catch (err) {
      showToast(err.message || 'Could not import backup file', 'error');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Customize appearance, study goals, and local data management.</p>
        </div>
      </div>

      <div className="grid-2">
        {/* Appearance & Preferences */}
        <div className="card stack">
          <div>
            <h2 className="card-title">Appearance &amp; Goals</h2>
            <p className="card-description">Tune CareerNest for daytime campus or late-night study sessions.</p>
          </div>

          <div className="list-row">
            <div>
              <div className="font-semibold text-sm">Theme</div>
              <div className="text-xs text-subtle">Switch between Light and Dark surfaces</div>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={actions.toggleTheme}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
              {isDark ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>

          <div className="list-row">
            <div>
              <div className="font-semibold text-sm">Weekly Study Target (hours)</div>
              <div className="text-xs text-subtle">Used in Dashboard &amp; Readiness Score calculations</div>
            </div>
            <input
              type="number"
              min="2"
              max="60"
              className="form-input"
              style={{ width: 84, textAlign: 'center' }}
              value={workspace.preferences.weeklyStudyGoalHours}
              onChange={(e) =>
                actions.updatePreferences({
                  weeklyStudyGoalHours: Math.max(1, Number(e.target.value) || 1),
                })
              }
              aria-label="Weekly study target hours"
            />
          </div>

          <ToggleRow
            label="Deadline Alerts"
            description="Highlight upcoming internship deadlines in the overview"
            checked={Boolean(workspace.preferences.deadlineAlerts)}
            onChange={(val) => actions.updatePreferences({ deadlineAlerts: val })}
          />

          <ToggleRow
            label="Weekly Progress Digest"
            description="Show readiness summary prompts on the Dashboard"
            checked={Boolean(workspace.preferences.weeklyDigest)}
            onChange={(val) => actions.updatePreferences({ weeklyDigest: val })}
          />
        </div>

        {/* Data Management */}
        <div className="card stack">
          <div>
            <h2 className="card-title">Data Management</h2>
            <p className="card-description">
              CareerNest stores data locally in your browser via a clean repository layer. Export backups anytime.
            </p>
          </div>

          <div className="list-row">
            <div>
              <div className="font-semibold text-sm">Export JSON Backup</div>
              <div className="text-xs text-subtle">Download all applications, skills, tasks &amp; profile data</div>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                actions.exportBackup();
                showToast('Downloaded JSON backup');
              }}
            >
              <Download size={15} />
              Export
            </button>
          </div>

          <div className="list-row">
            <div>
              <div className="font-semibold text-sm">Import JSON Backup</div>
              <div className="text-xs text-subtle">Restore a previously exported CareerNest file</div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} />
              Import
            </button>
          </div>

          <div className="list-row">
            <div>
              <div className="font-semibold text-sm">Reset to Demo Data</div>
              <div className="text-xs text-subtle">Reload realistic sample internships, skills &amp; plans</div>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                actions.resetSampleData();
                showToast('Restored sample workspace', 'info');
              }}
            >
              <RotateCcw size={15} />
              Reset Demo
            </button>
          </div>

          <div className="list-row">
            <div>
              <div className="font-semibold text-sm" style={{ color: 'var(--color-rose)' }}>
                Clear Workspace Data
              </div>
              <div className="text-xs text-subtle">Start fresh with empty lists (keeps your profile)</div>
            </div>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                actions.clearAllData();
                showToast('Workspace cleared', 'info');
              }}
            >
              <Trash2 size={15} />
              Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
