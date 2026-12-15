import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../services/categoryService";
import { setCategories } from "../store/slices/categorySlice";
import DataTable from "../components/DataTable";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import CategoryForm from "../components/forms/CategoryForm";
import { searchKeys, columns } from "../config/categoryConfig";
import getErrorMessage from "../utils/getErrorMessage";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

export default function Categories() {
    const token = useSelector((state) => state.auth.token);
    const categories = useSelector((state) => state.category.categories);

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [mode, setMode] = useState(null);

    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getAllCategories();
                dispatch(setCategories(response));
            } catch (error) {
                setErrorMessage(getErrorMessage(error));
            }
        };

        fetchCategories();
    }, [dispatch]);

    const {
        search,
        setSearch,
        filteredRows: filteredCategories,
    } = useSearch(categories, searchKeys);

    const {
        currentPage,
        setCurrentPage,
        totalPages,
        paginatedRows: paginatedCategories,
    } = usePagination(filteredCategories, 5);

    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleAdd = () => {
        setSelectedCategory(null);
        setErrorMessage("");
        setMode("add");
    };

    const handleRowClick = (category) => {
        setSelectedCategory(category);
        setErrorMessage("");
        setMode("edit");
    };

    const handleCancel = () => {
        setSelectedCategory(null);
        setErrorMessage("");
        setMode(null);
    };

    // Généré par IA
    const handleDelete = async (category) => {
        if (!window.confirm(`Supprimer ${category.label} ?`)) return;

        setErrorMessage("");

        try {
            await deleteCategory(category.id, token);

            const updatedCategories = await getAllCategories();
            dispatch(setCategories(updatedCategories));

            setSelectedCategory(null);
            setCurrentPage(1);
            setMode(null);
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        }
    };

    // Généré par IA
    const handleSubmit = async (categoryData) => {
        setErrorMessage("");

        try {
            if (mode === "add") {
                await createCategory(categoryData, token);
            } else if (mode === "edit") {
                await updateCategory(
                    selectedCategory.id,
                    categoryData,
                    token
                );
            }

            const updatedCategories = await getAllCategories();
            dispatch(setCategories(updatedCategories));

            setSelectedCategory(null);
            setCurrentPage(1);
            setMode(null);
        } catch (error) {
            setErrorMessage(getErrorMessage(error));
        }
    };

    return (
        <div>
            <h1>Catégories</h1>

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
                    Nouvelle catégorie
                </button>
            </div>

            <DataTable
                columns={columns}
                rows={paginatedCategories}
                onRowClick={handleRowClick}
                onDelete={handleDelete}
                selectedId={selectedCategory?.id}
            />

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />

            {(mode === "add" || mode === "edit") && (
                <CategoryForm
                    key={mode === "edit" ? selectedCategory.id : "add"}
                    category={mode === "edit" ? selectedCategory : null}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            )}

            {errorMessage && (
                <p className="error-message">{errorMessage}</p>
            )}
        </div>
    );
}