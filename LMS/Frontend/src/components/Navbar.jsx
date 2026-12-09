
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { courseImages } from "@/assets";

export default function Navbar() {
  const { user, logout } = useAuth();

  const dashboardLink = {
    admin: "/admin",
    instructor: "/instructor",
    student: "/student",
  };

  const profileLink =
    dashboardLink[user?.role?.toLowerCase()] || "/student";

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE7E1] bg-white/95 text-[#174A42] shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">

        <Link
          to="/"
          aria-label="TUPIQ home"
          className="flex shrink-0 items-center"
        >
          <img
            src={courseImages.logo}
            alt="TUPIQ Learning Platform"
            className="h-100 w-auto max-w-[155px] object-contain transition-transform duration-300 hover:scale-105 sm:h-16 sm:max-w-[175px]"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 text-sm font-medium sm:gap-6 sm:text-base"
        >
          <Link
            to="/courses"
            className="transition-colors hover:text-[#398F78]"
          >
            Courses
          </Link>

          <a
            href="/#categories"
            className="hidden transition-colors hover:text-[#398F78] sm:block"
          >
            Categories
          </a>

          <a
            href="/#about"
            className="hidden transition-colors hover:text-[#398F78] sm:block"
          >
            About
          </a>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-4">

              <Link
                to={profileLink}
                className="hidden items-center gap-2 sm:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF7F1] font-semibold text-[#174A42]">
                  {(user.name || "U").charAt(0).toUpperCase()}
                </span>

                <span className="max-w-[120px] truncate">
                  {user.name || "User"}
                </span>
              </Link>

              <Link
                to={profileLink}
                className="rounded-lg px-3 py-2 hover:bg-[#EAF7F1] sm:hidden"
              >
                Profile
              </Link>

              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-[#DCE7E1] px-3 py-2 transition-all hover:border-[#65BFA8] hover:bg-[#EAF7F1] sm:px-4"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 sm:gap-4">
              <Link
                to="/login"
                className="transition-colors hover:text-[#398F78]"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-[#65BFA8] px-4 py-2.5 font-semibold text-[#102A2A] shadow-sm transition-all hover:bg-[#398F78] hover:text-white hover:shadow-md sm:px-5"
              >
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
