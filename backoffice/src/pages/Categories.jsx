import React from "react";
import ResourcePage from "../components/ResourcePage.jsx";
import { categoryResource } from "../store/slices/categorySlice.js";
import * as categoryService from "../services/categoryService.js";
import CategoryIcon from "../components/CategoryIcon.jsx";


const colorColumn = (key, label) => ({
  key, label,
  render: (row) => <span className="admin-color"><span aria-hidden="true" style={{ backgroundColor: row[key] }} />{row[key] || "—"}</span>,
});

const columns = [
  { key: "label", label: "Nom" },
  { key: "description", label: "Description" },
  { // Made by AI
    key: "icon",
    label: "Icône",
    render: (row) => (
      <CategoryIcon
        icon={row.icon}
        color={row.icon_color}
        background={row.icon_background}
      />
    ),
  },
  colorColumn("icon_color", "Couleur de l’icône"),
  colorColumn("icon_background", "Arrière-plan"),
];

const details = [{ key: "id", label: "Identifiant" }, ...columns];
const fields = [
  { name: "label", label: "Nom", required: true, maxLength: 50 },
  { name: "description", label: "Description", type: "textarea", required: true, maxLength: 255 },
  {name: "icon", label: "Icône", type: "icon", required: true },
  { name: "icon_color", label: "Couleur de l’icône", type: "color", required: true, defaultValue: "#d16255" },
  { name: "icon_background", label: "Couleur de fond", type: "color", required: true, defaultValue: "#fbece9" },
];
const operations = {
  add: { label: "Nouvelle catégorie", title: "Créer une catégorie", fields,
    execute: (token, _, data) => categoryService.createCategory(token, data), success: "Catégorie créée." },
  edit: { label: "Modifier", title: "Modifier une catégorie", fields,
    execute: (token, row, data) => categoryService.updateCategory(token, row.id, data), success: "Catégorie modifiée." },
  delete: { label: "Supprimer", title: "Supprimer une catégorie", warning: "La catégorie ne peut être supprimée si une publication l’utilise.",
    execute: (token, row) => categoryService.deleteCategory(token, row.id), success: "Catégorie supprimée." },
};

export default function Categories() {
  return <ResourcePage resource={categoryResource} title="Catégories" description="Créer et gérer les catégories." columns={columns} details={details} searchKeys={["label", "description", "icon"]} operations={operations} notice="Les couleurs et le nom de l’icône sont enregistrés directement. Les permissions d’écriture restent à sécuriser dans le backend." />;
}
