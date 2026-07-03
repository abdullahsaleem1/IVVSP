import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import ProtectedRoute from '../components/common/ProtectedRoute';
import AppLayout from '../components/layout/AppLayout';
import SuperAdminDashboard from '../pages/super-admin/Dashboard';
import ZoneAdminDashboard from '../pages/zone-admin/Dashboard';
import OfficerDashboard from '../pages/officer/Dashboard';
import Unauthorized from '../pages/Unauthorized';

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Super Admin */}
      <Route
        path="/super-admin/*"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<SuperAdminDashboard />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Zone Admin */}
      <Route
        path="/zone-admin/*"
        element={
          <ProtectedRoute allowedRoles={['zone_admin']}>
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<ZoneAdminDashboard />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Officer */}
      <Route
        path="/officer/*"
        element={
          <ProtectedRoute allowedRoles={['officer']}>
            <AppLayout>
              <Routes>
                <Route path="dashboard" element={<OfficerDashboard />} />
                <Route path="*" element={<Navigate to="dashboard" replace />} />
              </Routes>
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Default → login */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
