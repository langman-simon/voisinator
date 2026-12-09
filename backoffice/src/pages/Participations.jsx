// DÉPENDANCES : importe les composants génériques du backoffice.
import { useState } from "react";
import AdminResourcePage from "../components/AdminResourcePage.jsx";
import DataTable from "../components/DataTable.jsx";
import Pagination from "../components/Pagination.jsx";

// DONNÉES TEMPORAIRES : simule les inscriptions des utilisateurs
// aux événements publiés dans l'application.
const participations = [
  {
    id: 1,
    user_id: 1,
    publication_id: 1,
    pseudo: "Alice",
    publication_title: "Soccer Match",
    joined_at: "2026-12-01",
  },
  {
    id: 2,
    user_id: 2,
    publication_id: 2,
    pseudo: "Bob",
    publication_title: "Live Concert",
    joined_at: "2026-12-02",
  },
  {
    id: 3,
    user_id: 3,
    publication_id: 3,
    pseudo: "Charlie",
    publication_title: "Food Festival",
    joined_at: "2026-12-03",
  },
];

// COLONNES : définit les informations affichées pour chaque participation.
const columns = [
  { key: "id", label: "ID" },
  { key: "pseudo", label: "Utilisateur" },
  { key: "publication_title", label: "Publication" },
  { key: "joined_at", label: "Date d'inscription" },
];

// PAGE PARTICIPATIONS : centralise la gestion des inscriptions.
export default function Participations() {
  // ÉTAT : conserve la recherche et la page actuelle.
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  // FILTRAGE : recherche les participations à partir du pseudo
  // de l'utilisateur ou du titre de la publication.
  const filteredParticipations = participations.filter(
    (participation) =>
      participation.pseudo.toLowerCase().includes(search.toLowerCase()) ||
      participation.publication_title
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  // PAGINATION : extrait les participations de la page actuelle.
  const displayedParticipations = filteredParticipations.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // RECHERCHE : actualise la recherche et réinitialise la pagination.
  function handleSearch(event) {
    setSearch(event.target.value);
    setPage(1);
  }

  // INTERFACE : assemble les composants propres à la gestion des participations.
  return (
    <AdminResourcePage
      title="Participations"
      description="Consulter et gérer les inscriptions aux publications."
      filters={
        <input
          type="search"
          placeholder="Rechercher une participation..."
          aria-label="Rechercher une participation"
          value={search}
          onChange={handleSearch}
        />
      }
      table={<DataTable columns={columns} rows={displayedParticipations} />}
      pagination={
        <Pagination
          currentPage={page}
          pageSize={pageSize}
          totalItems={filteredParticipations.length}
          onPageChange={setPage}
        />
      }
    />
  );
}
