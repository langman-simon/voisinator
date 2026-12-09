import React from "react";
import ResourcePage from "../components/ResourcePage.jsx";
import { participationResource } from "../store/slices/participationSlice.js";

const columns = [
  { key: "id", label: "ID" },
  { key: "pseudo", label: "Utilisateur" },
  { key: "publication_title", label: "Publication" },
  { key: "joined_at", label: "Date d'inscription" },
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
      notice="Les inscriptions sont effectuées depuis l'application mobile. Cette page permet leur consultation administrative."
    />
  );
}
