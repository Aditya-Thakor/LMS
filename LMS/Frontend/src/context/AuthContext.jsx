import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("learnhub_user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem("learnhub_user");
    return null;
  }
};

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [user, setUser] = useState(getStoredUser);

  const login = (userData = { name: "Learner" }) => {
    localStorage.setItem("learnhub_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("learnhub_user");
    setUser(null);
    setQuery("");
    navigate("/login", { replace: true });
  };

  const submitSearch = () => {
    const searchQuery = query.trim();

    if (searchQuery) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/courses");
    }
  };

  const value = useMemo(
    () => ({
      query,
      setQuery,
      submitSearch,
      user,
      login,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [query, user]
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
    throw new Error("useAuth must be used inside <AuthProvider>");
  }

  return context;
}
