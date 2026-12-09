const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

async function request(path, { method = "GET", body, token } = {}) {
  if (!BASE_URL) {
    throw new Error("EXPO_PUBLIC_API_URL is not configured");
  }

  const url = `${BASE_URL}${path}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  console.log(`[API] ${method} ${url}`);

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    console.log(`[API] HTTP ${response.status}`);

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(data.message || `Erreur ${response.status}`);

      error.status = response.status;

      throw error;
    }

    return data;
  } catch (error) {
    console.error("[API]", error.message);

    if (error.name === "AbortError") {
      throw new Error("Le serveur ne répond pas après 10 secondes.");
    }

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
