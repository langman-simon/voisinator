import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ResourcePage from "../components/ResourcePage.jsx";
import { publicationResource } from "../store/slices/publicationSlice.js";
import { categoryResource } from "../store/slices/categorySlice.js";

const columns = [
  { key: "title", label: "Publication" },
  {
    key: "author",
    label: "Auteur",
    render: (row) => row.author ?? row.user_id ?? "—",
  },
  {
    key: "category_label",
    label: "Catégorie",
    render: (row) => row.category_label ?? row.category_id ?? "—",
  },
  { key: "event_start_at", label: "Début" },
  { key: "max_participants", label: "Places maximum" },
];

const details = [
  { key: "id", label: "Identifiant" },
  ...columns,
  { key: "description", label: "Description" },
  { key: "event_end_at", label: "Fin" },
  { key: "event_address", label: "Adresse" },
  { key: "cover_image", label: "Image de couverture" },
];

export default function Publications() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.categories.items);

  useEffect(() => {
    const request = dispatch(categoryResource.load());
    return () => request.abort();
  }, [dispatch]);

  return (
    <ResourcePage
      resource={publicationResource}
      title="Publications"
      description="Consulter et rechercher les publications."
      columns={columns}
      details={details}
      searchKeys={["title", "author", "category_label"]}
      filters={[
        {
          key: "category_id",
          label: "Toutes les catégories",
          options: categories.map((category) => ({
            value: category.id,
            label: category.label,
          })),
        },
      ]}
      notice="La liste dépend de GET /publication. Les actions de modification, création, suspension et suppression attendent la validation du backend des publications."
    />
  );
}
