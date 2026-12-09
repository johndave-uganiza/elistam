import { Navigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const location = useLocation();

  if (isAuthLoading) return null;

  return isAuthenticated ? (
    children
  ) : (
    // The state property stores the original location which the user tries to access through a named property.
    <Navigate to="/login" state={{ from: location }} />
  );

  
}

export default ProtectedRoute;
