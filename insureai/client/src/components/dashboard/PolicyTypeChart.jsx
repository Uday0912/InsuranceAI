export default function PolicyTypeChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="chart-placeholder">
        <p>No policy data available</p>
      </div>
    );
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="policy-chart">
      {data.map((item, index) => {
        const percentage = total > 0 ? (item.value / total) * 100 : 0;
        return (
          <div key={item.name} className="policy-item">
            <div className="policy-item-header">
              <span className="policy-name">{item.name}</span>
              <span className="policy-value">{item.value} ({percentage.toFixed(1)}%)</span>
            </div>
            <div className="policy-bar">
              <div
                className="policy-bar-fill"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: colors[index % colors.length]
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}





