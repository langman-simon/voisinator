import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function RequireAdmin() {
  const { token, user } = useSelector((state) => state.auth);

  if (!token || user?.role_label !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
