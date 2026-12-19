import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

const STORAGE_KEY = "learnhub_user";
const TOKEN_KEY = "learnhub_token";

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

  // Login
  const login = useCallback((userData, authToken) => {
    if (!userData || !authToken) {
      throw new Error("User data and authentication token are required.");
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    localStorage.setItem(TOKEN_KEY, authToken);

    setUser(userData);
    setToken(authToken);
  }, []);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TOKEN_KEY);

    setUser(null);
    setToken("");
    setQuery("");

    navigate("/login", { replace: true });
  }, [navigate]);

  // Course Search
  const submitSearch = useCallback(() => {
    const searchQuery = query.trim();

    if (searchQuery) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/courses");
    }
  }, [query, navigate]);

  // Context Values
  const value = useMemo(
    () => ({
      query,
      setQuery,
      submitSearch,
      user,
      token,
      login,
      logout,
      isAuthenticated: Boolean(user && token),
    }),
    [query, user, token, login, logout, submitSearch]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// This hook belongs with AuthProvider so consumers share the same context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }

  return context;
}
