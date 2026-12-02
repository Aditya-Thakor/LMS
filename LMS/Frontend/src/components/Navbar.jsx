import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827]/95 text-white shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 lg:px-10">
        <Link to="/" aria-label="LearnHub home" className="flex shrink-0 items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f00046] text-xl text-white"><i className="fa-solid fa-graduation-cap" /></span>
          <span className="text-2xl font-bold tracking-tight">Learn<span className="text-[#ff315f]">Hub</span></span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-4 text-sm font-medium sm:gap-7 sm:text-base">
          <Link to="/courses" className="text-gray-300 hover:text-[#ff315f]">Courses</Link>
          <a href="/#categories" className="hidden text-gray-300 hover:text-[#ff315f] sm:block">Categories</a>
          <a href="/#about" className="hidden text-gray-300 hover:text-[#ff315f] sm:block">About</a>
          {user ? (
            <>
              <Link to="/student" className="hidden text-gray-300 hover:text-[#ff315f] sm:block">My Profile</Link>
              <button type="button" onClick={logout} className="rounded-lg border border-white/15 px-4 py-2 text-gray-200 hover:border-[#f00046] hover:text-white">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-[#ff315f]">Log in</Link>
              <Link to="/register" className="rounded-lg bg-[#f00046] px-4 py-2.5 font-semibold text-white shadow-lg shadow-red-950/20 hover:bg-[#cf003d]">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
