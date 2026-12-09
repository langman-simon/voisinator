import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ResourcePage from "../components/ResourcePage.jsx";
import { roleResource } from "../store/slices/roleSlice.js";
import { userResource } from "../store/slices/userSlice.js";

export default function Roles() {
  const dispatch = useDispatch();
  const { items: users, loading, error } = useSelector((state) => state.users);
  const [loaded, setLoaded] = React.useState(false);

  useEffect(() => {
    const request = dispatch(userResource.load());
    request.then((action) => {
      if (userResource.load.fulfilled.match(action)) setLoaded(true);
    });
    return () => request.abort();
  }, [dispatch]);

  const columns = [
    { key: "id", label: "ID" },
    { key: "label", label: "Rôle" },
    {
      key: "users_count",
      label: "Utilisateurs associés",
      render: (row) =>
        loaded && !loading && !error
          ? users.filter((user) => Number(user.role_id) === Number(row.id))
              .length
          : "—",
    },
  ];

  return (
    <ResourcePage
      resource={roleResource}
      title="Gestion des rôles"
      description="Consulter les rôles disponibles et les comptes associés."
      columns={columns}
      details={columns}
      searchKeys={["label"]}
      notice={
        error
          ? `Chargement des utilisateurs : ${error}`
          : "Les rôles sont consultables ici. Leur attribution se fait dans la page Utilisateurs."
      }
    />
  );
}
