import { Navigate } from 'react-router-dom';

// Frontend middleware: checks localStorage for token + role
function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token) {
    // No token → redirect to appropriate login
    return <Navigate to={requiredRole === 'admin' ? '/admin/login' : '/login'} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    // Wrong role → redirect
    return <Navigate to={requiredRole === 'admin' ? '/admin/login' : '/login'} replace />;
  }

  return children;
}

export default ProtectedRoute;
