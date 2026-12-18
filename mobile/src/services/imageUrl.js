const API_URL = process.env.EXPO_PUBLIC_API_URL;
const SERVER_URL = API_URL.replace(/\/api\/v\d+\/?$/, "");

export function imageUrl(path) {
  if (!path) return null;
  if (path.startsWith("/uploads/")) return `${SERVER_URL}${path}`; //photo serveur
  return path; // photo locale
}