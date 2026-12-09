// STYLES : charge l'apparence commune des pages de gestion.
import "../styles/AdminResourcePage.css";
// COMPOSANT GÉNÉRIQUE : centralise la structure commune
// des différentes pages de gestion administrative.
// généré par IA
// validation humaine TODO
export default function AdminResourcePage({
  title,
  description,
  filters,
  actions,
  table,
  pagination,
  form,
}) {
  return (
    <section className="admin-resource-page">
      {/* EN-TÊTE : présente le titre et la description de la rubrique. */}
      <header className="admin-resource-header">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </header>

      {/* BARRE D'OUTILS : regroupe les filtres et les actions disponibles. */}
      <div className="admin-resource-toolbar">
        <div className="admin-resource-filters">{filters}</div>

        <div className="admin-resource-actions">{actions}</div>
      </div>

      {/* TABLEAU : affiche les données propres à la rubrique. */}
      <div className="admin-resource-table">{table}</div>

      {/* PAGINATION : permet de naviguer entre les pages de résultats. */}
      {pagination && (
        <div className="admin-resource-pagination">{pagination}</div>
      )}

      {/* FORMULAIRE : affiche le formulaire lorsque celui-ci est fourni. */}
      {form}
    </section>
  );
}
