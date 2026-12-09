// DÉPENDANCES : importe les composants génériques du backoffice.
import { useState } from "react";
import AdminResourcePage from "../components/AdminResourcePage.jsx";
import DataTable from "../components/DataTable.jsx";
import Pagination from "../components/Pagination.jsx";

// DONNÉES TEMPORAIRES : simule les publications provenant du backend.
const publications = [
  {
    id: 1,
    title: "Soccer Match",
    author: "Alice",
    category_label: "Sport",
    event_start_at: "2026-12-10",
  },
  {
    id: 2,
    title: "Live Concert",
    author: "Bob",
    category_label: "Music",
    event_start_at: "2026-12-15",
  },
  {
    id: 3,
    title: "Food Festival",
    author: "Charlie",
    category_label: "Food",
    event_start_at: "2026-12-20",
  },
];

// COLONNES : définit les informations affichées pour chaque publication.
const columns = [
  { key: "id", label: "ID" },
  { key: "title", label: "Publication" },
  { key: "author", label: "Auteur" },
  { key: "category_label", label: "Catégorie" },
  { key: "event_start_at", label: "Date" },
];

// PAGE PUBLICATIONS : centralise la gestion des publications.
export default function Publications() {
  // ÉTAT : conserve les critères de recherche et de pagination.
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  // FILTRAGE : sélectionne les publications correspondant
  // au titre recherché et à la catégorie sélectionnée.
  const filteredPublications = publications.filter(
    (publication) =>
      publication.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "" || publication.category_label === category),
  );

  // PAGINATION : extrait les publications de la page actuelle.
  const displayedPublications = filteredPublications.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // RECHERCHE : actualise le titre recherché.
  function handleSearch(event) {
    setSearch(event.target.value);
    setPage(1);
  }

  // CATÉGORIE : actualise le filtre de catégorie.
  function handleCategoryChange(event) {
    setCategory(event.target.value);
    setPage(1);
  }

  // INTERFACE : assemble les composants génériques avec
  // les fonctionnalités propres aux publications.
  return (
    <AdminResourcePage
      title="Publications"
      description="Consulter et gérer les publications des utilisateurs."
      filters={
        <>
          <input
            type="search"
            placeholder="Rechercher une publication..."
            aria-label="Rechercher une publication"
            value={search}
            onChange={handleSearch}
          />

          <select
            value={category}
            onChange={handleCategoryChange}
            aria-label="Filtrer par catégorie"
          >
            <option value="">Toutes les catégories</option>
            <option value="Sport">Sport</option>
            <option value="Music">Music</option>
            <option value="Food">Food</option>
          </select>
        </>
      }
      table={<DataTable columns={columns} rows={displayedPublications} />}
      pagination={
        <Pagination
          currentPage={page}
          pageSize={pageSize}
          totalItems={filteredPublications.length}
          onPageChange={setPage}
        />
      }
    />
  );
}
