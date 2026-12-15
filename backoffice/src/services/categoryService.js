import apiInstance from "./apiService";

const getAllCategories = async (token) => {
  const response = await apiInstance.get("/category", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export { getAllCategories };