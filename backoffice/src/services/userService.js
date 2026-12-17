import apiInstance from "./apiService";

const createUser = async (userData) => {
  const response = await apiInstance.post("/user/register", userData);

  return response.data;
};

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

const updateUser = async (id, userData, token) => {
  const response = await apiInstance.patch(`/user/${id}`, userData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const updateUserRole = async (id, roleId, token) => {
  const response = await apiInstance.patch(
    `/user/${id}/role`,
    { role_id: roleId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};

const deleteUser = async (id, token) => {
  const response = await apiInstance.delete(`/user/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export {
  createUser,
  getUserById,
  getAllUsers,
  updateUser,
  updateUserRole,
  deleteUser,
};
