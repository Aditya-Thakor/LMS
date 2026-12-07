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
      className="bg-[#F5F7F2] px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-bold uppercase tracking-[.2em] text-[#45A98F]">
            Our Advantages
          </p>

          <h2 className="text-3xl font-bold text-[#102A2A] sm:text-4xl">
            Why Choose LearnHub?
          </h2>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-[#647A72]">
            Everything you need to learn new skills, improve your knowledge,
            and achieve your career goals.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-[#DCE7E1] bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#65BFA8] hover:shadow-xl hover:shadow-[#102A2A]/10"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#DDF3E9] text-[#247D68] transition-all duration-300 group-hover:rotate-3 group-hover:bg-[#65BFA8] group-hover:text-[#102A2A]">
                <i className={`${item.icon} text-3xl`}></i>
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#102A2A] transition-colors duration-300 group-hover:text-[#247D68]">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-[#647A72]">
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
