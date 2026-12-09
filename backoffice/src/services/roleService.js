import { api } from "./api.js";

export const getAllRoles = (token, signal) => api("/role", { token, signal });
