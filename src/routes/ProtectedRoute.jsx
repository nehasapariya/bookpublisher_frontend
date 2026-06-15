import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const ROLE_HOME = {
  user: '/dashboard/user',
  admin: '/dashboard',
  author: '/dashboard',
  vendor: '/dashboard',
};

export default function ProtectedRoute() {
  const { token, user } = useSelector((s) => s.auth);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Redirect user/author roles from bare /dashboard to their home
  if (location.pathname === '/dashboard' && user?.role?.toLowerCase() === 'user') {
    return <Navigate to="/dashboard/user" replace />;
  }
  if (location.pathname === '/dashboard' && user?.role?.toLowerCase() === 'author') {
    return <Navigate to="/dashboard/author" replace />;
  }
  if (location.pathname === '/dashboard' && user?.role?.toLowerCase() === 'vendor') {
    return <Navigate to="/dashboard/vendor" replace />;
  }

  return <Outlet />;
}
