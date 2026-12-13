export default function CourseCard({ course, onEdit, onDelete, onStatus }) {
  const isPublished = course.status === "Published";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden transition">
      {course.thumbnail ? (
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 items-center justify-center bg-primary/10">
          <i className="fa-solid fa-book-open text-5xl text-primary" />
        </div>
      )}

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {course.category || "General"}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
 isPublished
 ? "bg-primary/10 text-primary"
 : "bg-primary/10 text-primary"
 }`}
          >
            {course.status || "Draft"}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-1 text-lg font-bold text-black">
          {course.title}
        </h3>

        <p className="line-clamp-2 min-h-10 text-sm text-gray-600">
          {course.description}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-gray-600">
            {course.level || "Beginner"}
          </span>

          <span className="font-bold text-primary">
            {Number(course.price) === 0
              ? "Free"
              : `₹${course.price}`}
          </span>
        </div>

        <div className="mt-5 flex gap-2 border-t border-gray-200 pt-4">
          <button
            type="button"
            onClick={() => onEdit(course)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-primary py-2 text-sm font-semibold text-primary transition hover:bg-primary/10"
          >
            <i className="fa-solid fa-pen" />
            Edit
          </button>

          <button
            type="button"
            onClick={() =>
              onStatus(
                course.id,
                isPublished ? "Draft" : "Published"
              )
            }
            className="flex-1 rounded-lg bg-black py-2 text-sm font-semibold text-white transition hover:bg-primary"
          >
            {isPublished ? "Unpublish" : "Publish"}
          </button>

          <button
            type="button"
            onClick={() => onDelete(course.id)}
            title="Delete course"
            aria-label="Delete course"
            className="rounded-lg border border-red-200 px-3 text-red-500 transition hover:bg-red-50"
          >
            <i className="fa-solid fa-trash" />
          </button>
        </div>
      </div>
    </div>
  );
}
