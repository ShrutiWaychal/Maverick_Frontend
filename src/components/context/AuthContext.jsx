
import React, { createContext, useContext, useState } from "react";
import AuthService from "../../services/AuthService";
import { jwtDecode } from "jwt-decode"; // v4+ import

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        return { email: decoded.sub, role: decoded.role };
      } catch {
        localStorage.removeItem("token");
        return null;
      }
    }
    return null;
  });

  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(false);

  // LOGIN
  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      // The updated AuthService now returns the full response object, so we access .data
      const response = await AuthService.login({ email, password });
      
      // Backend returns raw JWT string, which is now in response.data
      const token = response.data;
      const decoded = jwtDecode(token);

      // Save token & user
      setToken(token);
      setUser({ email: decoded.sub, role: decoded.role, name: decoded.name });
      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify({ email: decoded.sub, role: decoded.role, name: decoded.name })
      );

      return { success: true, role: decoded.role, name: decoded.name, token };
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      return {
        success: false,
        message: err.response?.data?.message || "Login failed",
      };
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);