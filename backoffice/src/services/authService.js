import { api } from "./api.js";

export const login = ({ email, password }) =>
  api("/user/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const getAuthenticatedUser = (id, token) =>
  api(`/user/${id}`, { token });
