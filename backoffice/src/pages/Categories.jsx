import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
    getAllCategories,
    createCategory,
} from "../services/categoryService";
import { setCategories } from "../store/slices/categorySlice";
import DataTable from "../components/DataTable";
import DetailPanel from "../components/DetailPanel";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import ActionButtons from "../components/ActionButtons";
import CategoryForm from "../components/forms/CategoryForm";
import { searchKeys, columns, fields } from "../config/categoryConfig";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

export default function Categories() {
    const token = useSelector((state) => state.auth.token);
    const categories = useSelector((state) => state.category.categories);

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [mode, setMode] = useState("detail");

    const dispatch = useDispatch();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getAllCategories();
                dispatch(setCategories(response));
            } catch (error) {
                console.error(error);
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
        setMode("add");
    };

    const handleEdit = () => {
        setMode("edit");
    };

    const handleCancel = () => {
        setMode("detail");
    };

    const handleRowClick = (category) => {
        setSelectedCategory(category);
        setMode("detail");
    };

    const handleDelete = () => {
        console.log("Supprimer :", selectedCategory);
    };

    const handleCreate = async (category) => {
        try {
            await createCategory(category, token);

            const data = await getAllCategories();
            dispatch(setCategories(data));

            setMode("detail");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            <h1>Catégories</h1>

            <SearchBar
                search={search}
                onSearchChange={handleSearchChange}
            />

            <ActionButtons
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={handleDelete}
                disabled={!selectedCategory}
            />

            <DataTable
                columns={columns}
                rows={paginatedCategories}
                onRowClick={handleRowClick}
            />

            {mode === "detail" && (
                <DetailPanel
                    title="Détails de la catégorie"
                    item={selectedCategory}
                    fields={fields}
                />
            )}

            {mode === "add" && (
                <CategoryForm
                    onSubmit={handleCreate}
                    onCancel={handleCancel}
                />
            )}

            {mode === "edit" && (
                <section>
                    <h2>Modifier une catégorie</h2>
                    <button onClick={handleCancel}>
                        Annuler
                    </button>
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