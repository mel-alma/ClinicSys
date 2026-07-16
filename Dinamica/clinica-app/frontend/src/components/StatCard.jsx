export default function StatCard({ icon: Icon, label, value, color = 'accent' }) {
  const colorMap = {
    accent: { bg: 'var(--accent-light)', fg: 'var(--accent-dark)' },
    blue: { bg: 'var(--blue-light)', fg: 'var(--blue)' },
    purple: { bg: 'var(--purple-light)', fg: 'var(--purple)' },
    orange: { bg: 'var(--orange-light)', fg: 'var(--orange)' },
  };
  const { bg, fg } = colorMap[color] || colorMap.accent;

  return (
    <div className="stat-card">
      <div>
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-value">{value}</div>
      </div>
      <div className="stat-card-icon" style={{ background: bg }}>
        <Icon size={20} color={fg} />
      </div>
    </div>
  );
}
