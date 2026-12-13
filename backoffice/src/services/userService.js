import apiInstance from "./apiService";

const getUserById = async (id, token) => {
  const response = await apiInstance.get(`/user/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const getAllUsers = async (token) => {
  const response = await apiInstance.get("/user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export { getUserById, getAllUsers };
