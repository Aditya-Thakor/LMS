import { Link } from "react-router-dom";
import { courseImages } from "@/assets";

export default function DNavbar({ search, setSearch, onSearch, user }) {
  const adminName = user?.name || "Admin";

  return (
    <header className="sticky top-0 z-20 flex min-h-[72px] flex-wrap items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 py-3 md:px-8">
      <Link
        to="/"
        aria-label="TUPIQ home"
        className="flex shrink-0 items-center"
      >
        <img
          src={courseImages.logo}
          alt="TUPIQ Logo"
          className="h-15 w-auto max-w-[180px] object-contain transition-transform"
        />
      </Link>

      <form
        onSubmit={onSearch}
        className="order-3 flex w-full max-w-md items-center rounded-xl border border-gray-200 bg-gray-50 px-3 md:order-none"
      >
        <i className="fa-solid fa-magnifying-glass text-gray-600" />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dashboard..."
          className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
        />

        <button
          type="submit"
          className="text-sm font-semibold text-primary"
        >
          Search
        </button>
      </form>

      <div className="flex items-center gap-3 md:gap-5">
        <Link
          to="/courses"
          className="hidden text-sm font-medium text-black hover:text-primary sm:block"
        >
          Courses
        </Link>

        <span className="hidden text-sm text-gray-600 md:block">
          Admin Panel
        </span>

        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-white">
            {adminName.charAt(0).toUpperCase()}
          </span>

          <span className="hidden max-w-[120px] truncate text-sm font-semibold text-black sm:block">
            {adminName}
          </span>
        </div>
      </div>
    </header>
  );
}
