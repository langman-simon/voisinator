import { useState } from "react";

export default function UserForm({ user = null, onCancel }) {
  const [pseudo, setPseudo] = useState(user?.pseudo ?? "");
  const [firstName, setFirstName] = useState(user?.first_name ?? "");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");

  return (
    <form>
      <h2>{user ? "Modifier un utilisateur" : "Ajouter un utilisateur"}</h2>

      <label>Pseudo</label>
      <input
        type="text"
        value={pseudo}
        onChange={(e) => setPseudo(e.target.value)}
      />
      <label>Prénom</label>
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <label>Nom</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label>Email</label>
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {!user && (
        <>
          <label>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </>
      )}
      <button type="button" onClick={onCancel}>
        Annuler
      </button>
    </form>
  );
}
