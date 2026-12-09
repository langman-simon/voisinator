import { api } from "./api.js";

export const getAllParticipations = (token, signal) =>
  api("/participation", { token, signal });
