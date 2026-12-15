import { NavLink } from "react-router";
import { useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { clearUsers } from "../store/slices/userSlice";

export default function SideBar() {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(clearUsers());
    dispatch(logout());
  };

  return (
    <aside className="sidebar">
      <h1>Voisinator</h1>
      <span>ADMIN</span>

      <nav>
        <NavLink to="/users">Utilisateurs</NavLink>
        <NavLink to="/publications">Publications</NavLink>
        <NavLink to="/participations">Participations</NavLink>
        <NavLink to="/categories">Catégories</NavLink>
        <NavLink to="/roles">Rôles</NavLink>
      </nav>

      <p>Administrateur</p>
      <button type="button" onClick={handleLogout}>
        Se déconnecter
      </button>
    </aside>
  );
}
