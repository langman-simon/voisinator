import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import RequireAdmin from "./RequireAdmin.jsx";
import AdminLayout from "../components/AdminLayout.jsx";
import Login from "../pages/Login.jsx";
import Users from "../pages/Users.jsx";
import Publications from "../pages/Publications.jsx";
import Categories from "../pages/Categories.jsx";
import Roles from "../pages/Roles.jsx";
import Participations from "../pages/Participations.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireAdmin />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<Users />} />
          <Route path="publications" element={<Publications />} />
          <Route path="categories" element={<Categories />} />
          <Route path="roles" element={<Roles />} />
          <Route path="participations" element={<Participations />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/admin/users" replace />} />
    </Routes>
  );
}
