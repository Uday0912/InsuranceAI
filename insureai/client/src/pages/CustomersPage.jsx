import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { customerApi } from '../api/customerApi.js';
import ConversionBadge from '../components/customers/ConversionBadge.jsx';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [filters, setFilters] = useState({
    job: '',
    marital: '',
    education: '',
    policyType: '',
    ageMin: '',
    ageMax: '',
    callsMin: '',
    callsMax: '',
    durationMin: '',
    durationMax: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const response = await customerApi.getAll();
      setCustomers(response.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load customers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({
      job: '',
      marital: '',
      education: '',
      policyType: '',
      ageMin: '',
      ageMax: '',
      callsMin: '',
      callsMax: '',
      durationMin: '',
      durationMax: ''
    });
    setSearchTerm('');
  };

  const handleDeleteClick = (e, customer) => {
    e.stopPropagation();
    setDeleteConfirm(customer);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirm) return;

    try {
      setDeleting(true);
      await customerApi.delete(deleteConfirm._id);
      setCustomers(customers.filter(c => c._id !== deleteConfirm._id));
      setDeleteConfirm(null);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete customer');
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteConfirm(null);
  };

  const filteredCustomers = customers.filter(customer => {
    // Text search
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = (
        customer.name?.toLowerCase().includes(searchLower) ||
        customer.email?.toLowerCase().includes(searchLower) ||
        customer.job?.toLowerCase().includes(searchLower) ||
        customer.policyType?.toLowerCase().includes(searchLower)
      );
      if (!matchesSearch) return false;
    }

    // Filter by job
    if (filters.job && customer.job !== filters.job) return false;

    // Filter by marital status
    if (filters.marital && customer.marital !== filters.marital) return false;

    // Filter by education
    if (filters.education && customer.education_qual !== filters.education) return false;

    // Filter by policy type
    if (filters.policyType && customer.policyType !== filters.policyType) return false;

    // Filter by age range
    if (filters.ageMin && (customer.age || 0) < parseInt(filters.ageMin)) return false;
    if (filters.ageMax && (customer.age || 0) > parseInt(filters.ageMax)) return false;

    // Filter by number of calls
    if (filters.callsMin && (customer.num_calls || 0) < parseInt(filters.callsMin)) return false;
    if (filters.callsMax && (customer.num_calls || 0) > parseInt(filters.callsMax)) return false;

    // Filter by duration
    if (filters.durationMin && (customer.dur || 0) < parseInt(filters.durationMin)) return false;
    if (filters.durationMax && (customer.dur || 0) > parseInt(filters.durationMax)) return false;

    return true;
  });

  const activeFiltersCount = Object.values(filters).filter(v => v !== '').length;

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">Loading customers...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers</h1>
          <p className="page-subtitle">Manage and view all customer records</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/customers/add')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Add Customer
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="search-bar">
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8" strokeWidth="2"/>
          <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search customers by name, email, job, or policy type..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button 
          className="filter-toggle-btn" 
          onClick={() => setShowFilters(!showFilters)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          Filters
          {activeFiltersCount > 0 && (
            <span className="filter-badge">{activeFiltersCount}</span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filters-header">
            <h3>Advanced Filters</h3>
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear All
            </button>
          </div>
          <div className="filters-grid">
            <div className="filter-group">
              <label>Job</label>
              <select
                value={filters.job}
                onChange={(e) => handleFilterChange('job', e.target.value)}
              >
                <option value="">All Jobs</option>
                <option value="management">Management</option>
                <option value="technician">Technician</option>
                <option value="entrepreneur">Entrepreneur</option>
                <option value="blue-collar">Blue Collar</option>
                <option value="retired">Retired</option>
                <option value="admin">Admin</option>
                <option value="services">Services</option>
                <option value="student">Student</option>
                <option value="unemployed">Unemployed</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Marital Status</label>
              <select
                value={filters.marital}
                onChange={(e) => handleFilterChange('marital', e.target.value)}
              >
                <option value="">All Status</option>
                <option value="married">Married</option>
                <option value="single">Single</option>
                <option value="divorced">Divorced</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Education</label>
              <select
                value={filters.education}
                onChange={(e) => handleFilterChange('education', e.target.value)}
              >
                <option value="">All Education</option>
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
                <option value="tertiary">Tertiary</option>
                <option value="unknown">Unknown</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Policy Type</label>
              <select
                value={filters.policyType}
                onChange={(e) => handleFilterChange('policyType', e.target.value)}
              >
                <option value="">All Types</option>
                <option value="life">Life Insurance</option>
                <option value="health">Health Insurance</option>
                <option value="vehicle">Vehicle Insurance</option>
                <option value="travel">Travel Insurance</option>
                <option value="property">Property Insurance</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Age Range</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.ageMin}
                  onChange={(e) => handleFilterChange('ageMin', e.target.value)}
                />
                <span>to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.ageMax}
                  onChange={(e) => handleFilterChange('ageMax', e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Number of Calls</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.callsMin}
                  onChange={(e) => handleFilterChange('callsMin', e.target.value)}
                />
                <span>to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.callsMax}
                  onChange={(e) => handleFilterChange('callsMax', e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Duration (seconds)</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.durationMin}
                  onChange={(e) => handleFilterChange('durationMin', e.target.value)}
                />
                <span>to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.durationMax}
                  onChange={(e) => handleFilterChange('durationMax', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="customers-stats">
        <div className="stat-card">
          <div className="stat-value">{customers.length}</div>
          <div className="stat-label">Total Customers</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{filteredCustomers.length}</div>
          <div className="stat-label">Filtered Results</div>
        </div>
      </div>

      <div className="customers-table-container">
        <table className="customers-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Job</th>
              <th>Marital Status</th>
              <th>Education</th>
              <th>Policy Type</th>
              <th>Duration</th>
              <th>Calls</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan="10" className="empty-state">
                  {searchTerm || activeFiltersCount > 0 ? 'No customers found matching your filters' : 'No customers found. Add your first customer!'}
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr key={customer._id} onClick={() => navigate(`/customers/${customer._id}`)} className="table-row-clickable">
                  <td>
                    <div className="customer-name-cell">
                      <div className="customer-avatar">{customer.name?.charAt(0) || '?'}</div>
                      <span>{customer.name || 'N/A'}</span>
                    </div>
                  </td>
                  <td>{customer.email || 'N/A'}</td>
                  <td>{customer.age || 'N/A'}</td>
                  <td>{customer.job || 'N/A'}</td>
                  <td>{customer.marital || 'N/A'}</td>
                  <td>{customer.education_qual || 'N/A'}</td>
                  <td>
                    <span className="policy-badge">{customer.policyType || 'N/A'}</span>
                  </td>
                  <td>{customer.dur ? `${customer.dur}s` : 'N/A'}</td>
                  <td>{customer.num_calls || 0}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/customers/${customer._id}`);
                        }}
                        title="View Details"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                          <circle cx="12" cy="12" r="3"/>
                        </svg>
                      </button>
                      <button
                        className="btn-icon btn-delete"
                        onClick={(e) => handleDeleteClick(e, customer)}
                        title="Delete Customer"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {deleteConfirm && (
        <div className="modal-overlay" onClick={handleDeleteCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Delete Customer</h3>
              <button className="modal-close" onClick={handleDeleteCancel}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete <strong>{deleteConfirm.name || deleteConfirm.email || 'this customer'}</strong>?
              </p>
              <p className="modal-warning">This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={handleDeleteCancel} disabled={deleting}>
                Cancel
              </button>
              <button className="btn-danger" onClick={handleDeleteConfirm} disabled={deleting}>
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
