import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

export default function RequireAdmin() {
  const { connectedUser, token } = useSelector((state) => state.auth);

  if (!token || connectedUser?.role_label !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
