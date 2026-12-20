import { createContext, useState, useEffect } from "react";
import { authAPI } from "../services/api";
export const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function checkAuth() {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await authAPI.getMe(token);
        setUser(response.user);
      } catch (error) {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [token]);
  async function login(credentials) {
    const response = await authAPI.login(credentials);
    localStorage.setItem("token", response.token);
    setToken(response.token);
    setUser(response.user);
    return response;
  }
  async function register(userData) {
    const response = await authAPI.register(userData);
    localStorage.setItem("token", response.token);
    setToken(response.token);
    setUser(response.user);
    return response;
  }
  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }
  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
