import { api } from "./api.js";

export const getAllPublications = (token, signal) =>
  api("/publication", { token, signal });
