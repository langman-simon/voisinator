import apiInstance from "./apiService";

const getAllCategories = async (token) => {
  const response = await apiInstance.get("/category", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const getCategoryById = async (id, token) => {
  const response = await apiInstance.get(`/category/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
  return response.data;
};

const createCategory = async (category, token) => {
  const response = await apiInstance.post("/category", category, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const response = await apiInstance.post("/category", category, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
  return response.data;
};

const updateCategory = async (id, category, token) => {
  const response = await apiInstance.patch(`/category/${id}`, category, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const response = await apiInstance.patch(`/category/${id}`, category, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
  return response.data;
};

const deleteCategory = async (id, token) => {
  await apiInstance.delete(`/category/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  await apiInstance.delete(`/category/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
