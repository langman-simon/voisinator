import { api } from "./api.js";

export const getAllCategories = (token, signal) =>
  api("/category", { token, signal });

export const updateCategory = (token, id, data) =>
  api(`/category/${id}`, {
    token,
    method: "PATCH",
    body: JSON.stringify(data),
  });

export const deleteCategory = (token, id) =>
  api(`/category/${id}`, { token, method: "DELETE" });
