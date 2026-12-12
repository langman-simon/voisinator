import { NavLink } from "react-router";

export default function SideBar() {
  return (
    <aside>
      <h1>Voisinator</h1>
      <span>ADMIN</span>

      <nav>
        <NavLink to="/users">Utilisateurs</NavLink>
        <NavLink to="/publications">Publications</NavLink>
        <NavLink to="/participations">Participations</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/roles">Roles</NavLink>
      </nav>

      <p>Administrateur</p>
      <button type="button">Se déconnecter</button>
    </aside>
  );
}
