import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "learnhub_user";
const TOKEN_KEY = "learnhub_token";

const API_URL = "http://localhost:5000";

const AuthContext = createContext(null);

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem(STORAGE_KEY);

    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  const [user, setUser] = useState(getStoredUser);

  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) || ""
  );

  const [loading, setLoading] = useState(true);

  const login = useCallback((userData, authToken) => {
    if (!userData || !authToken) {
      throw new Error("User data and token are required.");
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(userData)
    );

    localStorage.setItem(TOKEN_KEY, authToken);

    setUser(userData);
    setToken(authToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TOKEN_KEY);

    setUser(null);
    setToken("");
    setQuery("");
    setLoading(false);

    navigate("/login", { replace: true });
  }, [navigate]);

  const checkAuth = useCallback(async () => {
    const storedToken = localStorage.getItem(TOKEN_KEY);

    if (!storedToken) {
      setUser(null);
      setToken("");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/user`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${storedToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Authentication failed"
        );
      }

      const userData = data.user || data;

      setUser(userData);
      setToken(storedToken);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(userData)
      );
    } catch (error) {
      console.error("Authentication Error:", error);

      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(TOKEN_KEY);

      setUser(null);
      setToken("");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const submitSearch = useCallback(() => {
    const searchQuery = query.trim();

    if (searchQuery) {
      navigate(
        `/courses?search=${encodeURIComponent(searchQuery)}`
      );
    } else {
      navigate("/courses");
    }
  }, [query, navigate]);

  const value = useMemo(
    () => ({
      query,
      setQuery,
      submitSearch,

      user,
      token,

      login,
      logout,
      checkAuth,

      loading,

      isAuthenticated: Boolean(user && token && !loading),
    }),
    [
      query,
      user,
      token,
      login,
      logout,
      checkAuth,
      loading,
      submitSearch,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside <AuthProvider>"
    );
  }

  return context;
}
