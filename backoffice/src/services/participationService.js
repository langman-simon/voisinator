import { api } from "./api.js";

export const getAllParticipations = (token, signal) =>
  api("/participation", { token, signal });

export const createParticipation = (token, publicationId) =>
  api(`/participation/${publicationId}`, { token, method: "POST" });
