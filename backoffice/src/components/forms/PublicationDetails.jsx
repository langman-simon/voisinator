export default function PublicationDetails({ publication, onClose, onDelete }) {
  const formatDate = (value) =>
    new Date(value).toLocaleString("fr-BE", {
      dateStyle: "short",
      timeStyle: "short",
    });

  return (
    <form className="resource-form" onSubmit={(e) => e.preventDefault()}>
      <h2>Détail de la publication</h2>

      <div className="form-field">
        <label htmlFor="pub-id">Identifiant</label>
        <input id="pub-id" type="text" value={publication.id} readOnly />
      </div>

      <div className="form-field">
        <label htmlFor="pub-title">Titre</label>
        <input id="pub-title" type="text" value={publication.title} readOnly />
      </div>

      <div className="form-field">
        <label htmlFor="pub-category">Catégorie</label>
        <input
          id="pub-category"
          type="text"
          value={publication.category_label ?? ""}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-author">Auteur</label>
        <input
          id="pub-author"
          type="text"
          value={publication.author_pseudo ?? ""}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-start">Début</label>
        <input
          id="pub-start"
          type="text"
          value={formatDate(publication.event_start_at)}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-end">Fin</label>
        <input
          id="pub-end"
          type="text"
          value={formatDate(publication.event_end_at)}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-address">Adresse</label>
        <input
          id="pub-address"
          type="text"
          value={publication.event_address ?? ""}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-participants">Participants</label>
        <input
          id="pub-participants"
          type="text"
          value={`${publication.nb_participations} / ${publication.max_participants}`}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-description">Description</label>
        <textarea
          id="pub-description"
          value={publication.description ?? ""}
          rows={4}
          readOnly
        />
      </div>

      <div className="form-field">
        <label htmlFor="pub-created-at">Date de création</label>
        <input
          id="pub-created-at"
          type="text"
          value={new Date(publication.created_at).toLocaleDateString("fr-BE")}
          readOnly
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn-danger"
          onClick={() => onDelete(publication)}
        >
          Supprimer
        </button>

        <button type="button" className="btn-secondary" onClick={onClose}>
          Fermer
        </button>
      </div>
    </form>
  );
}
