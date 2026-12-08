import { api } from "./apiService";
import { getToken } from "./token";

export function getMe() {
  return api.get("/user/me", getToken());
}