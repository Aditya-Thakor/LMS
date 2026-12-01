import { Link } from "react-router-dom";

export default function MyCourses({ courses = [] }) {
  return (
    <div className="space-y-5">

      <div>
        <h2 className="text-xl font-bold text-slate-300">
          My Enrolled Courses
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Continue learning from where you left off.
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <i className="fa-solid fa-book-open text-4xl text-slate-300"></i>
          <h3 className="mt-4 font-semibold text-[#0B1F4D]">
            No Courses Found
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            You have not enrolled in any courses yet.
          </p>
          <Link
            to="/courses"
            className="mt-4 inline-block rounded-lg bg-[#DC2626] px-5 py-2 text-white hover:bg-red-700"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {courses.map((course) => {
            const progress = Math.min(
              100,
              Math.max(0, Number(course.progress) || 0)
            );

            const isCompleted = progress === 100;

            return (
              <div
                key={course.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >

                <div className="relative h-44 bg-slate-100">
                  {course.image ? (
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <i className="fa-solid fa-book-open text-5xl"></i>
                    </div>
                  )}

                  {isCompleted && (
                    <span className="absolute right-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                      Completed
                    </span>
                  )}
                </div>

                <div className="space-y-4 p-5">

                  <div>
                    <span className="text-xs font-semibold text-[#DC2626]">
                      {course.category || "General"}
                    </span>

                    <h3 className="mt-1 text-lg font-bold text-[#0B1F4D]">
                      {course.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Instructor: {course.instructor || "LearnHub Instructor"}
                    </p>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-600">
                        Your Progress
                      </span>

                      <span className="text-sm font-bold text-[#0B1F4D]">
                        {progress}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isCompleted ? "bg-green-600" : "bg-[#DC2626]"
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    to={`/learn/${course.id}`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#0B1F4D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#163A70]"
                  >
                    {isCompleted ? "Review Course" : "Continue Learning"}
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                </div>
              </div>
            );
          })}

        </div>
      )}
    </div>
  );
}
