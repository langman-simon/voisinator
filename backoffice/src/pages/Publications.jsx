import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  getAllPublications,
  createPublication,
  deletePublication,
} from "../services/publicationService";
import { getAllCategories } from "../services/categoryService";
import { setPublications } from "../store/slices/publicationSlice";
import DataTable from "../components/DataTable";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import PublicationForm from "../components/forms/PublicationForm";
import PublicationDetails from "../components/forms/PublicationDetails";
import { searchKeys, columns } from "../config/publicationConfig";
import getErrorMessage from "../utils/getErrorMessage";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";
import PopupDelete from "../components/PopupDelete";

const formatShortDate = (isoString) =>
  new Date(isoString).toLocaleDateString("fr-BE", {
    day: "numeric",
    month: "short",
  });


export default function Publications() {
  const token = useSelector((state) => state.auth.token);
  const publications = useSelector((state) => state.publication.publications);

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [selectedPublication, setSelectedPublication] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [mode, setMode] = useState(null); // null | "view" | "add"

  const [publicationToDelete, setPublicationToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [publicationsData, categoriesData] = await Promise.all([
          getAllPublications(token),
          getAllCategories(token),
        ]);
        dispatch(setPublications(publicationsData));
        setCategories(categoriesData);
      } catch (error) {
        setErrorMessage(getErrorMessage(error));
      }
    };

    fetchData();
  }, [token, dispatch]);

  const rows = publications
    .filter(
      (publication) =>
        categoryId === null || publication.category_id === categoryId,
    )
    .map((publication) => ({
      ...publication,
      date_label: formatShortDate(publication.event_start_at),
    }));

  const {
    search,
    setSearch,
    filteredRows: filteredPublications,
  } = useSearch(rows, searchKeys);

  const {
    currentPage,
    setCurrentPage,
    totalPages,
    paginatedRows: paginatedPublications,
  } = usePagination(filteredPublications, 5);

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (id) => {
    setCategoryId(id);
    setCurrentPage(1);
  };

  const handleAdd = () => {
    setSelectedPublication(null);
    setErrorMessage("");
    setMode("add");
  };

  const handleView = (publication) => {
    setSelectedPublication(publication);
    setErrorMessage("");
    setMode("view");
  };

  const handleCancel = () => {
    setSelectedPublication(null);
    setErrorMessage("");
    setMode(null);
  };

    const handleDelete = async () => {
    if (!publicationToDelete) return;

    setErrorMessage("");
    setIsDeleting(true);

    try {
      await deletePublication(publicationToDelete.id, token);

      const updatedPublications = await getAllPublications(token);
      dispatch(setPublications(updatedPublications));

      if (selectedPublication?.id === publicationToDelete.id) {
        setSelectedPublication(null);
        setMode(null);
      }

      setCurrentPage(1);
      setPublicationToDelete(null);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
      setPublicationToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSubmit = async (publicationData) => {
    setErrorMessage("");

    try {
      await createPublication(publicationData, token);

      const updatedPublications = await getAllPublications(token);
      dispatch(setPublications(updatedPublications));

      setSelectedPublication(null);
      setCurrentPage(1);
      setMode(null);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  return (
    <div>
      <h1>Publications</h1>
      <p>
        Consulter, rechercher ou supprimer les publications. Le contenu ne peut
        pas être modifié par l'admin.
      </p>

      <div className="table-toolbar">
        <SearchBar search={search} onSearchChange={handleSearchChange} />

        <div className="filter-chips">
          <button
            type="button"
            className={`chip ${categoryId === null ? "active" : ""}`}
            onClick={() => handleCategoryChange(null)}
          >
            Toutes
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`chip ${categoryId === category.id ? "active" : ""}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <button type="button" className="btn-primary" onClick={handleAdd}>
          Nouvelle publication
        </button>
      </div>

      <DataTable
        columns={columns}
        rows={paginatedPublications}
        onRowClick={handleView}
        onDelete={setPublicationToDelete}
        selectedId={selectedPublication?.id}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {mode === "view" && selectedPublication && (
        <PublicationDetails
          publication={selectedPublication}
          onClose={handleCancel}
          onDelete={setPublicationToDelete}
        />
      )}

      {mode === "add" && (
        <PublicationForm
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {errorMessage && <p className="error-message">{errorMessage}</p>}
      {publicationToDelete && (
        <PopupDelete
          title="Supprimer cette publication ?"
          message={`Cette action est irréversible. Voulez-vous vraiment supprimer « ${publicationToDelete.title} » ?`}
          onCancel={() => setPublicationToDelete(null)}
          onConfirm={handleDelete}
          isLoading={isDeleting}
        />
      )}
    </div>
  );
}
