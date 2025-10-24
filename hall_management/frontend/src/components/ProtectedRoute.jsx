import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  // Only enforce role if role prop is provided
  if (role) {
    // If not logged in, show nothing or optionally a message
    if (!user) return <Navigate to="/" replace />; 

    // If role mismatch, redirect to their dashboard
    if (user.role !== role) {
      if (user.role === "student") return <Navigate to="/profile" replace />;
      if (user.role === "warden") return <Navigate to="/warden/dashboard" replace />;
      return <Navigate to="/" replace />;
    }
  }

  return children;
}
