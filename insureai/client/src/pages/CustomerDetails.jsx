import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { customerApi } from '../api/customerApi.js';
import { predictionApi } from '../api/predictionApi.js';
import PredictionResultCard from '../components/prediction/PredictionResultCard.jsx';

export default function CustomerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCustomer();
  }, [id]);

  const loadCustomer = async () => {
    try {
      setLoading(true);
      const response = await customerApi.getById(id);
      setCustomer(response.data);
    } catch (err) {
      setError('Failed to load customer');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePredict = async () => {
    if (!customer) return;
    
    try {
      setPredicting(true);
      const predictionData = {
        age: customer.age,
        job: customer.job,
        marital: customer.marital,
        education_qual: customer.education_qual,
        call_type: customer.call_type,
        day: customer.day,
        mon: customer.mon,
        dur: customer.dur,
        num_calls: customer.num_calls,
        prev_outcome: customer.prev_outcome
      };
      const response = await predictionApi.predict(predictionData);
      setPrediction(response.data);
    } catch (err) {
      setError('Prediction failed');
      console.error(err);
    } finally {
      setPredicting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">Loading customer...</div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="page-container">
        <div className="error-banner">Customer not found</div>
        <button className="btn-primary" onClick={() => navigate('/customers')}>
          Back to Customers
        </button>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <button className="btn-back" onClick={() => navigate('/customers')}>
            ← Back
          </button>
          <h1 className="page-title">{customer.name || 'Customer Details'}</h1>
          <p className="page-subtitle">View and manage customer information</p>
        </div>
        <button className="btn-primary" onClick={handlePredict} disabled={predicting}>
          {predicting ? 'Predicting...' : 'Predict Conversion'}
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="details-layout">
        <div className="details-card">
          <h2 className="section-title">Basic Information</h2>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{customer.name || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{customer.email || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{customer.phone || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Age:</span>
              <span className="detail-value">{customer.age || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="details-card">
          <h2 className="section-title">Demographics</h2>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Job:</span>
              <span className="detail-value">{customer.job || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Marital Status:</span>
              <span className="detail-value">{customer.marital || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Education:</span>
              <span className="detail-value">{customer.education_qual || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Policy Type:</span>
              <span className="detail-value">
                {customer.policyType ? (
                  <span className="policy-badge">{customer.policyType}</span>
                ) : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="details-card">
          <h2 className="section-title">Call Information</h2>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Call Type:</span>
              <span className="detail-value">{customer.call_type || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Day:</span>
              <span className="detail-value">{customer.day || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Month:</span>
              <span className="detail-value">{customer.mon || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Duration:</span>
              <span className="detail-value">{customer.dur ? `${customer.dur}s` : 'N/A'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Number of Calls:</span>
              <span className="detail-value">{customer.num_calls || 0}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Previous Outcome:</span>
              <span className="detail-value">{customer.prev_outcome || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      {prediction && (
        <div className="prediction-section">
          <h2 className="section-title">Prediction Result</h2>
          <PredictionResultCard result={prediction} />
        </div>
      )}
    </div>
  );
}





