import SideBar from "../components/SideBar";
import { Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <SideBar />

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
