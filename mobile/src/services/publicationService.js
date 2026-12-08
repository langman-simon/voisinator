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