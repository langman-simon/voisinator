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
import { searchKeys, columns } from "../config/publicationConfig";
import getErrorMessage from "../utils/getErrorMessage";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";

// "18 déc." à partir de la date brute du serveur
const formatShortDate = (isoString) =>
  new Date(isoString).toLocaleDateString("fr-BE", {
    day: "numeric",
    month: "short",
  });

// "18 décembre 2026 à 15:00"
const formatLongDate = (isoString) =>
  new Date(isoString).toLocaleString("fr-BE", {
    dateStyle: "long",
    timeStyle: "short",
  });

export default function Publications() {
  const token = useSelector((state) => state.auth.token);
  const publications = useSelector((state) => state.publication.publications);

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(null);
  const [selectedPublication, setSelectedPublication] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [mode, setMode] = useState(null); // null | "view" | "add"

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

  const handleDelete = async (publication) => {
    if (!window.confirm(`Supprimer "${publication.title}" ?`)) return;

    setErrorMessage("");

    try {
      await deletePublication(publication.id, token);

      const updatedPublications = await getAllPublications(token);
      dispatch(setPublications(updatedPublications));

      setSelectedPublication(null);
      setCurrentPage(1);
      setMode(null);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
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
        onView={handleView}
        onDelete={handleDelete}
        selectedId={selectedPublication?.id}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {mode === "view" && selectedPublication && (
        <div className="detail-panel">
          <h2>Détail publication</h2>
          <h3>{selectedPublication.title}</h3>
          <p className="detail-subtitle">
            {selectedPublication.category_label} •{" "}
            {selectedPublication.author_pseudo}
          </p>
          <p>
            {formatLongDate(selectedPublication.event_start_at)} •{" "}
            {selectedPublication.event_address}
          </p>
          <p>
            {selectedPublication.nb_participations} /{" "}
            {selectedPublication.max_participants} participants
          </p>
          {selectedPublication.description && (
            <p>{selectedPublication.description}</p>
          )}

          <div className="detail-actions">
            <button
              type="button"
              className="btn-danger"
              onClick={() => handleDelete(selectedPublication)}
            >
              Supprimer
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={handleCancel}
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {mode === "add" && (
        <PublicationForm
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
}
