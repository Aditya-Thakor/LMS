import { Link } from "react-router-dom";

function CourseCard({ course }) {
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(course.price);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#DCE7E1] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#65BFA8] hover:shadow-xl hover:shadow-[#102A2A]/10">

      <div className="relative overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full border border-[#65BFA8]/40 bg-white/95 px-3 py-1 text-xs font-semibold text-[#247D68] shadow-sm backdrop-blur-sm">
          {course.category}
        </span>
      </div>

      <div className="p-5">

        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-[#647A72]">
            {course.level}
          </span>

          <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <i className="fa-solid fa-star"></i>
            {course.rating}
          </span>
        </div>

        <h3 className="mb-2 min-h-14 text-lg font-bold text-[#102A2A] transition-colors group-hover:text-[#247D68]">
          {course.title}
        </h3>

        <p className="mb-4 text-sm text-[#647A72]">
          By {course.instructor}
        </p>

        <div className="mb-5 flex flex-wrap gap-4 text-xs text-[#647A72]">
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-clock text-[#45A98F]"></i>
            {course.duration}
          </span>

          <span className="flex items-center gap-1">
            <i className="fa-solid fa-users text-[#45A98F]"></i>
            {course.students}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-[#DCE7E1] pt-4">

          <span className="text-xl font-bold text-[#247D68]">
            {formattedPrice}
          </span>

          <Link
            to={`/course/${course.id}`}
            className="rounded-lg bg-[#65BFA8] px-4 py-2 text-sm font-semibold text-[#102A2A] transition-all duration-300 hover:bg-[#45A98F] hover:shadow-lg hover:shadow-[#65BFA8]/20"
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
