import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

// const STORAGE_KEY = "learnhub_user";
const AuthContext = createContext(null);

// const getStoredUser = () => {
//   try {
//     const storedUser = localStorage.getItem("JWT");
//     return storedUser ? JSON.parse(storedUser) : null;
//   } catch {
//     localStorage.removeItem(STORAGE_KEY);
//     return null;
//   }
// };

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const token= localStorage.getItem("JWT");
  // const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);

  // const login = (userData = { name: "Learner" }) => {
  //   localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  //   setUser(userData);
  // };

  // const logout = () => {
  //   localStorage.removeItem(STORAGE_KEY);
  //   setUser(null);
  //   setQuery("");
  //   navigate("/login", { replace: true });
  // };

  // const submitSearch = () => {
  //   const searchQuery = query.trim();

  //   if (searchQuery) {
  //     navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
  //   } else {
  //     navigate("/courses");
  //   }
  // };


  // useEffect(()=>{

  //   if(token){

  //     fetch("http://localhost:5000/auth/user",{
  //       headers:`Bearer ${token}`
  //     })
  //   }

  // },[token]);




  const value = useMemo(
    () => ({
      user
    }),
    [user]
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
