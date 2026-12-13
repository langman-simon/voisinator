import { api } from "./apiService";


async function resolveCoverImage(draft) {
  const photo = draft.photos?.[0];
  if (!photo) return undefined;
  if (photo.startsWith("/uploads/")) return photo; // photo sur le serveur
  return uploadImage(photo); // photo pas sur le serveur --> d'abord l'envoyer
}

export async function addPublication(draft) {
  const coverImage = await resolveCoverImage(draft);
  const body = {
    categoryId: draft.categoryId ?? 1,
    title: draft.title,
    description: draft.description || undefined,
    eventStartAt: new Date(draft.startDate).toISOString(),
    eventEndAt: new Date(draft.endDate).toISOString(),
    eventAddress: draft.address,
    maxParticipants: Number(draft.maxParticipants),
    coverImage,
  };

  const response = await api.post("/publication", body);
  return response.data;
}

export async function getPublicationById(id) {
  const response = await api.get(`/publication/${id}`);
  return response.data;
}

export function deletePublication(id) {
  return api.delete(`/publication/${id}`);
}

export async function updatePublication(id, draft) {
  const coverImage = await resolveCoverImage(draft);
  
  const body = {
    categoryId: draft.categoryId,
    title: draft.title,
    description: draft.description || undefined,
    eventStartAt: new Date(draft.startDate).toISOString(),
    eventEndAt: new Date(draft.endDate).toISOString(),
    eventAddress: draft.address,
    maxParticipants: Number(draft.maxParticipants),
    coverImage,
  };

  const response = await api.patch(`/publication/${id}`, body);
  return response.data;
}

  export async function uploadImage(uri) {
    const isPng = uri.toLowerCase().endsWith(".png");

    const formData = new FormData();
    formData.append("image", {
      uri,
      name: isPng ? "photo.png" : "photo.jpg",
      type: isPng ? "image/png" : "image/jpeg",
    });

    const response = await api.post("/upload", formData, {transformRequest: (data) => data,});
    return response.data.path;
  }

export async function explorePublications({ radiusKm, search, categoryId }) {
  const response = await api.get("/publication/explore", {
    params: {
      radiusKm,
      search: search || undefined,
      categoryId: categoryId ?? undefined,
    }
  });
  return response.data;
}

export function participate(id) {
  return api.post(`/publication/${id}/participate`, null);
}

export function unparticipate(id) {
  return api.delete(`/publication/${id}/participate`);
}

export async function getMyPublications({ search } = {}) {
  const response = await api.get("/publication/mine", {
    params: { search: search || undefined }
  });
  return response.data;
}