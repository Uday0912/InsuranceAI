// export default function PredictionResultCard({ result }) {
//   const probability = result.probability || 0;
//   const percentage = Math.round(probability * 100);
  
//   const getPriority = () => {
//     if (percentage >= 70) return { label: 'High', color: '#ef4444', bg: '#fee2e2' };
//     if (percentage >= 40) return { label: 'Medium', color: '#f59e0b', bg: '#fef3c7' };
//     return { label: 'Low', color: '#10b981', bg: '#d1fae5' };
//   };

//   const priority = getPriority();

//   return (
//     <div className="prediction-result-card">
//       <div className="result-header">
//         <h3>Prediction Result</h3>
//         <span className="priority-badge" style={{ backgroundColor: priority.bg, color: priority.color }}>
//           {priority.label} Priority
//         </span>
//       </div>
      
//       <div className="probability-display">
//         <div className="probability-circle" style={{ '--percentage': percentage }}>
//           <div className="probability-value">{percentage}%</div>
//           <div className="probability-label">Conversion Probability</div>
//         </div>
//       </div>

//       <div className="result-details">
//         <div className="detail-item">
//           <span className="detail-label">Prediction:</span>
//           <span className="detail-value">{result.prediction === 'yes' ? 'Will Convert' : 'Will Not Convert'}</span>
//         </div>
//         <div className="detail-item">
//           <span className="detail-label">Confidence:</span>
//           <span className="detail-value">{percentage}%</span>
//         </div>
//         {result.recommendation && (
//           <div className="recommendation">
//             <strong>Recommendation:</strong> {result.recommendation}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }






export default function PredictionResultCard({ result }) {
  const probability = result.probability || 0;
  const percentage = Math.round(probability * 100);
  
  const getPriority = () => {
    if (percentage >= 70) return { label: 'High', color: '#ef4444', bg: '#fee2e2' };
    if (percentage >= 40) return { label: 'Medium', color: '#f59e0b', bg: '#fef3c7' };
    return { label: 'Low', color: '#10b981', bg: '#d1fae5' };
  };

  const priority = getPriority();

  return (
    <div className="prediction-result-card">
      <div className="result-header">
        <h3>Prediction Result</h3>
        <span className="priority-badge" style={{ backgroundColor: priority.bg, color: priority.color }}>
          {priority.label} Priority
        </span>
      </div>
      
      <div className="probability-display">
        <div className="probability-circle" style={{ '--percentage': percentage }}>
          <div className="probability-value">{percentage}%</div>
          <div className="probability-label">Conversion Probability</div>
        </div>
      </div>

      <div className="result-details">
        <div className="detail-item">
          <span className="detail-label">Prediction:</span>

          <span className="detail-value">
            {priority.label === "High"
              ? "Will Convert"
              : priority.label === "Medium"
              ? "May Convert With Follow-up"
              : "Will Not Convert"}
          </span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Confidence:</span>
          <span className="detail-value">{percentage}%</span>
        </div>

        {result.recommendation && (
          <div className="recommendation">
            <strong>Recommendation:</strong> {result.recommendation}
          </div>
        )}
      </div>
    </div>
  );
}



