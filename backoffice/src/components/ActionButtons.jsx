export default function ActionButtons({ onAdd, onEdit, onDelete, disabled }) {
  return (
    <div className="action-buttons">
      <button className="btn-primary" type="button" onClick={onAdd}>
        Ajouter
      </button>

      <button
        className="btn-secondary"
        type="button"
        onClick={onEdit}
        disabled={disabled}
      >
        Modifier
      </button>

      <button
        className="btn-danger"
        type="button"
        onClick={onDelete}
        disabled={disabled}
      >
        Supprimer
      </button>
    </div>
  );
}
