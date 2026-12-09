// STYLES : charge l'apparence commune des formulaires administratifs.
import "../styles/AdminForm.css";
// COMPOSANT GÉNÉRIQUE : centralise la structure des formulaires
// de création et de modification du backoffice.
export default function AdminForm({
  title,
  children,
  onSubmit,
  onClose,
  submitLabel = "Enregistrer",
  isSubmitting = false,
}) {
  // SOUMISSION : empêche le rechargement de la page
  // et délègue le traitement à la page parente.
  function handleSubmit(event) {
    event.preventDefault();

    if (!isSubmitting) {
      onSubmit(event);
    }
  }
  return (
    <div className="admin-form-overlay">
      <section
        className="admin-form-container"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* EN-TÊTE : affiche le titre et le bouton de fermeture. */}
        <header className="admin-form-header">
          <h2>{title}</h2>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Fermer le formulaire"
          >
            ×
          </button>
        </header>

        {/* FORMULAIRE : reçoit les champs spécifiques à la rubrique. */}
        <form onSubmit={handleSubmit}>
          <div className="admin-form-fields">{children}</div>

          {/* ACTIONS : permet d'annuler ou de valider le formulaire. */}
          <footer className="admin-form-actions">
            <button type="button" onClick={onClose} disabled={isSubmitting}>
              Annuler
            </button>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enregistrement..." : submitLabel}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
