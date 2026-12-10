import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ResourcePage from "../components/ResourcePage.jsx";
import { publicationResource } from "../store/slices/publicationSlice.js";
import { categoryResource } from "../store/slices/categorySlice.js";
import { userResource } from "../store/slices/userSlice.js";
import * as publicationService from "../services/publicationService.js";

const formatDate = (value) =>
  value && !Number.isNaN(new Date(value).getTime())
    ? new Date(value).toLocaleString("fr-BE")
    : "—";

const localDate = (value) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);
};

export default function Publications() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.items);
  const users = useSelector((state) => state.users.items);
  const currentUserId = useSelector((state) => state.auth.user?.id);
  useEffect(() => {
    const requests = [
      dispatch(categoryResource.load()),
      dispatch(userResource.load()),
    ];
    return () => requests.forEach((request) => request.abort());
  }, [dispatch]);

  const columns = [
    { key: "title", label: "Publication" },
    {
      key: "user_id",
      label: "Auteur",
      render: (row) =>
        users.find((user) => Number(user.id) === Number(row.user_id))?.pseudo ??
        row.user_id,
    },
    {
      key: "category_id",
      label: "Catégorie",
      render: (row) =>
        categories.find(
          (category) => Number(category.id) === Number(row.category_id),
        )?.label ?? row.category_id,
    },
    {
      key: "event_start_at",
      label: "Début",
      render: (row) => formatDate(row.event_start_at),
    },
    { key: "max_participants", label: "Places maximum" },
  ];
  const details = [
    { key: "id", label: "Identifiant" },
    ...columns,
    { key: "description", label: "Description" },
    {
      key: "event_end_at",
      label: "Fin",
      render: (row) => formatDate(row.event_end_at),
    },
    { key: "event_address", label: "Adresse" },
    { key: "cover_image", label: "Image de couverture (chemin)" },
  ];
  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.label,
  }));
  const fields = [
    {
      name: "categoryId",
      label: "Catégorie",
      type: "select",
      numeric: true,
      required: true,
      options: categoryOptions,
    },
    {
      name: "title",
      label: "Titre",
      required: true,
      maxLength: 100,
      pattern: "[ -~]+",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
      maxLength: 255,
      omitEmpty: true,
    },
    {
      name: "eventStartAt",
      label: "Début",
      type: "datetime-local",
      required: true,
    },
    {
      name: "eventEndAt",
      label: "Fin",
      type: "datetime-local",
      required: true,
    },
    { name: "eventAddress", label: "Adresse", required: true, maxLength: 255 },
    {
      name: "maxParticipants",
      label: "Places maximum",
      type: "number",
      min: 1,
      step: 1,
      required: true,
    },
    {
      name: "coverImage",
      label: "Image (upload indisponible)",
      disabled: true,
    },
  ];
  const operations = {
    add: {
      label: "Nouvelle publication",
      title: "Créer une publication à mon nom",
      disabled: categories.length === 0,
      reason: "Aucune catégorie disponible.",
      fields,
      execute: (token, _, data) =>
        publicationService.createPublication(token, data),
      success: "Publication créée à votre nom.",
    },
    edit: {
      label: "Modifier",
      title: "Modifier votre publication",
      disabled: (row) =>
        !row ||
        Number(row.user_id) !== Number(currentUserId) ||
        categories.length === 0,
      reason:
        "La modification des publications d’autres utilisateurs nécessite une autorisation administrative côté serveur.",
      fields,
      mapValues: (row) => ({
        categoryId: row.category_id,
        title: row.title,
        description: row.description,
        eventStartAt: localDate(row.event_start_at),
        eventEndAt: localDate(row.event_end_at),
        eventAddress: row.event_address,
        maxParticipants: row.max_participants,
        coverImage: row.cover_image,
      }),
      execute: (token, row, data) =>
        publicationService.updatePublication(token, row.id, data),
      success: "Publication modifiée.",
    },
    delete: {
      label: "Supprimer",
      title: "Supprimer votre publication",
      disabled: (row) => !row || Number(row.user_id) !== Number(currentUserId),
      reason:
        "Le backend autorise uniquement l’auteur à supprimer sa publication.",
      warning:
        "La suppression échouera si des participations référencent cette publication.",
      execute: (token, row) =>
        publicationService.deletePublication(token, row.id),
      success: "Publication supprimée.",
    },
  };
  return (
    <ResourcePage
      resource={publicationResource}
      title="Publications"
      description="Consulter les publications et créer des événements."
      columns={columns}
      details={details}
      searchKeys={["title", "description", "id", "event_address"]}
      filters={[
        {
          key: "category_id",
          label: "Toutes les catégories",
          options: categoryOptions,
        },
      ]}
      operations={operations}
      notice="Liste obtenue via la recherche géographique existante, avec un rayon couvrant le globe. En attendant une route administrative dédiée, la modification et la suppression sont limitées à vos propres publications dans cette interface. La route PATCH doit encore être sécurisée côté serveur. Téléversement indisponible."
    />
  );
}
