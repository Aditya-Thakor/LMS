import { courses } from "../data/courses";
import CourseCard from "./CourseCard";
import { Link } from "react-router-dom";

export default function CourseSection() {
  return (
    <section
      id="courses"
      className="bg-[#F5F7F2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[.2em] text-[#45A98F]">
              Learn Something New
            </p>

            <h2 className="text-3xl font-bold text-[#102A2A] sm:text-4xl">
              Popular Courses
            </h2>

            <p className="mt-2 text-[#647A72]">
              Learn from experienced instructors and grow your skills.
            </p>
          </div>

          <Link
            to="/courses"
            className="group inline-flex items-center gap-2 font-semibold text-[#247D68] transition hover:text-[#102A2A]"
          >
            View All Courses
            <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1"></i>
          </Link>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 6).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
