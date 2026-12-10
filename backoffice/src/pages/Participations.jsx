import React from "react";
import ResourcePage from "../components/ResourcePage.jsx";
import { createParticipation } from "../services/participationService.js";
import { participationResource } from "../store/slices/participationSlice.js";

const columns = [
  { key: "id", label: "ID" },
  { key: "pseudo", label: "Utilisateur" },
  { key: "publication_title", label: "Publication" },
  { key: "joined_at", label: "Date d'inscription", render: (row) => row.joined_at ? new Date(row.joined_at).toLocaleString("fr-BE") : "—" },
];

const details = [
  ...columns,
  { key: "user_id", label: "Identifiant utilisateur" },
  { key: "publication_id", label: "Identifiant publication" },
];

export default function Participations() {
  return (
    <ResourcePage
      resource={participationResource}
      title="Participations"
      description="Consulter les inscriptions aux publications."
      columns={columns}
      details={details}
      searchKeys={["pseudo", "publication_title", "id"]}
      operations={{
        add: { label: "Participer (mon compte)", title: "Inscrire mon compte à une publication", fields: [{ name: "publicationId", label: "ID de la publication", type: "number", min: 1, step: 1, required: true }], execute: (token, _, data) => createParticipation(token, data.publicationId), success: "Participation enregistrée." },
        addOther: { label: "Inscrire un autre utilisateur", disabled: true, reason: "La route POST utilise l’identité du compte connecté." },
        delete: { label: "Annuler la participation", disabled: true, reason: "Aucune route DELETE /participation/:id." },
      }}
      notice="La création inscrit uniquement votre compte administrateur. L’inscription d’un autre utilisateur et l’annulation administrative ne sont pas prises en charge."
    />
  );
}
