import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * Wraps a route — redirects to /login if the user is not authenticated.
 * Passes the attempted location in state so LoginPage can redirect back after login.
 */
export default function ProtectedRoute({ children }) {
  const { isAuth } = useAuth();
  const location   = useLocation();

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
