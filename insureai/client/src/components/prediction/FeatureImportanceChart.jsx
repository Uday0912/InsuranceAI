export default function FeatureImportanceChart({ features }) {
  if (!features || features.length === 0) {
    return null;
  }

  const maxImportance = Math.max(...features.map(f => f.importance), 1);

  return (
    <div className="feature-importance-card">
      <h3>Feature Importance</h3>
      <div className="feature-list">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <div className="feature-header">
              <span className="feature-name">{feature.name}</span>
              <span className="feature-value">{(feature.importance * 100).toFixed(1)}%</span>
            </div>
            <div className="feature-bar">
              <div
                className="feature-bar-fill"
                style={{ width: `${(feature.importance / maxImportance) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}





