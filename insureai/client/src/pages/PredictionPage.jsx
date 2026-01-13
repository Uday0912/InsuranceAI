import { useState } from 'react';
import { predictionApi } from '../api/predictionApi.js';
import PredictionResultCard from '../components/prediction/PredictionResultCard.jsx';
import FeatureImportanceChart from '../components/prediction/FeatureImportanceChart.jsx';

export default function PredictionPage() {
  const [formData, setFormData] = useState({
    age: '',
    job: '',
    marital: '',
    education_qual: '',
    call_type: '',
    day: '',
    mon: '',
    dur: '',
    num_calls: '',
    prev_outcome: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await predictionApi.predict(formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Prediction failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Conversion Prediction</h1>
          <p className="page-subtitle">Predict customer conversion probability using AI</p>
        </div>
      </div>

      <div className="prediction-layout">
        <div className="prediction-form-card">
          <h2 className="form-title">Customer Information</h2>
          {error && <div className="error-message">{error}</div>}
          
          <form onSubmit={handleSubmit} className="prediction-form">
            <div className="form-row">
              <div className="form-group">
                <label>Age *</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  required
                  min="18"
                  max="100"
                />
              </div>
              
              <div className="form-group">
                <label>Job *</label>
                <select
                  value={formData.job}
                  onChange={(e) => handleChange('job', e.target.value)}
                  required
                >
                  <option value="">Select job</option>
                  <option value="management">Management</option>
                  <option value="technician">Technician</option>
                  <option value="entrepreneur">Entrepreneur</option>
                  <option value="blue-collar">Blue Collar</option>
                  <option value="retired">Retired</option>
                  <option value="admin">Admin</option>
                  <option value="services">Services</option>
                  <option value="student">Student</option>
                  <option value="unemployed">Unemployed</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Marital Status *</label>
                <select
                  value={formData.marital}
                  onChange={(e) => handleChange('marital', e.target.value)}
                  required
                >
                  <option value="">Select status</option>
                  <option value="married">Married</option>
                  <option value="single">Single</option>
                  <option value="divorced">Divorced</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Education *</label>
                <select
                  value={formData.education_qual}
                  onChange={(e) => handleChange('education_qual', e.target.value)}
                  required
                >
                  <option value="">Select education</option>
                  <option value="primary">Primary</option>
                  <option value="secondary">Secondary</option>
                  <option value="tertiary">Tertiary</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Call Type *</label>
                <select
                  value={formData.call_type}
                  onChange={(e) => handleChange('call_type', e.target.value)}
                  required
                >
                  <option value="">Select call type</option>
                  <option value="cellular">Cellular</option>
                  <option value="telephone">Telephone</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Day of Month *</label>
                <input
                  type="number"
                  value={formData.day}
                  onChange={(e) => handleChange('day', e.target.value)}
                  required
                  min="1"
                  max="31"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Month *</label>
                <select
                  value={formData.mon}
                  onChange={(e) => handleChange('mon', e.target.value)}
                  required
                >
                  <option value="">Select month</option>
                  <option value="jan">January</option>
                  <option value="feb">February</option>
                  <option value="mar">March</option>
                  <option value="apr">April</option>
                  <option value="may">May</option>
                  <option value="jun">June</option>
                  <option value="jul">July</option>
                  <option value="aug">August</option>
                  <option value="sep">September</option>
                  <option value="oct">October</option>
                  <option value="nov">November</option>
                  <option value="dec">December</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Duration (seconds) *</label>
                <input
                  type="number"
                  value={formData.dur}
                  onChange={(e) => handleChange('dur', e.target.value)}
                  required
                  min="0"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Number of Calls *</label>
                <input
                  type="number"
                  value={formData.num_calls}
                  onChange={(e) => handleChange('num_calls', e.target.value)}
                  required
                  min="1"
                />
              </div>
              
              <div className="form-group">
                <label>Previous Outcome *</label>
                <select
                  value={formData.prev_outcome}
                  onChange={(e) => handleChange('prev_outcome', e.target.value)}
                  required
                >
                  <option value="">Select outcome</option>
                  <option value="success">Success</option>
                  <option value="failure">Failure</option>
                  <option value="other">Other</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary btn-large" disabled={loading}>
              {loading ? 'Predicting...' : 'Predict Conversion'}
            </button>
          </form>
        </div>

        {result && (
          <div className="prediction-result-section">
            <PredictionResultCard result={result} />
            {result.featureImportance && (
              <FeatureImportanceChart features={result.featureImportance} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

