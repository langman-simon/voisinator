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
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import UserForm from "../components/forms/UserForm";
import { searchKeys, columns } from "../config/userConfig";
import getErrorMessage from "../utils/getErrorMessage";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

export default function Users() {
  const token = useSelector((state) => state.auth.token);
  const users = useSelector((state) => state.user.users);

  const [selectedUser, setSelectedUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [mode, setMode] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getAllUsers(token);
        dispatch(setUsers(response));
      } catch (error) {
        setErrorMessage(getErrorMessage(error));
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
    setSelectedUser(null);
    setErrorMessage("");
    setMode("add");
  };

  const handleRowClick = (user) => {
    setSelectedUser(user);
    setErrorMessage("");
    setMode("edit");
  };

  const handleCancel = () => {
    setSelectedUser(null);
    setErrorMessage("");
    setMode(null);
  };

  // généré par IA
  const handleDelete = async (user) => {
    if (!window.confirm(`Supprimer ${user.pseudo} ?`)) return;

    setErrorMessage("");

    try {
      await deleteUser(user.id, token);

      const updatedUsers = await getAllUsers(token);
      dispatch(setUsers(updatedUsers));

      setSelectedUser(null);
      setCurrentPage(1);
      setMode(null);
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
      setCurrentPage(1);
      setMode(null);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <div>
      <h1>Utilisateurs</h1>
      <div className="table-toolbar">
        <SearchBar search={search} onSearchChange={handleSearchChange} />

        <button type="button" className="btn-primary" onClick={handleAdd}>
          + Nouvel utilisateur
        </button>
      </div>
      <DataTable
        columns={columns}
        rows={paginatedUsers}
        onRowClick={handleRowClick}
        onDelete={handleDelete}
        selectedId={selectedUser?.id}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {(mode === "add" || mode === "edit") && (
        <UserForm
          key={mode === "edit" ? selectedUser.id : "add"}
          user={mode === "edit" ? selectedUser : null}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
}
