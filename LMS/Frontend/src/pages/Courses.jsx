
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

const categories = [
  "All",
  "Web Development",
  "Programming",
  "Design",
  "Marketing",
];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  // Sync filters when URL changes (back/forward navigation)
  useEffect(() => {
    setSearch(searchParams.get("search") || "");

    const urlCategory = searchParams.get("category") || "All";

    setCategory(
      categories.includes(urlCategory) ? urlCategory : "All"
    );
  }, [searchParams]);

  // Update URL with current filters
  const updateFilters = (newSearch, newCategory) => {
    const params = {};

    if (newSearch.trim()) {
      params.search = newSearch.trim();
    }

    if (newCategory !== "All") {
      params.category = newCategory;
    }

    setSearchParams(params);
  };

  // Search and category filtering
  const filteredCourses = courses.filter((course) => {
  const searchTerm = search.toLowerCase().trim();

  const matchesSearch =
    course.title.toLowerCase().includes(searchTerm) ||
    course.instructor.toLowerCase().includes(searchTerm) ||
    course.category.toLowerCase().includes(searchTerm) ||
    course.description.toLowerCase().includes(searchTerm);

  const matchesCategory =
    category === "All" || course.category === category;

  return matchesSearch && matchesCategory;
});

  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
    updateFilters(search, selectedCategory);
  };

  const handleClearFilters = () => {
    setSearch("");
    setCategory("All");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-[#F5F7F2] px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-bold tracking-wider text-[#247D68]">
            EXPLORE OUR COURSES
          </p>

          <h1 className="mb-4 text-3xl font-bold text-[#102A2A] sm:text-4xl">
            Discover Your Next Course
          </h1>

          <p className="max-w-2xl leading-relaxed text-[#647A72]">
            Learn new skills, improve your knowledge and achieve
            your career goals with our expert-led courses.
          </p>
        </div>

        {/* Search Form */}
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            updateFilters(search, category);
          }}
          className="flex h-14 w-full max-w-2xl overflow-hidden rounded-xl border border-[#DCE7E1] bg-white shadow-sm transition focus-within:border-[#65BFA8] focus-within:ring-2 focus-within:ring-[#65BFA8]/20"
        >
          <span
            className="flex items-center pl-4 text-[#647A72]"
            aria-hidden="true"
          >
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses or instructors..."
            aria-label="Search courses"
            className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#102A2A] outline-none placeholder:text-[#94A39C]"
          />

          <button
            type="submit"
            className="bg-[#65BFA8] px-6 font-semibold text-[#102A2A] transition hover:bg-[#45A98F]"
          >
            Search
          </button>
        </form>

        {/* Category Filters */}
        <div className="mb-9 mt-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleCategoryChange(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                category === item
                  ? "border-[#102A2A] bg-[#102A2A] text-white shadow-md"
                  : "border-[#DCE7E1] bg-white text-[#647A72] hover:border-[#65BFA8] hover:text-[#247D68]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Course Count */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[#102A2A]">
            {category === "All" ? "All Courses" : category}
          </h2>

          <p className="text-sm font-medium text-[#647A72]">
            Showing {filteredCourses.length} courses
          </p>
        </div>

        {/* Course List */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-[#DCE7E1] bg-white px-5 py-20 text-center shadow-sm">
            <div className="mb-4 text-4xl text-[#65BFA8]">
              <i className="fa-solid fa-book-open"></i>
            </div>

            <h3 className="text-xl font-bold text-[#102A2A]">
              No courses found
            </h3>

            <p className="mt-2 text-[#647A72]">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 rounded-lg bg-[#65BFA8] px-6 py-3 font-semibold text-[#102A2A] transition hover:bg-[#45A98F]"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
