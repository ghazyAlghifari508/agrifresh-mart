import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const userInfoStr = localStorage.getItem('userInfo');
  const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;

  if (!userInfo) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  // If roles are specified and user's role is not included, redirect based on their role
  if (allowedRoles && !allowedRoles.includes(userInfo.role)) {
    if (userInfo.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (userInfo.role === 'seller') {
      return <Navigate to="/seller/dashboard" replace />;
    } else {
      return <Navigate to="/profile" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;
