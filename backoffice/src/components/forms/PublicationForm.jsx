import { useState } from "react";

export default function PublicationForm({ categories, onCancel, onSubmit }) {
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [startAt, setStartAt] = useState("");
  const [endAt, setEndAt] = useState("");
  const [address, setAddress] = useState("");
  const [maxParticipants, setMaxParticipants] = useState(10);

  const handleSubmit = (event) => {
    event.preventDefault();

    const publicationData = {
      categoryId: Number(categoryId),
      title,
      eventStartAt: new Date(startAt).toISOString(),
      eventEndAt: new Date(endAt).toISOString(),
      eventAddress: address,
      maxParticipants: Number(maxParticipants),
    };

    if (description.trim() !== "") {
      publicationData.description = description;
    }

    onSubmit(publicationData);
  };

  return (
    <form className="resource-form" onSubmit={handleSubmit}>
      <h2>Créer une publication</h2>

      <div className="form-field">
        <label htmlFor="publication-title">Titre</label>
        <input
          id="publication-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="publication-category">Catégorie</label>
        <select
          id="publication-category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        >
          <option value="">Choisir...</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="publication-start">Début</label>
        <input
          id="publication-start"
          type="datetime-local"
          value={startAt}
          onChange={(e) => setStartAt(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="publication-end">Fin</label>
        <input
          id="publication-end"
          type="datetime-local"
          value={endAt}
          min={startAt}
          onChange={(e) => setEndAt(e.target.value)}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="publication-address">Adresse</label>
        <input
          id="publication-address"
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          maxLength={255}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="publication-max">Participants maximum</label>
        <input
          id="publication-max"
          type="number"
          value={maxParticipants}
          onChange={(e) => setMaxParticipants(e.target.value)}
          min={1}
          step={1}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="publication-description">
          Description (facultatif)
        </label>
        <textarea
          id="publication-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Enregistrer
        </button>

        <button type="button" className="btn-secondary" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  );
}
