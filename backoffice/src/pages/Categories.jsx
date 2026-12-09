import React from "react";
import ResourcePage from "../components/ResourcePage.jsx";
import { categoryResource } from "../store/slices/categorySlice.js";
import * as categoryService from "../services/categoryService.js";

const columns = [
  { key: "label", label: "Nom" },
  {
    key: "icon",
    label: "Icône",
    render: (row) => row.icon?.split("/").pop() || "—",
  },
  {
    key: "color",
    label: "Couleur",
    render: (row) => (
      <span className="admin-color">
        <span aria-hidden="true" style={{ backgroundColor: row.color }} />
        {row.color}
      </span>
    ),
  },
  { key: "publications_count", label: "Publications" },
];

const details = [
  { key: "id", label: "Identifiant" },
  { key: "label", label: "Nom" },
  { key: "icon", label: "Icône" },
  columns[2],
  { key: "publications_count", label: "Publications associées" },
];

const operations = {
  edit: {
    label: "Modifier",
    title: "Modifier une catégorie",
    fields: [
      { name: "label", label: "Nom", required: true, maxLength: 50 },
      { name: "color", label: "Couleur", type: "color", required: true },
    ],
    execute: (token, category, data) =>
      categoryService.updateCategory(token, category.id, data),
    success: "Catégorie modifiée.",
  },
  delete: {
    label: "Supprimer",
    title: "Supprimer une catégorie",
    warning:
      "La catégorie ne pourra être supprimée que si aucune publication ne l'utilise.",
    execute: (token, category) =>
      categoryService.deleteCategory(token, category.id),
    success: "Catégorie supprimée.",
  },
};

export default function Categories() {
  return (
    <ResourcePage
      resource={categoryResource}
      title="Catégories"
      description="Consulter, modifier et supprimer les catégories."
      columns={columns}
      details={details}
      searchKeys={["label"]}
      operations={operations}
      notice="La création et le remplacement des icônes nécessitent encore un traitement des fichiers côté backend."
    />
  );
}
