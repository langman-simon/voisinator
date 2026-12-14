export default function ActionButtons({ onAdd, onEdit, onDelete, disabled }) {
  return (
    <div>
      <button type="button" onClick={onAdd}>
        Ajouter
      </button>

      <button type="button" onClick={onEdit} disabled={disabled}>
        Modifier
      </button>

      <button type="button" onClick={onDelete} disabled={disabled}>
        Supprimer
      </button>
    </div>
  );
}
