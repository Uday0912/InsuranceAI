import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/dashboardApi.js';
import ConversionTrendChart from '../components/dashboard/ConversionTrendChart.jsx';
import PolicyTypeChart from '../components/dashboard/PolicyTypeChart.jsx';

export default function ReportsPage() {
  const [stats, setStats] = useState(null);
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const [statsRes, trendsRes] = await Promise.all([
        dashboardApi.getStats(),
        dashboardApi.getTrends()
      ]);
      setStats(statsRes.data);
      setTrends(trendsRes.data);
      setError('');
    } catch (err) {
      setError('Failed to load reports');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Comprehensive insights and performance metrics</p>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="reports-grid">
        <div className="report-card">
          <h3 className="report-title">Conversion Trends</h3>
          <ConversionTrendChart 
            data={trends?.trends ? trends.trends.map(t => ({
              label: t.month,
              value: t.conversionRate
            })) : []} 
          />
        </div>

        <div className="report-card">
          <h3 className="report-title">Policy Distribution</h3>
          <PolicyTypeChart data={stats?.policyDistribution || []} />
        </div>

        <div className="report-card">
          <h3 className="report-title">Key Metrics</h3>
          <div className="metrics-list">
            <div className="metric-item">
              <span className="metric-label">Total Customers</span>
              <span className="metric-value">{stats?.totalCustomers || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">High Priority Leads</span>
              <span className="metric-value">{stats?.highPriorityLeads || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Conversion Rate</span>
              <span className="metric-value">{stats?.conversionRate || 0}%</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Average Probability</span>
              <span className="metric-value">{stats?.avgProbability || 0}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}





