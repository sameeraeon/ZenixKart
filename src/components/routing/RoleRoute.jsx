import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function RoleRoute({ allowedRoles, children }) {
  const { profile, loading } = useAuth();

  if (loading) {
    return <div className="py-16 text-center text-slate-500">Loading role access...</div>;
  }

  if (!allowedRoles.includes(profile?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default RoleRoute;
