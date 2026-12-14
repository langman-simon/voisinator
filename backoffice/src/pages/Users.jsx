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
import Pagination from "../components/Pagination";
import ActionButtons from "../components/ActionButtons";
import { searchKeys, columns, fields } from "../config/userConfig";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

export default function Users() {
  const token = useSelector((state) => state.auth.token);
  const users = useSelector((state) => state.user.users);

  const [selectedUser, setSelectedUser] = useState(null);

  const [mode, setMode] = useState("detail");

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

  const {
    search,
    setSearch,
    filteredRows: filteredUsers,
  } = useSearch(users, searchKeys);

  const {
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedRows: paginatedUsers,
  } = usePagination(filteredUsers, 5);

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleAdd = () => {
    setMode("add");
  };

  const handleEdit = () => {
    setMode("edit");
  };

  const handleCancel = () => {
    setMode("detail");
  };

  const handleRowClick = (user) => {
    setSelectedUser(user);
    setMode("detail");
  };

  const handleDelete = () => {
    console.log("Supprimer :", selectedUser);
  };

  return (
    <div>
      <h1>Utilisateurs</h1>
      <SearchBar search={search} onSearchChange={handleSearchChange} />
      <ActionButtons
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        disabled={!selectedUser}
      />
      <DataTable
        columns={columns}
        rows={paginatedUsers}
        onRowClick={handleRowClick}
      />
      {mode === "detail" && (
        <DetailPanel
          title="Détails de l'utilisateur"
          item={selectedUser}
          fields={fields}
        />
      )}

      {mode === "add" && (
        <section>
          <h2>Ajouter un utilisateur</h2>
          <button onClick={handleCancel}>Annuler</button>
        </section>
      )}

      {mode === "edit" && (
        <section>
          <h2>Modifier un utilisateur</h2>
          <button onClick={handleCancel}>Annuler</button>
        </section>
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
