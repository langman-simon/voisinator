import { api } from "./api.js";

export const getAllPublications = (token, signal) =>
  api("/publication/0/0/20020", { token, signal });

export const createPublication = (token, data) =>
  api("/publication", { token, method: "POST", body: JSON.stringify(data) });

export const updatePublication = (token, id, data) =>
  api(`/publication/${id}`, { token, method: "PATCH", body: JSON.stringify(data) });

export const deletePublication = (token, id) =>
  api(`/publication/${id}`, { token, method: "DELETE" });
