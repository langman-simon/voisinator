// inspiration :
// https://chatgpt.com/
// https://react.dev/reference/react/useEffect
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { getAllUsers } from "../services/userService";
import { setUsers } from "../store/slices/userSlice";

export default function Users() {
  const token = useSelector((state) => state.auth.token);
  const users = useSelector((state) => state.user.users);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getAllUsers(token);
        dispatch(setUsers(response));
      } catch (error) {
        console.error(error);
      }
    };

    fetchUsers();
  }, [token, dispatch]);

  return (
    <div>
      <h1>Utilisateurs</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Pseudo</th>
            <th>Email</th>
            <th>Rôle</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.pseudo}</td>
              <td>{user.email}</td>
              <td>{user.role_label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
