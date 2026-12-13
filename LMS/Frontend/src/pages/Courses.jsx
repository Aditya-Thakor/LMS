import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/data/courses";

const categories = [
  "All",
  ...new Set(courses.map((course) => course.category)),
];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  useEffect(() => {
    setSearch(searchParams.get("search") || "");

    const urlCategory = searchParams.get("category") || "All";

    setCategory(
      categories.includes(urlCategory) ? urlCategory : "All"
    );
  }, [searchParams]);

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
    <main className="min-h-screen bg-white px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <p className="mb-2 text-sm font-bold tracking-wider text-primary">
            EXPLORE OUR COURSES
          </p>

          <h1 className="mb-4 text-3xl font-bold text-black sm:text-4xl">
            Discover Your Next Course
          </h1>

          <p className="max-w-2xl leading-relaxed text-gray-600">
            Learn new skills, improve your knowledge and achieve
            your career goals with our expert-led courses.
          </p>
        </div>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            updateFilters(search, category);
          }}
          className="flex h-14 w-full max-w-2xl overflow-hidden rounded-xl border border-gray-200 bg-white transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
        >
          <span
            className="flex items-center pl-4 text-gray-600"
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
            className="min-w-0 flex-1 bg-transparent px-3 text-sm text-black outline-none placeholder:text-gray-400"
          />

          <button
            type="submit"
            className="bg-primary px-6 font-semibold text-white transition hover:bg-primary-dark"
          >
            Search
          </button>
        </form>

        <div className="mb-9 mt-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleCategoryChange(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
 category === item
 ? "border-black bg-black text-white"
 : "border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary"
 }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-black">
            {category === "All" ? "All Courses" : category}
          </h2>

          <p className="text-sm font-medium text-gray-600">
            Showing {filteredCourses.length} courses
          </p>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-gray-200 bg-white px-5 py-20 text-center">
            <div className="mb-4 text-4xl text-primary">
              <i className="fa-solid fa-book-open"></i>
            </div>

            <h3 className="text-xl font-bold text-black">
              No courses found
            </h3>

            <p className="mt-2 text-gray-600">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-dark"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </main>
  );
}
