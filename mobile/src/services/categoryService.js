import axios from "axios";

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

export async function getCategories() {
  const response = await api.get("/category");
  return response.data;
}

export async function getCategoryById(id) {
  const response = await api.get(`/category/${id}`);
  return response.data;
}