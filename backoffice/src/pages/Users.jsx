// inspiration :
// https://chatgpt.com/
// https://react.dev/reference/react/useEffect
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
} from "../services/userService";
import { setUsers } from "../store/slices/userSlice";
import DataTable from "../components/DataTable";
import DetailPanel from "../components/DetailPanel";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import ActionButtons from "../components/ActionButtons";
import UserForm from "../components/forms/UserForm";
import { searchKeys, columns, fields } from "../config/userConfig";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

export default function Users() {
  const token = useSelector((state) => state.auth.token);
  const users = useSelector((state) => state.user.users);

  const [selectedUser, setSelectedUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleDelete = async () => {
    if (!selectedUser) return;

    //fenetre par defaut proposer par l'ia, a upgrade si on a le temps
    if (!window.confirm("Supprimer cet utilisateur ?")) return;

    setErrorMessage("");

    try {
      await deleteUser(selectedUser.id, token);

      const updatedUsers = await getAllUsers(token);

      dispatch(setUsers(updatedUsers));

      setSelectedUser(null);
      setCurrentPage(1);
      setMode("detail");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  // généré par IA
  const handleSubmit = async (userData) => {
    setErrorMessage("");

    try {
      if (mode === "add") {
        await createUser(userData);
      } else if (mode === "edit") {
        await updateUser(selectedUser.id, userData, token);
      }

      const updatedUsers = await getAllUsers(token);

      dispatch(setUsers(updatedUsers));

      setSelectedUser(null);
      setMode("detail");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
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

      {(mode === "add" || mode === "edit") && (
        <UserForm
          key={mode === "edit" ? selectedUser.id : "add"}
          user={mode === "edit" ? selectedUser : null}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
