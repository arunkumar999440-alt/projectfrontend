import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");

  const restoreSession = useCallback(async () => {
    setLoading(true);
    setSessionError("");
    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user);
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
      } else {
        setSessionError("Unable to verify your session. Check your connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(restoreSession, 0);
    return () => window.clearTimeout(timer);
  }, [restoreSession]);

  const login = (authenticatedUser) => {
    setUser(authenticatedUser);
    setSessionError("");
    setLoading(false);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
    setSessionError("");
  };

  const value = useMemo(
    () => ({ user, loading, sessionError, login, logout, restoreSession }),
    [user, loading, sessionError, restoreSession]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
