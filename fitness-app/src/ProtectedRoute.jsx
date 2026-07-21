import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const role = localStorage.getItem("role");
  const firstTimeUser = localStorage.getItem("firstTimeUser");

  if (!role) {
    // Not logged in
    return <Navigate to="/" />;
  }

  if (role === "USER" && firstTimeUser === "true") {
    return <Navigate to="/health-setup" />;
  }

  if (role === "USER") {
    return children; 
  }

  if (role === "COACH") {
    return children; 
  }

  return <Navigate to="/" />; 
};

export default ProtectedRoute;
