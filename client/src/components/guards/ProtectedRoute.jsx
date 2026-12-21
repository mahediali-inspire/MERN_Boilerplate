// Sends signed-out visitors to /login.
import { Navigate, Outlet } from "react-router-dom";

import PageSkeleton from "../feedback/PageSkeleton.jsx";
import { useAuth } from "../../hooks/useAuth.js";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) return <PageSkeleton />;

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
