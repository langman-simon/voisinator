import { api } from "./apiService";

export async function getCategories() {
  const response = await api.get("/category");
  return response.data;
}

export async function getCategoryById(id) {
  const response = await api.get(`/category/${id}`);
  return response.data;
}