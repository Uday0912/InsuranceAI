import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from '../pages/DashboardPage.jsx';
import PredictionPage from '../pages/PredictionPage.jsx';
import PredictionHistoryPage from '../pages/PredictionHistoryPage.jsx';
import CustomersPage from '../pages/CustomersPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import AddCustomer from '../pages/AddCustomer.jsx';
import CustomerDetails from '../pages/CustomerDetails.jsx';
import ReportsPage from '../pages/ReportsPage.jsx';
import ProtectedRoute from '../components/layout/ProtectedRoute.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import Sidebar from '../components/layout/Sidebar.jsx';

function Shell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="layout">
      <div className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`} onClick={closeSidebar}></div>
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      <div className="layout-main">
        <Navbar onMenuClick={toggleSidebar} />
        <main>{children}</main>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Shell>
              <DashboardPage />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers"
        element={
          <ProtectedRoute>
            <Shell>
              <CustomersPage />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers/add"
        element={
          <ProtectedRoute>
            <Shell>
              <AddCustomer />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers/:id"
        element={
          <ProtectedRoute>
            <Shell>
              <CustomerDetails />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/predict"
        element={
          <ProtectedRoute>
            <Shell>
              <PredictionPage />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/predictions/history"
        element={
          <ProtectedRoute>
            <Shell>
              <PredictionHistoryPage />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Shell>
              <ReportsPage />
            </Shell>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

