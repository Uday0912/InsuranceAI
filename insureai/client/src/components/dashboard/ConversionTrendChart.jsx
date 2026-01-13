export default function ConversionTrendChart({ data }) {
  // Ensure data is an array
  const chartData = Array.isArray(data) ? data : [];
  
  if (!chartData || chartData.length === 0) {
    return (
      <div className="chart-placeholder">
        <p>No trend data available</p>
      </div>
    );
  }

  const maxValue = Math.max(...chartData.map(d => d.value || 0), 1);
  
  return (
    <div className="trend-chart">
      <div className="chart-bars">
        {chartData.map((item, index) => (
          <div key={index} className="chart-bar-container">
            <div className="chart-bar-wrapper">
              <div
                className="chart-bar"
                style={{ height: `${((item.value || 0) / maxValue) * 100}%` }}
              />
            </div>
            <div className="chart-label">{item.label || item.month || ''}</div>
          </div>
        ))}
      </div>
    </div>
  );
}





