import { Navigate } from 'react-router-dom';
export function ProtectedRoute({ user, loading, allowedRoles, children }) {
  if (loading) return <div>Checking session...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
