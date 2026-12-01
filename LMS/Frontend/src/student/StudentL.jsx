
import { useParams, Link } from "react-router-dom";
import { sCourses } from "../data/sCourses";

export default function StudentL() {
  const { id } = useParams();

  const course = sCourses.find(
    (item) => String(item.id) === String(id)
  );

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-100 p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">
          Course Not Found
        </h1>

        <Link
          to="/student/profile"
          className="mt-4 inline-block text-blue-700 underline"
        >
          Back to Student Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="bg-[#0B1F4D] p-5 text-white">
        <Link to="/student" className="text-sm">
          ← Back to Dashboard
        </Link>

        <h1 className="mt-3 text-2xl font-bold">
          {course.title}
        </h1>
      </header>

      <main className="mx-auto max-w-5xl p-6">
        <div className="rounded-xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-[#0B1F4D]">
            Welcome to your course!
          </h2>

          <p className="mt-3 text-slate-600">
            Instructor: {course.instructor || "LearnHub Instructor"}
          </p>

          <p className="mt-3 text-slate-600">
            Course Progress: {course.progress || 0}%
          </p>

          <div className="mt-5 h-2 rounded-full bg-slate-200">
            <div
              className="h-2 rounded-full bg-[#DC2626]"
              style={{ width: `${course.progress || 0}%` }}
            />
          </div>

        </div>
      </main>

    </div>
  );
}
