const features = [
  {
    icon: "fa-solid fa-trophy",
    title: "Expert Instructors",
    text: "Learn from experienced industry professionals and gain practical knowledge.",
  },
  {
    icon: "fa-solid fa-book-open",
    title: "Quality Courses",
    text: "Access carefully designed courses and high-quality learning materials.",
  },
  {
    icon: "fa-solid fa-users",
    title: "Flexible Learning",
    text: "Learn at your own pace, anytime and anywhere, with complete flexibility.",
  },
];

function WhyChooseUs() {
  return (
    <section
      id="about"
      className="bg-white px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[.2em] text-primary">
            Our Advantages
          </p>

          <h2 className="text-3xl font-bold text-black sm:text-4xl">
            Why Choose TUPIQ?
          </h2>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-gray-600">
            Everything you need to learn new skills, improve your knowledge,
            and achieve your career goals.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-200 bg-white p-8 text-center transition-all hover:border-primary"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                <i className={`${item.icon} text-3xl`}></i>
              </div>

              <h3 className="mt-6 text-xl font-bold text-black transition-colors group-hover:text-primary">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {item.text}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
