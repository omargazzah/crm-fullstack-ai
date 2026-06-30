import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { authApi } from "../api/resources.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("crm_token")));

  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem("crm_token");
      if (!token) return;

      try {
        const { data } = await authApi.me();
        setUser(data.user);
      } catch {
        localStorage.removeItem("crm_token");
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function login(credentials) {
    const { data } = await authApi.login(credentials);
    localStorage.setItem("crm_token", data.token);
    setUser(data.user);
  }

  async function register(payload) {
    const { data } = await authApi.register(payload);
    localStorage.setItem("crm_token", data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("crm_token");
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
