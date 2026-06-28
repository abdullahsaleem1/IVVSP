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
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route path="/super-admin/*" element={
        <ProtectedRoute allowedRoles={['super_admin']}>
          <AppLayout>
            <Routes>
              <Route path="dashboard" element={<SuperAdminDashboard />} />
            </Routes>
          </AppLayout>
        </ProtectedRoute>
      } />

      <Route path="/zone-admin/*" element={
        <ProtectedRoute allowedRoles={['zone_admin']}>
          <AppLayout>
            <Routes>
              <Route path="dashboard" element={<ZoneAdminDashboard />} />
            </Routes>
          </AppLayout>
        </ProtectedRoute>
      } />

      <Route path="/officer/*" element={
        <ProtectedRoute allowedRoles={['officer']}>
          <AppLayout>
            <Routes>
              <Route path="dashboard" element={<OfficerDashboard />} />
            </Routes>
          </AppLayout>
        </ProtectedRoute>
      } />

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;