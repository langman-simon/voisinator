import axios from "axios";
import { store } from "../store";
import { clearCredentials } from "../store/slices/userSlice";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = store.getState().user.token;
  if (token && !config.headers.Authorization) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) store.dispatch(clearCredentials());
    return Promise.reject(error);
  },
);

export default api;