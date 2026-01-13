import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/dashboardApi.js';
import KPIWidget from '../components/dashboard/KPIWidget.jsx';
import ConversionTrendChart from '../components/dashboard/ConversionTrendChart.jsx';
import PolicyTypeChart from '../components/dashboard/PolicyTypeChart.jsx';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardApi.getStats();
      setStats(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-spinner">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of your insurance conversion metrics</p>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="kpi-grid">
        <KPIWidget
          title="Total Customers"
          value={stats?.totalCustomers || 0}
          icon="👥"
          trend={stats?.customerGrowth || 0}
        />
        <KPIWidget
          title="High Priority Leads"
          value={stats?.highPriorityLeads || 0}
          icon="🔥"
          trend={stats?.priorityGrowth || 0}
        />
        <KPIWidget
          title="Conversion Rate"
          value={`${stats?.conversionRate || 0}%`}
          icon="📈"
          trend={stats?.conversionTrend || 0}
        />
        <KPIWidget
          title="Avg. Probability"
          value={`${stats?.avgProbability || 0}%`}
          icon="🎯"
          trend={stats?.probabilityTrend || 0}
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3 className="chart-title">Conversion Trends</h3>
          <ConversionTrendChart data={stats?.trends || []} />
        </div>
        <div className="chart-card">
          <h3 className="chart-title">Policy Type Distribution</h3>
          <PolicyTypeChart data={stats?.policyDistribution || []} />
        </div>
      </div>

      {stats?.recentPredictions && stats.recentPredictions.length > 0 && (() => {
        // Group predictions by customer and get only the latest one per customer
        const uniqueCustomers = new Map();
        
        stats.recentPredictions.forEach((pred) => {
          // Get customer identifier - prefer customer ID, then name, then email
          const customerId = pred.customer?._id || pred.customer?._id?.toString();
          const customerName = pred.customerName || pred.customer?.name || pred.customer?.email;
          const customerKey = customerId || customerName || 'Unknown';
          
          if (!uniqueCustomers.has(customerKey)) {
            uniqueCustomers.set(customerKey, pred);
          } else {
            // If customer exists, keep the one with the latest date
            const existing = uniqueCustomers.get(customerKey);
            const existingDate = existing.createdAt ? new Date(existing.createdAt) : new Date(0);
            const currentDate = pred.createdAt ? new Date(pred.createdAt) : new Date(0);
            if (currentDate > existingDate) {
              uniqueCustomers.set(customerKey, pred);
            }
          }
        });
        
        const uniquePredictions = Array.from(uniqueCustomers.values())
          .sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
            const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
            return dateB - dateA;
          })
          .slice(0, 5);
        
        if (uniquePredictions.length === 0) {
          return null;
        }
        
        return (
          <div className="recent-section">
            <h2 className="section-title">Recent Predictions</h2>
            <div className="predictions-list">
              {uniquePredictions.map((pred) => (
                <div key={pred._id} className="prediction-card">
                  <div className="prediction-header">
                    <span className="prediction-customer">
                      {pred.customerName || pred.customer?.name || pred.customer?.email || `Prediction #${pred._id?.toString().slice(-6) || 'N/A'}`}
                    </span>
                    <span className={`prediction-badge prediction-badge-${pred.priority}`}>
                      {pred.priority}
                    </span>
                  </div>
                  <div className="prediction-probability">
                    {Math.round((pred.probability || 0) * 100)}% conversion probability
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}


