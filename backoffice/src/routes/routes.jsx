// DÉPENDANCES : importe les outils de navigation de React Router.
import { Routes, Route, Navigate } from "react-router-dom";

// STRUCTURE : importe le layout commun du backoffice.
import AdminLayout from "../components/AdminLayout.jsx";

// PAGES : importe les différentes rubriques administratives.
import Users from "../pages/Users.jsx";
import Publications from "../pages/Publications.jsx";
import Categories from "../pages/Categories.jsx";
import Roles from "../pages/Roles.jsx";
import Participations from "../pages/Participations.jsx";

// ROUTAGE : centralise les routes et les redirections du backoffice.
export default function AppRoutes() {
  return (
    <Routes>
      {/* REDIRECTION : définit la page d'accueil du backoffice. */}
      <Route path="/" element={<Navigate to="/admin/users" replace />} />

      {/* ADMINISTRATION : applique le layout commun à toutes les rubriques. */}
      <Route path="/admin" element={<AdminLayout />}>
        {/* REDIRECTION : affiche les utilisateurs par défaut. */}
        <Route index element={<Navigate to="users" replace />} />

        {/* RUBRIQUES : associe chaque URL à sa page administrative. */}
        <Route path="users" element={<Users />} />
        <Route path="publications" element={<Publications />} />
        <Route path="categories" element={<Categories />} />
        <Route path="roles" element={<Roles />} />
        <Route path="participations" element={<Participations />} />
      </Route>

      {/* ROUTE INCONNUE : redirige vers la page d'accueil. */}
      <Route path="*" element={<Navigate to="/admin/users" replace />} />
    </Routes>
  );
}
