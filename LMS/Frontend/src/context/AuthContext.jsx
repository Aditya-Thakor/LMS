
import { createContext, useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null); 

  const value = useMemo(
    () => ({
      query,
      setQuery,
      submitSearch: () => {
        const q = query.trim();
        if (q) navigate(`/courses?search=${encodeURIComponent(q)}`);
        else navigate("/courses");
      },
      user,
      login: (u = { name: "Learner" }) => setUser(u),
      logout: () => setUser(null),
    }),
    [query, user, navigate]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
