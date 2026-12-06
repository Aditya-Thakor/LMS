import { useParams, Link } from "react-router-dom";
import { courses } from "@/data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find((item) => item.id === Number(id));

  const formattedPrice = course
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(course.price)
    : "";

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7F2] px-6 text-center">
        <h2 className="text-3xl font-bold text-[#102A2A]">
          Course Not Found
        </h2>

        <p className="mt-3 text-[#647A72]">
          Sorry, the course you are looking for does not exist.
        </p>

        <Link
          to="/courses"
          className="mt-6 rounded-lg bg-[#65BFA8] px-6 py-3 font-semibold text-[#102A2A] transition hover:bg-[#45A98F]"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7F2]">

      <section className="bg-[#102A2A] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div>
            <span className="font-semibold text-[#65BFA8]">
              {course.category}
            </span>

            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              {course.title}
            </h1>

            <p className="mt-5 leading-7 text-[#B7C9C3]">
              {course.description}
            </p>

            <p className="mt-6 text-[#B7C9C3]">
              Instructor:{" "}
              <strong className="text-white">
                {course.instructor}
              </strong>
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-[#B7C9C3]">
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-star text-amber-400"></i>
                {course.rating}
              </span>

              <span className="flex items-center gap-2">
                <i className="fa-solid fa-users text-[#65BFA8]"></i>
                {course.students} Students
              </span>

              <span className="flex items-center gap-2">
                <i className="fa-solid fa-clock text-[#65BFA8]"></i>
                {course.duration}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white text-[#102A2A] shadow-xl shadow-black/10">
            <img
              src={course.image}
              alt={course.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl font-bold text-[#247D68]">
                  {formattedPrice}
                </h2>

                {course.oldPrice != null && (
                  <span className="text-gray-400 line-through">
                    ₹{course.oldPrice}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-lg bg-[#65BFA8] py-3 font-semibold text-[#102A2A] transition hover:bg-[#45A98F] hover:shadow-lg hover:shadow-[#65BFA8]/20"
              >
                Enroll Now
              </button>

              <p className="mt-4 text-center text-sm text-[#647A72]">
                Full lifetime access to course materials
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        <div className="md:col-span-2">

          <div className="rounded-2xl border border-[#DCE7E1] bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-[#102A2A]">
              What You Will Learn
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {course.whatYouWillLearn.map((item) => (
                <p key={item} className="flex gap-3 text-[#647A72]">
                  <i className="fa-solid fa-circle-check mt-1 text-[#45A98F]"></i>
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#DCE7E1] bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-bold text-[#102A2A]">
              Course Curriculum
            </h2>

            <p className="mt-2 text-sm text-[#647A72]">
              {course.curriculum.length} Sections
            </p>

            <div className="mt-6 space-y-4">
              {course.curriculum.map((section, index) => (
                <details
                  key={section.title}
                  className="group rounded-xl border border-[#DCE7E1] p-5 transition hover:border-[#65BFA8]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[#102A2A]">
                    <span>
                      {index + 1}. {section.title}
                    </span>

                    <i className="fa-solid fa-chevron-down text-sm text-[#45A98F] transition-transform group-open:rotate-180"></i>
                  </summary>

                  <div className="mt-4 space-y-3 border-t border-[#DCE7E1] pt-4">
                    {section.lessons.map((lesson) => (
                      <p key={lesson} className="flex items-center gap-3 text-sm text-[#647A72]">
                        <i className="fa-solid fa-circle-play text-[#45A98F]"></i>
                        {lesson}
                      </p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>

        <aside className="h-fit rounded-2xl border border-[#DCE7E1] bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-[#102A2A]">
            Course Information
          </h3>

          <div className="mt-6 space-y-5 text-[#647A72]">
            <p className="flex justify-between gap-3">
              Level: <strong className="text-[#102A2A]">{course.level}</strong>
            </p>

            <p className="flex justify-between gap-3">
              Duration: <strong className="text-[#102A2A]">{course.duration}</strong>
            </p>

            <p className="flex justify-between gap-3">
              Students: <strong className="text-[#102A2A]">{course.students}</strong>
            </p>

            <p className="flex justify-between gap-3">
              Rating: <strong className="text-[#102A2A]">{course.rating}/5</strong>
            </p>

            <p className="flex justify-between gap-3">
              Instructor: <strong className="text-right text-[#102A2A]">{course.instructor}</strong>
            </p>
          </div>

          <Link
            to="/courses"
            className="mt-8 flex items-center justify-center gap-2 font-semibold text-[#247D68] transition hover:text-[#102A2A]"
          >
            <i className="fa-solid fa-arrow-left"></i>
            Browse More Courses
          </Link>
        </aside>

      </section>
    </div>
  );
}

export default CourseDetails;
