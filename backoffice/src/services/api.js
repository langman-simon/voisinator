const API_URL = (import.meta.env?.VITE_API_URL || "/api").replace(/\/$/, "");
const TIMEOUT_MS = 15000;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export const api = async (endpoint, { token, signal, ...options } = {}) => {
  const headers = new Headers(options.headers);
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const controller = new AbortController();
  let timedOut = false;
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  else signal?.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const validationErrors = Array.isArray(data?.errors)
        ? data.errors.map((error) => error.message).join(" — ")
        : null;
      throw new ApiError(validationErrors || data?.message || data?.error ||
        `Erreur HTTP ${response.status}`, response.status);
    }
    return data;
  } catch (error) {
    if (timedOut) throw new ApiError("Le serveur ne répond pas après 15 secondes. Vérifiez le résultat avant de réessayer.", 0);
    throw error;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
};
