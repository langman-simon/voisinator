import SideBar from "../components/SideBar";
import { Outlet } from "react-router";

export default function AdminLayout() {
  return (
    <div>
      <SideBar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
