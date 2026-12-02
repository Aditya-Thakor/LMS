import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#202b3b] transition duration-300 hover:-translate-y-1 hover:border-[#f00046]/50 hover:shadow-2xl hover:shadow-black/30">
      <div className="relative overflow-hidden">
        <img src={course.image} alt={course.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-[#f00046] px-3 py-1 text-xs font-semibold text-white">{course.category}</span>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-gray-400">{course.level}</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-amber-400"><i className="fa-solid fa-star" />{course.rating}</span>
        </div>
        <h3 className="mb-2 min-h-14 text-lg font-bold text-white">{course.title}</h3>
        <p className="mb-4 text-sm text-gray-400">By {course.instructor}</p>
        <div className="mb-5 flex gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1"><i className="fa-solid fa-clock" />{course.duration}</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-users" />{course.students}</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xl font-bold text-[#ff315f]">₹{course.price}</span>
          <Link to={`/course/${course.id}`} className="rounded-lg bg-[#f00046] px-4 py-2 text-sm font-semibold text-white hover:bg-[#cf003d]">View Course <i className="fa-solid fa-arrow-right ml-1" /></Link>
        </div>
      </div>
    </article>
  );
}
