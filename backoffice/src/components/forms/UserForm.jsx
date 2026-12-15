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

      <label>Pseudo</label>
      <input
        type="text"
        value={pseudo}
        onChange={(e) => setPseudo(e.target.value)}
        maxLength={50}
        required
      />

      <label>Prénom</label>
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        maxLength={50}
        required
      />

      <label>Nom</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={50}
        required
      />

      <label>Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        maxLength={100}
        readOnly={isEditing}
        required
      />

      {!isEditing && (
        <>
          <label>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            maxLength={18}
            required
          />

          <label>Confirmation du mot de passe</label>
          <input
            type="password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            maxLength={18}
            required
          />
        </>
      )}

      <label>Adresse</label>
      <input
        type="text"
        value={userAddress}
        onChange={(e) => setUserAddress(e.target.value)}
        maxLength={255}
        required
      />

      <label>Rayon de recherche (km)</label>
      <input
        type="number"
        value={searchRadiusKm}
        onChange={(e) => setSearchRadiusKm(e.target.value)}
        min={1}
        max={30}
        step={1}
        required
      />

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
