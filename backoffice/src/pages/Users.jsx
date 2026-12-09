import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ResourcePage from "../components/ResourcePage.jsx";
import { userResource } from "../store/slices/userSlice.js";
import { roleResource } from "../store/slices/roleSlice.js";
import { clearCredentials } from "../store/slices/authSlice.js";
import * as userService from "../services/userService.js";

const columns = [
  {
    key: "name",
    label: "Utilisateur",
    render: (row) => `${row.first_name} ${row.name}`,
  },
  { key: "pseudo", label: "Pseudo" },
  { key: "email", label: "Adresse e-mail" },
  { key: "user_address", label: "Adresse" },
  { key: "role_label", label: "Rôle" },
];

const details = [
  { key: "id", label: "Identifiant" },
  { key: "pseudo", label: "Pseudo" },
  { key: "first_name", label: "Prénom" },
  { key: "name", label: "Nom" },
  { key: "email", label: "Adresse e-mail" },
  { key: "user_address", label: "Adresse" },
  { key: "latitude", label: "Latitude" },
  { key: "longitude", label: "Longitude" },
  { key: "search_radius_km", label: "Rayon de recherche (km)" },
  { key: "role_label", label: "Rôle" },
];

const editFields = [
  { name: "pseudo", label: "Pseudo", required: true, maxLength: 50 },
  { name: "first_name", label: "Prénom", required: true, maxLength: 50 },
  { name: "name", label: "Nom", required: true, maxLength: 50 },
  { name: "user_address", label: "Adresse", required: true, maxLength: 255 },
  {
    name: "latitude",
    label: "Latitude",
    type: "number",
    min: -90,
    max: 90,
    step: "any",
    required: true,
  },
  {
    name: "longitude",
    label: "Longitude",
    type: "number",
    min: -180,
    max: 180,
    step: "any",
    required: true,
  },
  {
    name: "search_radius_km",
    label: "Rayon de recherche (km)",
    type: "number",
    min: 1,
    max: 30,
    step: 1,
    required: true,
  },
];

const createFields = [
  ...editFields,
  {
    name: "email",
    label: "Adresse e-mail",
    type: "email",
    maxLength: 100,
    required: true,
  },
  {
    name: "password",
    label: "Mot de passe",
    type: "password",
    maxLength: 18,
    required: true,
    autoComplete: "new-password",
  },
  {
    name: "password_confirmation",
    label: "Confirmer le mot de passe",
    type: "password",
    maxLength: 18,
    required: true,
    autoComplete: "new-password",
  },
];

export default function Users() {
  const dispatch = useDispatch();
  const { items: roles, error: roleError } = useSelector(
    (state) => state.roles,
  );
  const currentUserId = useSelector((state) => state.auth.user?.id);

  useEffect(() => {
    const request = dispatch(roleResource.load());
    return () => request.abort();
  }, [dispatch]);

  const operations = {
    add: {
      label: "Nouvel utilisateur",
      title: "Créer un utilisateur",
      fields: createFields,
      execute: (token, _, data) => userService.createUser(token, data),
      success: "Utilisateur créé.",
    },
    edit: {
      label: "Modifier",
      title: "Modifier un utilisateur",
      fields: editFields,
      execute: (token, user, data) =>
        userService.updateUser(token, user.id, data),
      success: "Utilisateur modifié.",
    },
    ...(roles.length > 0
      ? {
          role: {
            label: "Modifier le rôle",
            title: "Modifier le rôle",
            fields: [
              {
                name: "role_id",
                label: "Rôle",
                type: "select",
                required: true,
                options: roles.map((role) => ({
                  value: role.id,
                  label: role.label,
                })),
              },
            ],
            execute: async (token, user, data) => {
              const roleId = Number(data.role_id);
              await userService.updateUserRole(token, user.id, {
                role_id: roleId,
              });

              if (
                user.id === currentUserId &&
                roles.find((role) => Number(role.id) === roleId)?.label !==
                  "admin"
              ) {
                dispatch(clearCredentials());
              }
            },
            success: "Rôle modifié.",
          },
        }
      : {}),
    delete: {
      label: "Supprimer",
      title: "Supprimer un utilisateur",
      warning:
        "Le compte, ses publications et les participations associées seront définitivement supprimés.",
      execute: async (token, user) => {
        await userService.deleteUser(token, user.id);
        if (user.id === currentUserId) dispatch(clearCredentials());
      },
      success: "Utilisateur supprimé.",
    },
  };

  return (
    <ResourcePage
      resource={userResource}
      title="Gestion des utilisateurs"
      description="Créer, consulter, modifier et supprimer les comptes."
      columns={columns}
      details={details}
      searchKeys={["pseudo", "first_name", "name", "email"]}
      filters={[
        {
          key: "role_label",
          label: "Tous les rôles",
          options: roles.map((role) => ({
            value: role.label,
            label: role.label,
          })),
        },
      ]}
      operations={operations}
      notice={roleError ? `Chargement des rôles : ${roleError}` : undefined}
    />
  );
}
