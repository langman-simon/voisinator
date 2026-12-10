const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export function imageUrl(path) {
  if (!path) return null;
  if (path.startsWith("/uploads/")) return `${BASE_URL}${path}`; //photo serveur
  return path; // photo locale
}