import axios from 'axios';
import { STORAGE } from './constants';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE.token);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem(STORAGE.token);
      localStorage.removeItem(STORAGE.user);
      window.dispatchEvent(new Event('shikari:auth:logout'));
    }
    return Promise.reject(error);
  }
);