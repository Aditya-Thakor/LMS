import { Link } from "react-router-dom";

export default function Certificates({ courses = [] }) {

  const completedCourses = courses.filter(
    (course) => Number(course.progress) >= 100
  );

  return (
    <div className="space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-slate-300">
          My Certificates
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Certificates earned from your completed courses.
        </p>
      </div>

      {completedCourses.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <i className="fa-solid fa-certificate text-5xl text-slate-300"></i>

          <h3 className="mt-4 font-bold text-[#0B1F4D]">
            No Certificates Yet
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Complete a course to earn your certificate.
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-block rounded-lg bg-[#DC2626] px-5 py-2 text-white hover:bg-red-700"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          {completedCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <i className="fa-solid fa-certificate text-3xl"></i>
                </div>

                <div>
                  <span className="text-xs font-semibold text-green-600">
                    COURSE COMPLETED
                  </span>

                  <h3 className="mt-1 font-bold text-[#0B1F4D]">
                    {course.title}
                  </h3>
                </div>

              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-sm text-slate-500">
                  Instructor: {course.instructor || "LearnHub Instructor"}
                </p>

                <p className="mt-2 text-sm font-medium text-green-600">
                  <i className="fa-solid fa-circle-check mr-2"></i>
                  100% Completed
                </p>
              </div>

              <button
                type="button"
                onClick={() => alert("Certificate PDF will be available soon!")}
                className="mt-5 w-full rounded-lg bg-[#0B1F4D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#163A70]"
              >
                <i className="fa-solid fa-eye mr-2"></i>
                View Certificate
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
