import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { customerApi } from '../api/customerApi.js';

export default function AddCustomer() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    job: '',
    marital: '',
    education_qual: '',
    call_type: '',
    day: '',
    mon: '',
    dur: '',
    num_calls: '',
    prev_outcome: '',
    policyType: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await customerApi.create(formData);
      navigate('/customers');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create customer');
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
          <h1 className="page-title">Add New Customer</h1>
          <p className="page-subtitle">Enter customer information</p>
        </div>
        <button className="btn-secondary" onClick={() => navigate('/customers')}>
          Cancel
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={handleSubmit} className="customer-form">
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            </div>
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
          </div>
        </div>

        <div className="form-section">
          <h3>Demographics</h3>
          <div className="form-row">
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
          </div>
          <div className="form-row">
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
            <div className="form-group">
              <label>Policy Type</label>
              <select
                value={formData.policyType}
                onChange={(e) => handleChange('policyType', e.target.value)}
              >
                <option value="">Select policy type</option>
                <option value="life">Life Insurance</option>
                <option value="health">Health Insurance</option>
                <option value="vehicle">Vehicle Insurance</option>
                <option value="travel">Travel Insurance</option>
                <option value="property">Property Insurance</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Call Information</h3>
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
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={() => navigate('/customers')}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Customer'}
          </button>
        </div>
      </form>
    </div>
  );
}





