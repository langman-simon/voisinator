import React from "react";
import ResourcePage from "../components/ResourcePage.jsx";
import { roleResource } from "../store/slices/roleSlice.js";

const columns = [
  { key: "id", label: "ID" },
  { key: "label", label: "Rôle" },
  { key: "users_count", label: "Utilisateurs associés" },
];
const reason = "Le routeur des rôles n’est pas enregistré dans le backend.";
const operations = {
  add: { label: "Nouveau rôle", disabled: true, reason },
  edit: { label: "Modifier", disabled: true, reason },
  delete: { label: "Supprimer", disabled: true, reason },
};

export default function Roles() {
  return <ResourcePage resource={roleResource} title="Gestion des rôles" description="Consulter les rôles attribués aux utilisateurs." columns={columns} details={columns} searchKeys={["label"]} operations={operations} notice="Liste déduite des comptes existants : les rôles sans utilisateur ne sont pas visibles tant que GET /role n’est pas accessible. Leur attribution est possible depuis Utilisateurs." />;
}
