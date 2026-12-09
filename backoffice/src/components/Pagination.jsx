// STYLES : charge l'apparence commune de la pagination.
import "../styles/Pagination.css";
// COMPOSANT GÉNÉRIQUE : gère la navigation entre les pages
// à partir du nombre total de résultats et de la taille d'une page.
export default function Pagination({
  currentPage,
  pageSize,
  totalItems,
  onPageChange,
}) {
  const totalPages = Math.ceil(totalItems / pageSize);

  // VISIBILITÉ : masque la pagination lorsqu'elle n'est pas nécessaire.
  if (totalPages <= 1) {
    return null;
  }
  return (
    <nav className="admin-pagination" aria-label="Pagination">
      {/* NAVIGATION PRÉCÉDENTE : permet de revenir à la page précédente. */}
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Précédent
      </button>

      {/* INDICATEUR : affiche la position actuelle dans les résultats. */}
      <span>
        Page {currentPage} sur {totalPages}
      </span>

      {/* NAVIGATION SUIVANTE : permet d'accéder à la page suivante. */}
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Suivant
      </button>
    </nav>
  );
}
