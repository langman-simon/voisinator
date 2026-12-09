import { NavLink, Outlet } from "react-router-dom";
import "../styles/AdminLayout.css";

const navigation = [
  { label: "Utilisateurs", path: "/admin/users" },
  { label: "Publications", path: "/admin/publications" },
  { label: "Catégories", path: "/admin/categories" },
  { label: "Rôles", path: "/admin/roles" },
  { label: "Participations", path: "/admin/participations" },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <header className="admin-brand">
          <h2>Voisinator</h2>
          <span>ADMIN</span>
        </header>

        <nav className="admin-navigation">
          {navigation.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <footer className="admin-sidebar-footer">
          <strong>Administrateur</strong>
          <button type="button" disabled>
            Se déconnecter
          </button>
        </footer>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
