export default function KPIWidget({ title, value, icon, trend }) {
  const trendColor = trend >= 0 ? '#10b981' : '#ef4444';
  const trendIcon = trend >= 0 ? '↑' : '↓';

  return (
    <div className="kpi-widget">
      <div className="kpi-header">
        <span className="kpi-icon">{icon}</span>
        <span className="kpi-title">{title}</span>
      </div>
      <div className="kpi-value">{value}</div>
      {trend !== undefined && (
        <div className="kpi-trend" style={{ color: trendColor }}>
          {trendIcon} {Math.abs(trend)}% from last period
        </div>
      )}
    </div>
  );
}





