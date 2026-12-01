import { Link } from "react-router-dom";

export default function StudentHeader({ student }) {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 shadow-sm md:px-8">

      <Link to="/" className="text-2xl font-bold">
        <span className="text-[#0B1F4D]">Learn</span>
        <span className="text-[#DC2626]">Hub</span>
      </Link>

     <nav className="ml-auto flex items-center gap-6">

        <Link
          to="/"
          className="text-sm font-medium text-slate-600 hover:text-[#0B1F4D]"
        >
          Home
        </Link>

        <Link
          to="/courses"
          className="text-sm font-medium text-slate-600 hover:text-[#0B1F4D]"
        >
          Browse Courses
        </Link>

      </nav>

      <div className="flex items-center gap-3 p-3">

        <div className="hidden text-right sm:block">
          <h3 className="text-sm font-semibold text-[#0B1F4D]">
            {student.name}
          </h3>

          <p className="text-xs text-slate-500">
            Student Account
          </p>
        </div>

        {student.avatar ? (
          <img
            src={student.avatar}
            alt="Student Profile"
            className="h-10 w-10 rounded-full border-2 border-[#DC2626] object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1F4D] font-bold text-white">
            {student.name.charAt(0).toUpperCase()}
          </div>
        )}

      </div>

    </header>
  );
}
