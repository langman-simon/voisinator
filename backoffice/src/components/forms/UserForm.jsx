import { useState } from "react";

export default function UserForm({ user = null, onCancel, onSubmit }) {
  const [pseudo, setPseudo] = useState(user?.pseudo ?? "");
  const [firstName, setFirstName] = useState(user?.first_name ?? "");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [userAddress, setUserAddress] = useState(user?.user_address ?? "");
  const [searchRadiusKm, setSearchRadiusKm] = useState(
    user?.search_radius_km ?? 10,
  );

  const isEditing = user !== null;

  const handleSubmit = (event) => {
    event.preventDefault();

    const userData = {
      pseudo,
      first_name: firstName,
      name,
      user_address: userAddress,
      search_radius_km: Number(searchRadiusKm),
    };

    if (!isEditing) {
      userData.email = email;
      userData.password = password;
      userData.password_confirmation = passwordConfirmation;
    }

    onSubmit(userData);
  };

  return (
    <form className="resource-form" onSubmit={handleSubmit}>
      <h2>
        {isEditing ? "Modifier un utilisateur" : "Ajouter un utilisateur"}
      </h2>

      {isEditing && (
        <>
          <div className="form-field">
            <label htmlFor="user-id">Identifiant</label>
            <input id="user-id" type="text" value={user.id} readOnly />
          </div>

          <div className="form-field">
            <label htmlFor="user-role">Rôle</label>
            <input
              id="user-role"
              type="text"
              value={user.role_label}
              readOnly
            />
          </div>
        </>
      )}

      <div className="form-field">
        <label htmlFor="user-pseudo">Pseudo</label>
        <input
          id="user-pseudo"
          type="text"
          value={pseudo}
          onChange={(e) => setPseudo(e.target.value)}
          maxLength={50}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="user-first-name">Prénom</label>
        <input
          id="user-first-name"
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          maxLength={50}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="user-name">Nom</label>
        <input
          id="user-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={50}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="user-email">Email</label>
        <input
          id="user-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={100}
          readOnly={isEditing}
          required
        />
      </div>

      {!isEditing && (
        <>
          <div className="form-field">
            <label htmlFor="user-password">Mot de passe</label>
            <input
              id="user-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={18}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="user-password-confirmation">
              Confirmation du mot de passe
            </label>
            <input
              id="user-password-confirmation"
              type="password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              maxLength={18}
              required
            />
          </div>
        </>
      )}

      <div className="form-field">
        <label htmlFor="user-address">Adresse</label>
        <input
          id="user-address"
          type="text"
          value={userAddress}
          onChange={(e) => setUserAddress(e.target.value)}
          maxLength={255}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="user-radius">Rayon de recherche (km)</label>
        <input
          id="user-radius"
          type="number"
          value={searchRadiusKm}
          onChange={(e) => setSearchRadiusKm(e.target.value)}
          min={1}
          max={30}
          step={1}
          required
        />
      </div>

      {isEditing && (
        <>
          <div className="form-field">
            <label htmlFor="user-latitude">Latitude</label>
            <input
              id="user-latitude"
              type="text"
              value={user.latitude ?? ""}
              readOnly
            />
          </div>

          <div className="form-field">
            <label htmlFor="user-longitude">Longitude</label>
            <input
              id="user-longitude"
              type="text"
              value={user.longitude ?? ""}
              readOnly
            />
          </div>

          <div className="form-field">
            <label htmlFor="user-created-at">Date de création</label>
            <input
              id="user-created-at"
              type="text"
              value={new Date(user.created_at).toLocaleDateString("fr-BE")}
              readOnly
            />
          </div>
        </>
      )}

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
