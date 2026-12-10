import { api, request } from "./apiService";
import { getToken } from "./token";

export const login = (data) => api.post("/user/login", data);
export const register = (data) => request("/user/register", { method: "POST", body: data, timeoutMs: 30000 });
export const getMe = (token = getToken()) => api.get("/user/me", token);
export const updateUser = (id, data) => request(`/user/${id}`, { method: "PATCH", body: data, token: getToken(), timeoutMs: 30000 });
export const deleteUser = (id) => api.delete(`/user/${id}`, getToken());
