import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { setRoles } from "../store/slices/roleSlice";
import {
    getAllRoles,
    createRole,
    updateRole,
    deleteRole
} from "../services/roleService";
import DataTable from "../components/DataTable";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import { searchKeys, columns } from "../config/roleConfig";
import getErrorMessage from "../utils/getErrorMessage";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";
import RoleForm from "../components/forms/RoleForm";
import PopupDelete from "../components/PopupDelete";

export default function Roles() {
    const [mode, setMode] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);

    const [roleToDelete, setRoleToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const token = useSelector((state) => state.auth.token);
    const roles = useSelector((state) => state.role.roles);

    const [errorMessage, setErrorMessage] = useState("");

    const dispatch = useDispatch();

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await getAllRoles(token);
                dispatch(setRoles(response));
            } catch (error) {
                setErrorMessage(getErrorMessage(error));
            }
        };

        fetchRoles();
    }, [dispatch, token]);

    const {
        search,
        setSearch,
        filteredRows: filteredRoles,
    } = useSearch(roles, searchKeys);

    const {
        currentPage,
        setCurrentPage,
        totalPages,
        paginatedRows: paginatedRoles,
    } = usePagination(filteredRoles, 5);

    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleAdd = () => {
        setSelectedRole(null);
        setErrorMessage("");
        setMode("add");
    };

    const handleCancel = () => {
        setSelectedRole(null);
        setErrorMessage("");
        setMode(null);
    };

    const handleDeleteRequest = (role) => {
        if (role.label === "admin" || role.label === "user") {
            setErrorMessage("Les rôles système ne peuvent pas être supprimés.");
            return;
        }

        setErrorMessage("");
        setRoleToDelete(role);
    };

    // Généré par IA
    const handleDelete = async () => {
        if (!roleToDelete || isDeleting) return;

        setErrorMessage("");
        setIsDeleting(true);

        try {
            await deleteRole(roleToDelete.id, token);

            const updatedRoles = await getAllRoles(token);
            dispatch(setRoles(updatedRoles));

            if (selectedRole?.id === roleToDelete.id) {
                setSelectedRole(null);
                setMode(null);
            }

            setCurrentPage(1);
            setRoleToDelete(null);
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
            setRoleToDelete(null);
        } finally {
            setIsDeleting(false);
        }
    };
    // Fin du code généré par IA

    const handleSubmit = async (roleData) => {
        setErrorMessage("");

        try {
            if (mode === "add") {
                await createRole(roleData, token);
            } else if (mode === "edit") {
                await updateRole(selectedRole.id, roleData, token);
            }

            const updatedRoles = await getAllRoles(token);
            dispatch(setRoles(updatedRoles));

            setSelectedRole(null);
            setCurrentPage(1);
            setMode(null);
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        }
    };

    const handleRowClick = (role) => {
        if (role.label === "admin" || role.label === "user") {
            setErrorMessage("Les rôles système ne peuvent pas être modifiés.");
            return;
        }

        setSelectedRole(role);
        setErrorMessage("");
        setMode("edit");
    };

    return (
        <div>
            <h1>Rôles</h1>

            <div className="table-toolbar">
                <SearchBar
                    search={search}
                    onSearchChange={handleSearchChange}
                />

                <button
                    type="button"
                    className="btn-primary"
                    onClick={handleAdd}
                >
                    Nouveau rôle
                </button>
            </div>

            <DataTable
                columns={columns}
                rows={paginatedRoles}
                onRowClick={handleRowClick}
                onDelete={handleDeleteRequest}
                selectedId={selectedRole?.id}
            />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            {(mode === "add" || mode === "edit") && (
                <RoleForm
                    key={mode === "edit" ? selectedRole.id : "add"}
                    role={mode === "edit" ? selectedRole : null}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            )}

            {errorMessage && (
                <p className="error-message">{errorMessage}</p>
            )}
            {roleToDelete && (
                <PopupDelete
                    title="Supprimer ce rôle ?"
                    message={`Cette action est irréversible. Voulez-vous vraiment supprimer ${roleToDelete.label} ?`}
                    onCancel={() => {
                        if (!isDeleting) setRoleToDelete(null);
                    }}
                    onConfirm={handleDelete}
                    isLoading={isDeleting}
                />
            )}
        </div>
    );
}