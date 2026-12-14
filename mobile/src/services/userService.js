import { api } from "./apiService";

export const login = async (data) => (await api.post("/user/login", data)).data;

export const register = async (data) =>
  (await api.post("/user/register", data, { timeout: 30000 })).data;

export const getMe = async (token) =>
  (await api.get("/user/me", token ? { headers: { Authorization: `Bearer ${token}` } } : undefined)).data;

export const updateUser = async (id, data) =>
  (await api.patch(`/user/${id}`, data, { timeout: 30000 })).data;

export const deleteUser = async (id) => (await api.delete(`/user/${id}`)).data;