import apiInstance from "./apiService";

const getAllRoles = async (token) => {
    const response = await apiInstance.get("/role", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

const getRoleById = async (id, token) => {
    const response = await apiInstance.get(`/role/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

const createRole = async (role, token) => {
    const response = await apiInstance.post("/role", role, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

const updateRole = async (id, role, token) => {
    const response = await apiInstance.patch(`/role/${id}`, role, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};

const deleteRole = async (id, token) => {
    await apiInstance.delete(`/role/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export {
    getAllRoles,
    getRoleById,
    createRole,
    updateRole,
    deleteRole,
};