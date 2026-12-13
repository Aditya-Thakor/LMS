const stats = [
  { number: "10K+", label: "Students" },
  { number: "500+", label: "Courses" },
  { number: "50+", label: "Instructors" },
  { number: "95%", label: "Satisfaction" },
];

function Stats() {
  return (
    <section className="w-full bg-white px-6 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 md:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="group rounded-2xl border border-gray-200 bg-white p-6 text-center transition-all hover:border-primary"
          >
            <h2 className="text-3xl font-bold text-primary transition-colors group-hover:text-black sm:text-4xl">
              {item.number}
            </h2>

            <p className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
