import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLE_HOME, isOrganizationRole, normalizeRole } from '../constants/roles';

export default function ProtectedRoute({ children, role, roles, allowPendingOrganization = false }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const allowedRoles = roles || (role ? [role] : []);
  const userRole = normalizeRole(user?.role);
  if (allowedRoles.length && !allowedRoles.includes(userRole)) {
    return <Navigate to={ROLE_HOME[userRole] || '/login'} replace />;
  }
  if (isOrganizationRole(userRole) && user?.organizationStatus !== 'verified' && !allowPendingOrganization) {
    return <Navigate to={`/${userRole}/verification-pending`} replace />;
  }
  if (allowPendingOrganization && user?.organizationStatus === 'verified') {
    return <Navigate to={ROLE_HOME[userRole]} replace />;
  }
  return children;
}
