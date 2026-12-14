// inspiration :
// https://chatgpt.com/
// https://react.dev/reference/react/useEffect
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getAllUsers } from "../services/userService";
import { setUsers } from "../store/slices/userSlice";
import DataTable from "../components/DataTable";
import DetailPanel from "../components/DetailPanel";
import SearchBar from "../components/SearchBar";
import filterData from "../utils/filterData";
import Pagination from "../components/Pagination";

const searchKeys = [
  "id",
  "pseudo",
  "first_name",
  "name",
  "email",
  "role_label",
];
const columns = [
  { key: "id", label: "ID" },
  { key: "pseudo", label: "Pseudo" },
  { key: "first_name", label: "Prénom" },
  { key: "name", label: "Nom" },
  { key: "email", label: "Email" },
  { key: "role_label", label: "Rôle" },
];

const fields = [
  { key: "id", label: "Identifiant" },
  { key: "pseudo", label: "Pseudo" },
  { key: "first_name", label: "Prénom" },
  { key: "name", label: "Nom" },
  { key: "email", label: "Email" },
  { key: "role_label", label: "Rôle" },
  { key: "user_address", label: "Adresse" },
  { key: "search_radius_km", label: "Rayon de recherche" },
];

export default function Users() {
  const token = useSelector((state) => state.auth.token);
  const users = useSelector((state) => state.user.users);

  const [search, setSearch] = useState("");

  const [selectedUser, setSelectedUser] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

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

  const filteredUsers = filterData(users, search, searchKeys);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <div>
      <h1>Utilisateurs</h1>
      <SearchBar search={search} onSearchChange={handleSearchChange} />
      <DataTable
        columns={columns}
        rows={paginatedUsers}
        onRowClick={setSelectedUser}
      />
      <DetailPanel
        title="Détails de l'utilisateur"
        item={selectedUser}
        fields={fields}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
