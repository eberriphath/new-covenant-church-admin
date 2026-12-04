import { apiRequest } from "./api";

const TOKEN_KEY = "church_admin_token";

export async function loginAdmin(email, password) {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  sessionStorage.setItem(TOKEN_KEY, data.access_token);

  return data.admin;
}

export function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function logoutAdmin() {
  sessionStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}
