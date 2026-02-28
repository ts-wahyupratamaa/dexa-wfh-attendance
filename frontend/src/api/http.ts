import axios from 'axios';
import { clearSessionStorage, getAccessToken } from '@/features/auth/session/storage';

const baseURL = import.meta.env.VITE_API_URL;

export const http = axios.create({
  baseURL,
  withCredentials: true,
});

http.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      clearSessionStorage();
    }
    return Promise.reject(error);
  },
);

export type ApiError = {
  message?: string;
  errorCode?: string;
  statusCode?: number;
};
