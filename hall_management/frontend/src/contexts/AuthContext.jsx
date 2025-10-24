import { createContext, useContext, useState, useEffect } from "react";
import { AuthAPI } from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const access = localStorage.getItem("access");
    if (access) {
      AuthAPI.me()
        .then(res => setUser(res.data))
        .catch(() => logout());
    }
  }, []);

  // Login: store tokens and fetch user info
  const login = async (data) => {
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    const res = await AuthAPI.me();
    setUser(res.data);
  };

  // Logout: clear tokens and user
  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
