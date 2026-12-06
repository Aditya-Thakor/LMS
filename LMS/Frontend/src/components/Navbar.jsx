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
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 text-text-main shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-2 lg:px-10">

        <Link
          to="/"
          aria-label="LearnHub home"
          className="flex shrink-0 items-center"
        >
          <img
            src={courseImages.logo}
            alt="LearnHub Logo"
            className="h-15 w-auto max-w-[180px] object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-3 text-sm font-medium sm:gap-7 sm:text-base"
        >
          <Link
            to="/courses"
            className="text-text-main transition-colors hover:text-brand-hover"
          >
            Courses
          </Link>

          <a
            href="/#categories"
            className="hidden text-text-main transition-colors hover:text-brand-hover sm:block"
          >
            Categories
          </a>

          <a
            href="/#about"
            className="hidden text-text-main transition-colors hover:text-brand-hover sm:block"
          >
            About
          </a>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-4">
              <Link
                to={profileLink}
                className="hidden items-center gap-2 text-text-main transition-colors hover:text-brand-hover sm:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-light font-semibold text-brand-primary">
                  {(user.name || "U").charAt(0).toUpperCase()}
                </span>

                <span className="max-w-[120px] truncate">
                  {user.name || "User"}
                </span>
              </Link>

              <Link
                to={profileLink}
                className="rounded-lg px-3 py-2 text-text-main transition-colors hover:bg-brand-light hover:text-brand-primary sm:hidden"
              >
                Profile
              </Link>

              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-border px-3 py-2 text-text-main transition-all hover:border-brand-mint hover:bg-brand-light hover:text-brand-primary sm:px-4"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 sm:gap-4">
              <Link
                to="/login"
                className="text-text-main transition-colors hover:text-brand-hover"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-brand-mint px-4 py-2.5 font-semibold text-brand-dark shadow-sm transition-all hover:bg-brand-hover hover:shadow-md sm:px-5"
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
