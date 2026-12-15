import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getAllCategories } from "../services/categoryService";
import { setCategories } from "../store/slices/categorySlice";
import DataTable from "../components/DataTable";
import DetailPanel from "../components/DetailPanel";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import { searchKeys, columns, fields } from "../config/categoryConfig";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

export default function Categories() {
    const categories = useSelector(
        (state) => state.category.categories
    );

    const [selectedCategory, setSelectedCategory] = useState(null);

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

    const handleRowClick = (category) => {
        setSelectedCategory(category);
    };

    return (
        <div>
            <h1>Catégories</h1>

            <SearchBar
                search={search}
                onSearchChange={handleSearchChange}
            />

            <DataTable
                columns={columns}
                rows={paginatedCategories}
                onRowClick={handleRowClick}
            />

            <DetailPanel
                title="Détails de la catégorie"
                item={selectedCategory}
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

