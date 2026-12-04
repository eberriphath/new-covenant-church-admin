import { createContext, useContext, useState } from "react";

import {
  loginAdmin,
  logoutAdmin,
  isAuthenticated,
  getAdmin,
} from "../services/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authenticated, setAuthenticated] = useState(isAuthenticated);
  const [admin, setAdmin] = useState(getAdmin);

  async function login(email, password) {
    const adminData = await loginAdmin(email, password);

    setAdmin(adminData);
    setAuthenticated(true);
  }

  function logout() {
    logoutAdmin();
    setAdmin(null);
    setAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{ authenticated, admin, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}