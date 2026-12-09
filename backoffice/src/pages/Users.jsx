// DÉPENDANCES : importe les composants génériques du backoffice
// et les outils de gestion d'état de React.
import { useState } from "react";
import AdminResourcePage from "../components/AdminResourcePage.jsx";
import DataTable from "../components/DataTable.jsx";
import Pagination from "../components/Pagination.jsx";

// DONNÉES TEMPORAIRES : simule les utilisateurs provenant du backend
// afin de vérifier le fonctionnement de l'interface.
const users = [
  {
    id: 1,
    pseudo: "Alice",
    email: "alice@example.com",
    role_label: "admin",
  },
  {
    id: 2,
    pseudo: "Bob",
    email: "bob@example.com",
    role_label: "user",
  },
  {
    id: 3,
    pseudo: "Charlie",
    email: "charlie@example.com",
    role_label: "moderator",
  },
];

// COLONNES : définit les informations affichées dans le tableau.
const columns = [
  { key: "id", label: "ID" },
  { key: "pseudo", label: "Pseudo" },
  { key: "email", label: "Adresse e-mail" },
  { key: "role_label", label: "Rôle" },
];

// PAGE UTILISATEURS : centralise la gestion des comptes utilisateurs.
export default function Users() {
  // ÉTAT : conserve la recherche et la page actuellement sélectionnée.
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // CONFIGURATION : définit le nombre de résultats par page.
  const pageSize = 10;

  // FILTRAGE : sélectionne les utilisateurs correspondant
  // au pseudo ou à l'adresse e-mail recherchés.
  const filteredUsers = users.filter(
    (user) =>
      user.pseudo.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  // PAGINATION : extrait les utilisateurs correspondant
  // à la page actuellement sélectionnée.
  const displayedUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  // RECHERCHE : actualise le texte recherché et réinitialise
  // la pagination lorsque les critères changent.
  function handleSearch(event) {
    setSearch(event.target.value);
    setPage(1);
  }

  // INTERFACE : assemble les composants génériques avec
  // les données et les fonctionnalités propres aux utilisateurs.
  return (
    <AdminResourcePage
      title="Utilisateurs"
      description="Gérer les comptes des utilisateurs."
      filters={
        <input
          type="search"
          placeholder="Rechercher un utilisateur..."
          aria-label="Rechercher un utilisateur"
          value={search}
          onChange={handleSearch}
        />
      }
      table={<DataTable columns={columns} rows={displayedUsers} />}
      pagination={
        <Pagination
          currentPage={page}
          pageSize={pageSize}
          totalItems={filteredUsers.length}
          onPageChange={setPage}
        />
      }
    />
  );
}
