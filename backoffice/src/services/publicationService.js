import apiInstance from "./apiService";

const getAllPublications = async (token) => {
  const response = await apiInstance.get("/publication/admin", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const createPublication = async (publicationData, token) => {
  const response = await apiInstance.post("/publication", publicationData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const deletePublication = async (id, token) => {
  const response = await apiInstance.delete(`/publication/admin/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export { getAllPublications, createPublication, deletePublication };
