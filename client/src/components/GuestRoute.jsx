import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
function GuestRoute() {
  const { user, loading } = useContext(AuthContext);
  if (loading) {
    return <p>Loading...</p>;
  }
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}
export default GuestRoute;
