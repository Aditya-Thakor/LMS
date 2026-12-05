const stats = [
  { number: "10K+", label: "Students" },
  { number: "500+", label: "Courses" },
  { number: "50+", label: "Instructors" },
  { number: "95%", label: "Satisfaction" },
];

function Stats() {
  return (
    <section className="w-full bg-[#F5F7F2] px-6 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="group rounded-2xl border border-[#DCE7E1] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#65BFA8] hover:shadow-lg hover:shadow-[#65BFA8]/10"
          >
            <h2 className="text-3xl font-bold text-[#45A98F] transition-colors duration-300 group-hover:text-[#102A2A] sm:text-4xl">
              {item.number}
            </h2>

            <p className="mt-2 text-sm font-medium text-[#647A72] sm:text-base">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
