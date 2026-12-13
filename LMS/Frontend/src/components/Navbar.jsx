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
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 text-black">
      <div className="mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">

        <Link
          to="/"
          aria-label="TUPIQ home"
          className="flex shrink-0 items-center"
        >
          <img
            src={courseImages.logo}
            alt="TUPIQ Learning Platform"
            className="h-14 w-auto max-w-[155px] object-contain mix-blend-multiply transition-transform sm:h-16 sm:max-w-[175px]"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3 text-sm font-medium sm:gap-6 sm:text-base"
        >
          <Link
            to="/courses"
            className="transition-colors hover:text-primary"
          >
            Courses
          </Link>

          <a
            href="/#categories"
            className="hidden transition-colors hover:text-primary sm:block"
          >
            Categories
          </a>

          <a
            href="/#about"
            className="hidden transition-colors hover:text-primary sm:block"
          >
            About
          </a>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-4">

              <Link
                to={profileLink}
                className="hidden items-center gap-2 sm:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
                  {(user.name || "U").charAt(0).toUpperCase()}
                </span>

                <span className="max-w-[120px] truncate text-gray-800">
                  {user.name || "User"}
                </span>
              </Link>

              <Link
                to={profileLink}
                className="rounded-lg px-3 py-2 transition-colors hover:bg-primary/10 hover:text-primary sm:hidden"
              >
                Profile
              </Link>

              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-gray-200 px-3 py-2 text-gray-800 transition-all hover:border-primary hover:bg-primary/10 hover:text-primary sm:px-4"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 sm:gap-4">

              <Link
                to="/login"
                className="transition-colors hover:text-primary"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-primary px-4 py-2.5 font-semibold text-white transition-all hover:bg-primary-dark sm:px-5"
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
