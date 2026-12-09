// DÉPENDANCES : importe les composants génériques du backoffice.
import { useState } from "react";
import AdminResourcePage from "../components/AdminResourcePage.jsx";
import DataTable from "../components/DataTable.jsx";
import Pagination from "../components/Pagination.jsx";

// DONNÉES TEMPORAIRES : simule les catégories enregistrées en base.
const categories = [
  { id: 1, label: "Sport", color: "#FF0000", publications_count: 42 },
  { id: 2, label: "Music", color: "#00FF00", publications_count: 18 },
  { id: 3, label: "Food", color: "#0000FF", publications_count: 9 },
  { id: 4, label: "Art", color: "#FFFF00", publications_count: 5 },
  { id: 5, label: "Technology", color: "#FF00FF", publications_count: 12 },
  { id: 6, label: "Travel", color: "#00FFFF", publications_count: 3 },
];

// COLONNES : définit les informations affichées pour chaque catégorie.
const columns = [
  { key: "id", label: "ID" },
  { key: "label", label: "Nom" },
  {
    key: "color",
    label: "Couleur",

    // RENDU PERSONNALISÉ : affiche un aperçu de la couleur
    // accompagné de sa valeur hexadécimale.
    render: (row) => (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            display: "inline-block",
            backgroundColor: row.color,
            width: 20,
            height: 20,
            borderRadius: 4,
          }}
        />

        {row.color}
      </span>
    ),
  },
  { key: "publications_count", label: "Utilisations" },
];

// PAGE CATÉGORIES : centralise la gestion des catégories.
export default function Categories() {
  // ÉTAT : conserve la recherche et la page actuelle.
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  // FILTRAGE : sélectionne les catégories correspondant au nom recherché.
  const filteredCategories = categories.filter((category) =>
    category.label.toLowerCase().includes(search.toLowerCase()),
  );

  // PAGINATION : extrait les catégories de la page actuelle.
  const displayedCategories = filteredCategories.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // RECHERCHE : actualise la recherche et réinitialise la pagination.
  function handleSearch(event) {
    setSearch(event.target.value);
    setPage(1);
  }

  // INTERFACE : assemble les composants propres à la gestion des catégories.
  return (
    <AdminResourcePage
      title="Catégories"
      description="Gérer les catégories utilisées dans l'application."
      filters={
        <input
          type="search"
          placeholder="Rechercher une catégorie..."
          aria-label="Rechercher une catégorie"
          value={search}
          onChange={handleSearch}
        />
      }
      table={<DataTable columns={columns} rows={displayedCategories} />}
      pagination={
        <Pagination
          currentPage={page}
          pageSize={pageSize}
          totalItems={filteredCategories.length}
          onPageChange={setPage}
        />
      }
    />
  );
}
