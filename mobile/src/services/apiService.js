import { store } from "../store";
import { clearCredentials } from "../store/slices/userSlice";
const BASE_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "");

export async function request(path, { method = "GET", body, token, timeoutMs = 15000 } = {}) {
  if (!BASE_URL) throw new Error("EXPO_PUBLIC_API_URL is not configured");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const form = typeof FormData !== "undefined" && body instanceof FormData;
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        ...(body !== undefined && !form ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : form ? body : JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      if (response.status === 401 && token && store.getState().user.token === token) {
        store.dispatch(clearCredentials());
      }
      const error = new Error(data?.errors?.map(e => `${e.field}: ${e.message}`).join("\n") || data?.message || data?.error || `Erreur HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }
    return data;
  } catch (error) {
    if (controller.signal.aborted) throw new Error(`Le serveur ne répond pas après ${timeoutMs / 1000} secondes.`);
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
export const api = {
  get: (path, token) => request(path, { token }),
  post: (path, body, token) => request(path, { method: "POST", body, token }),
  patch: (path, body, token) => request(path, { method: "PATCH", body, token }),
  delete: (path, token) => request(path, { method: "DELETE", token }),
};
