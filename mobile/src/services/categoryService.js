import { api } from "./apiService";

export const getCategories = () => api.get("/category");

export const getCategoryById = (id) => api.get(`/category/${id}`);