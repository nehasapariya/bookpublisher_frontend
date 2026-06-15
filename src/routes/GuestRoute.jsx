import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ROLE_HOME = {
  user: '/dashboard/user',
  author: '/dashboard/author',
  vendor: '/dashboard/vendor',
  admin: '/dashboard',
};

export default function GuestRoute() {
  const { token, user } = useSelector((s) => s.auth);

  if (token) {
    const home = ROLE_HOME[user?.role?.toLowerCase()] || '/dashboard';
    return <Navigate to={home} replace />;
  }

  return <Outlet />;
}
