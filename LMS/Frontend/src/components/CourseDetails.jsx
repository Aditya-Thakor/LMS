import { formatPrice } from "@/utils/formatPrice";
import { useParams, Link } from "react-router-dom";
import { courses } from "@/data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find((item) => item.id === Number(id));

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
        <h2 className="text-3xl font-bold text-black">
          Course Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          Sorry, the course you are looking for does not exist.
        </p>

        <Link
          to="/courses"
          className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      <section className="bg-black py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div>
            <span className="font-semibold text-primary">
              {course.category}
            </span>

            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              {course.title}
            </h1>

            <p className="mt-5 leading-7 text-gray-300">
              {course.description}
            </p>

            <p className="mt-6 text-gray-300">
              Instructor:{" "}
              <strong className="text-white">
                {course.instructor}
              </strong>
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-star text-amber-400"></i>
                {course.rating}
              </span>

              <span className="flex items-center gap-2">
                <i className="fa-solid fa-users text-primary"></i>
                {course.students} Students
              </span>

              <span className="flex items-center gap-2">
                <i className="fa-solid fa-clock text-primary"></i>
                {course.duration}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white text-black">
            <img
              src={course.image}
              alt={course.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl font-bold text-primary">
                  {formatPrice(course.price)}
                </h2>

                {course.oldPrice != null && (
                  <span className="text-gray-400 line-through">
                    {formatPrice(course.oldPrice)}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-lg bg-primary py-3 font-semibold text-white transition hover:bg-primary-dark"
              >
                Enroll Now
              </button>

              <p className="mt-4 text-center text-sm text-gray-600">
                Full lifetime access to course materials
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        <div className="md:col-span-2">

          <div className="rounded-2xl border border-gray-200 bg-white p-7">
            <h2 className="text-2xl font-bold text-black">
              What You Will Learn
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {course.whatYouWillLearn.map((item) => (
                <p key={item} className="flex gap-3 text-gray-600">
                  <i className="fa-solid fa-circle-check mt-1 text-primary"></i>
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-7">
            <h2 className="text-2xl font-bold text-black">
              Course Curriculum
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              {course.curriculum.length} Sections
            </p>

            <div className="mt-6 space-y-4">
              {course.curriculum.map((section, index) => (
                <details
                  key={section.title}
                  className="group rounded-xl border border-gray-200 p-5 transition hover:border-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-black">
                    <span>
                      {index + 1}. {section.title}
                    </span>

                    <i className="fa-solid fa-chevron-down text-sm text-primary transition-transform group-open:rotate-180"></i>
                  </summary>

                  <div className="mt-4 space-y-3 border-t border-gray-200 pt-4">
                    {section.lessons.map((lesson) => (
                      <p key={lesson} className="flex items-center gap-3 text-sm text-gray-600">
                        <i className="fa-solid fa-circle-play text-primary"></i>
                        {lesson}
                      </p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>

        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="text-xl font-bold text-black">
            Course Information
          </h3>

          <div className="mt-6 space-y-5 text-gray-600">
            <p className="flex justify-between gap-3">
              Level: <strong className="text-black">{course.level}</strong>
            </p>

            <p className="flex justify-between gap-3">
              Duration: <strong className="text-black">{course.duration}</strong>
            </p>

            <p className="flex justify-between gap-3">
              Students: <strong className="text-black">{course.students}</strong>
            </p>

            <p className="flex justify-between gap-3">
              Rating: <strong className="text-black">{course.rating}/5</strong>
            </p>

            <p className="flex justify-between gap-3">
              Instructor: <strong className="text-right text-black">{course.instructor}</strong>
            </p>
          </div>

          <Link
            to="/courses"
            className="mt-8 flex items-center justify-center gap-2 font-semibold text-primary transition hover:text-black"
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
