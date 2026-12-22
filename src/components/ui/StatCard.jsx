export function StatCard({ label, value, meta, icon: Icon, tone = 'indigo' }) {
  return (
    <div className="card card-hover stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        {Icon && (
          <div className={`stat-icon ${tone}`}>
            <Icon size={18} strokeWidth={2} />
          </div>
        )}
      </div>
      <div className="stat-value">{value}</div>
      {meta && <div className="stat-meta">{meta}</div>}
    </div>
  );
}
