import { api } from "./api.js";

export const getAllUsers = (token, signal) => api("/user", { token, signal });

export const createUser = (token, data) =>
  api("/user/register", {
    token,
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateUser = (token, id, data) =>
  api(`/user/${id}`, {
    token,
    method: "PATCH",
    body: JSON.stringify(data),
  });

export const updateUserRole = (token, id, data) =>
  api(`/user/${id}/role`, {
    token,
    method: "PATCH",
    body: JSON.stringify(data),
  });

export const deleteUser = (token, id) =>
  api(`/user/${id}`, { token, method: "DELETE" });
