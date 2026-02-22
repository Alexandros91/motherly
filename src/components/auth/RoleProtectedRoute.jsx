import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function RoleProtectedRoute({ children, allowedRoles }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: "#E8B4C8" }}></div>
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to='/login' replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to='/' replace />;
  }

  return children;
}

export default RoleProtectedRoute;