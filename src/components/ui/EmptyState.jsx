export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div className="empty-state-icon">
          <Icon size={24} />
        </div>
      )}
      <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{title}</h3>
      {description && (
        <p className="text-sm text-muted" style={{ maxWidth: 380 }}>
          {description}
        </p>
      )}
      {action && <div style={{ marginTop: 6 }}>{action}</div>}
    </div>
  );
}
