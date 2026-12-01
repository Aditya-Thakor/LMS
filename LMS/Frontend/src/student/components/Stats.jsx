export default function Stats({ courses }) {

  const totalCourses = courses.length;

  const completedCourses = courses.filter(
    (course) => Number(course.progress) >= 100
  ).length;

  const averageProgress = totalCourses
    ? Math.round(
        courses.reduce(
          (total, course) =>
            total + Math.min(100, Math.max(0, Number(course.progress) || 0)),
          0
        ) / totalCourses
      )
    : 0;

  const stats = [
    {
      title: "Enrolled Courses",
      value: totalCourses,
      icon: "fa-book-open",
      color: "bg-blue-100 text-[#0B1F4D]",
    },
    {
      title: "Completed Courses",
      value: completedCourses,
      icon: "fa-circle-check",
      color: "bg-red-100 text-[#DC2626]",
    },
    {
      title: "Average Progress",
      value: `${averageProgress}%`,
      icon: "fa-chart-line",
      color: "bg-indigo-100 text-indigo-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#0B1F4D]">
                {stat.value}
              </h2>
            </div>

            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
              <i className={`fa-solid ${stat.icon} text-xl`}></i>
            </div>

          </div>

        </div>
      ))}

    </div>
  );
}
