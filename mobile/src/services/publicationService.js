import axios from 'axios';
import { getToken } from './token';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

export async function addPublication(draft) {
  const body = {
    categoryId: draft.categoryId ?? 1,
    title: draft.title,
    description: draft.description || undefined,
    eventStartAt: new Date(draft.startDate).toISOString(),
    eventEndAt: new Date(draft.endDate).toISOString(),
    eventAddress: draft.address,
    maxParticipants: Number(draft.maxParticipants),
  };

  const response = await api.post("/publication", body, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return response.data;
}

export async function getPublicationById(id) {
  const response = await api.get(`/publication/${id}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return response.data;
}

export function deletePublication(id) {
  return api.delete(`/publication/${id}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
}

export async function updatePublication(id, draft) {
  const body = {
    categoryId: draft.categoryId,
    title: draft.title,
    description: draft.description || undefined,
    eventStartAt: new Date(draft.startDate).toISOString(),
    eventEndAt: new Date(draft.endDate).toISOString(),
    eventAddress: draft.address,
    maxParticipants: Number(draft.maxParticipants),
  };

  const response = await api.patch(`/publication/${id}`, body, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return response.data;
}