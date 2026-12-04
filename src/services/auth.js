import { apiRequest } from "./api";

const TOKEN_KEY = "church_admin_token";
const ADMIN_KEY = "church_admin";

export async function loginAdmin(email, password) {
  const data = await apiRequest("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  sessionStorage.setItem(TOKEN_KEY, data.access_token);
  sessionStorage.setItem(ADMIN_KEY, JSON.stringify(data.admin));

  return data.admin;
}

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function getAdmin() {
  const admin = sessionStorage.getItem(ADMIN_KEY);
  return admin ? JSON.parse(admin) : null;
}

export function logoutAdmin() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(ADMIN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}