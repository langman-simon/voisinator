export default function PopupDelete({
  title,
  message,
  onConfirm,
  onCancel,
  isLoading = false,
}) {
  return (
    <div
      className="popup-delete-backdrop"
      role="presentation"
      onClick={onCancel}
    >
      <section
        className="popup-delete"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="popup-delete-title"
        aria-describedby="popup-delete-message"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="popup-delete-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="34"
            height="34"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6" />
          </svg>
        </div>

        <h2 id="popup-delete-title">{title}</h2>
        <p id="popup-delete-message">{message}</p>

        <div className="popup-delete-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            Annuler
          </button>

          <button
            type="button"
            className="popup-delete-confirm"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Suppression…" : "Supprimer"}
          </button>
        </div>
      </section>
    </div>
  );
}
