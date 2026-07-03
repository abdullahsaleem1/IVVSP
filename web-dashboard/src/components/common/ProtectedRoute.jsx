import { Navigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

/**
 * Route guard component.
 * - Redirects unauthenticated users to /login
 * - Redirects authenticated users whose role isn't in allowedRoles to /unauthorized
 *
 * @param {React.ReactNode} children - The protected page component
 * @param {string[]} allowedRoles    - Roles that can access this route
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
