import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const isAuthenticated = !!localStorage.getItem("user"); // user login state check

  return isAuthenticated ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
