import { formatPrice } from "@/utils/formatPrice";
import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:border-primary">

      <div className="relative overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform"
        />

        <span className="absolute left-3 top-3 rounded-full border border-primary/40 bg-white/95 px-3 py-1 text-xs font-semibold text-primary">
          {course.category}
        </span>
      </div>

      <div className="p-5">

        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-600">
            {course.level}
          </span>

          <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <i className="fa-solid fa-star"></i>
            {course.rating}
          </span>
        </div>

        <h3 className="mb-2 min-h-14 text-lg font-bold text-black transition-colors group-hover:text-primary">
          {course.title}
        </h3>

        <p className="mb-4 text-sm text-gray-600">
          By {course.instructor}
        </p>

        <div className="mb-5 flex flex-wrap gap-4 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-clock text-primary"></i>
            {course.duration}
          </span>

          <span className="flex items-center gap-1">
            <i className="fa-solid fa-users text-primary"></i>
            {course.students}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-gray-200 pt-4">

          <span className="text-xl font-bold text-primary">
            {formatPrice(course.price)}
          </span>

          <Link
            to={`/course/${course.id}`}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-primary-dark"
          >
            View Course
            <i className="fa-solid fa-arrow-right ml-1"></i>
          </Link>

        </div>
      </div>
    </article>
  );
}

export default CourseCard;
