const API_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export const api = async (endpoint, { token, ...options } = {}) => {
  const headers = new Headers(options.headers);

  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const validationErrors = Array.isArray(data?.errors)
      ? data.errors.map((error) => error.message).join(" — ")
      : null;

    throw new ApiError(
      data?.message ||
        data?.error ||
        validationErrors ||
        `Erreur HTTP ${response.status}`,
      response.status,
    );
  }

  return data;
};
