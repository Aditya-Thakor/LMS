import { courses } from "../data/courses";
import CourseCard from "./CourseCard";
import { Link } from "react-router-dom";

export default function CourseSection() {
  return (
    <section id="courses" className="bg-[#151f2e] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[.2em] text-[#ff315f]">Learn something new</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Popular Courses</h2>
            <p className="mt-2 text-gray-400">Learn from experienced instructors</p>
          </div>
          <Link to="/courses" className="font-semibold text-[#ff315f] hover:text-white">View all courses <i className="fa-solid fa-arrow-right ml-1" /></Link>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 6).map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      </div>
    </section>
  );
}
