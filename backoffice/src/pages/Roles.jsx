// DÉPENDANCES : importe les composants génériques du backoffice.
import { useState } from "react";
import AdminResourcePage from "../components/AdminResourcePage.jsx";
import DataTable from "../components/DataTable.jsx";
import Pagination from "../components/Pagination.jsx";

// DONNÉES TEMPORAIRES : simule les rôles et leurs utilisateurs associés.
const roles = [
  { id: 1, label: "admin", users_count: 2 },
  { id: 2, label: "user", users_count: 48 },
];

// COLONNES : définit les informations affichées pour chaque rôle.
const columns = [
  { key: "id", label: "ID" },
  { key: "label", label: "Libellé" },
  { key: "users_count", label: "Utilisateurs associés" },
];

// PAGE RÔLES : centralise la gestion des rôles utilisateurs.
export default function Roles() {
  // ÉTAT : conserve la recherche et la page actuelle.
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 10;

  // FILTRAGE : sélectionne les rôles correspondant au libellé recherché.
  const filteredRoles = roles.filter((role) =>
    role.label.toLowerCase().includes(search.toLowerCase()),
  );

  // PAGINATION : extrait les rôles de la page actuelle.
  const displayedRoles = filteredRoles.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // RECHERCHE : actualise la recherche et réinitialise la pagination.
  function handleSearch(event) {
    setSearch(event.target.value);
    setPage(1);
  }

  // INTERFACE : assemble les composants propres à la gestion des rôles.
  return (
    <AdminResourcePage
      title="Gestion des rôles"
      description="Consulter et gérer les rôles des utilisateurs."
      filters={
        <input
          type="search"
          placeholder="Rechercher un rôle..."
          aria-label="Rechercher un rôle"
          value={search}
          onChange={handleSearch}
        />
      }
      table={<DataTable columns={columns} rows={displayedRoles} />}
      pagination={
        <Pagination
          currentPage={page}
          pageSize={pageSize}
          totalItems={filteredRoles.length}
          onPageChange={setPage}
        />
      }
    />
  );
}
