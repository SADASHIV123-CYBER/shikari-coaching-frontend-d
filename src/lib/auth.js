import { STORAGE } from './constants';

export function saveSession(token, user) {
  localStorage.setItem(STORAGE.token, token);
  localStorage.setItem(STORAGE.user, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(STORAGE.token);
  localStorage.removeItem(STORAGE.user);
}

export function readSession() {
  const token = localStorage.getItem(STORAGE.token);
  const raw = localStorage.getItem(STORAGE.user);
  return {
    token,
    user: raw ? JSON.parse(raw) : null,
  };
}