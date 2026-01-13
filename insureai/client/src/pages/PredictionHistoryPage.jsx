import { useEffect, useState } from 'react';
import { predictionApi } from '../api/predictionApi.js';
import PredictionResultCard from '../components/prediction/PredictionResultCard.jsx';

export default function PredictionHistoryPage() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPredictions, setSelectedPredictions] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const response = await predictionApi.getHistory();
      setPredictions(response.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load prediction history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (predictionId) => {
    setSelectedPredictions(prev => {
      if (prev.includes(predictionId)) {
        return prev.filter(id => id !== predictionId);
      } else if (prev.length < 2) {
        return [...prev, predictionId];
      } else {
        return [prev[1], predictionId];
      }
    });
  };

  const clearSelection = () => {
    setSelectedPredictions([]);
  };

  // Sort by date (newest first) and show unique customers only
  const uniqueCustomers = new Map();
  predictions.forEach((pred) => {
    const customerId = pred.customer?._id || pred.customer?._id?.toString();
    const customerName = pred.customer?.name || pred.customer?.email;
    const customerKey = customerId || customerName || 'Unknown';
    
    if (!uniqueCustomers.has(customerKey)) {
      uniqueCustomers.set(customerKey, pred);
    } else {
      const existing = uniqueCustomers.get(customerKey);
      const existingDate = existing.createdAt ? new Date(existing.createdAt) : new Date(0);
      const currentDate = pred.createdAt ? new Date(pred.createdAt) : new Date(0);
      if (currentDate > existingDate) {
        uniqueCustomers.set(customerKey, pred);
      }
    }
  });
  
  const filteredAndSorted = Array.from(uniqueCustomers.values())
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
      const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
      return dateB - dateA;
    });

  const selectedPredictionData = predictions.filter(p => selectedPredictions.includes(p._id));

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">Loading prediction history...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Prediction History</h1>
          <p className="page-subtitle">View and compare past conversion predictions</p>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {selectedPredictions.length > 0 && (
        <div className="history-controls">
          <button className="btn-secondary" onClick={clearSelection}>
            Clear Selection ({selectedPredictions.length})
          </button>
        </div>
      )}

      {selectedPredictions.length === 2 && (
        <div className="comparison-section">
          <h2 className="section-title">Comparison</h2>
          <div className="comparison-grid">
            {selectedPredictionData.map((pred, index) => (
              <div key={pred._id} className="comparison-card">
                <div className="comparison-header">
                  <h3>Prediction {index + 1}</h3>
                  <span className={`priority-badge priority-${pred.priority}`}>
                    {pred.priority}
                  </span>
                </div>
                <div className="comparison-details">
                  <div className="comparison-item">
                    <span className="comparison-label">Probability:</span>
                    <span className="comparison-value">
                      {Math.round((pred.probability || 0) * 100)}%
                    </span>
                  </div>
                  <div className="comparison-item">
                    <span className="comparison-label">Date:</span>
                    <span className="comparison-value">
                      {new Date(pred.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {pred.customer && (
                    <div className="comparison-item">
                      <span className="comparison-label">Customer:</span>
                      <span className="comparison-value">
                        {pred.customer.name || pred.customer.email || 'N/A'}
                      </span>
                    </div>
                  )}
                  {pred.rawPayload && (
                    <>
                      <div className="comparison-item">
                        <span className="comparison-label">Age:</span>
                        <span className="comparison-value">{pred.rawPayload.age || 'N/A'}</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Job:</span>
                        <span className="comparison-value">{pred.rawPayload.job || 'N/A'}</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Marital:</span>
                        <span className="comparison-value">{pred.rawPayload.marital || 'N/A'}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="comparison-summary">
            <div className="summary-item">
              <span className="summary-label">Probability Difference:</span>
              <span className="summary-value">
                {Math.abs(
                  Math.round((selectedPredictionData[0]?.probability || 0) * 100) -
                  Math.round((selectedPredictionData[1]?.probability || 0) * 100)
                )}%
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Date Difference:</span>
              <span className="summary-value">
                {Math.abs(
                  Math.floor(
                    (new Date(selectedPredictionData[0]?.createdAt) -
                      new Date(selectedPredictionData[1]?.createdAt)) /
                      (1000 * 60 * 60 * 24)
                  )
                )}{' '}
                days
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="history-stats">
        <div className="stat-card">
          <div className="stat-value">{predictions.length}</div>
          <div className="stat-label">Total Predictions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{filteredAndSorted.length}</div>
          <div className="stat-label">Unique Customers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {predictions.filter(p => p.priority === 'high').length}
          </div>
          <div className="stat-label">High Priority</div>
        </div>
      </div>

      <div className="predictions-grid">
        {filteredAndSorted.length === 0 ? (
          <div className="empty-state">
            <p>No predictions found. Make your first prediction!</p>
          </div>
        ) : (
          filteredAndSorted.map((prediction) => (
            <div
              key={prediction._id}
              className={`prediction-history-card ${
                selectedPredictions.includes(prediction._id) ? 'selected' : ''
              }`}
              onClick={() => toggleSelection(prediction._id)}
            >
              <div className="prediction-card-header">
                <div className="prediction-card-info">
                  <div className="prediction-card-title">
                    {prediction.customer?.name || 'Anonymous Customer'}
                  </div>
                  <div className="prediction-card-date">
                    {new Date(prediction.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="prediction-card-actions">
                  <span className={`priority-badge priority-${prediction.priority}`}>
                    {prediction.priority}
                  </span>
                  {selectedPredictions.includes(prediction._id) && (
                    <span className="selection-indicator">✓</span>
                  )}
                </div>
              </div>
              <div className="prediction-card-body">
                <div className="prediction-probability-display">
                  <span className="probability-label">Conversion Probability</span>
                  <span className="probability-value">
                    {Math.round((prediction.probability || 0) * 100)}%
                  </span>
                </div>
                {prediction.rawPayload && (
                  <div className="prediction-details">
                    <div className="detail-row">
                      <span>Age:</span>
                      <span>{prediction.rawPayload.age || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span>Job:</span>
                      <span>{prediction.rawPayload.job || 'N/A'}</span>
                    </div>
                    <div className="detail-row">
                      <span>Marital:</span>
                      <span>{prediction.rawPayload.marital || 'N/A'}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


