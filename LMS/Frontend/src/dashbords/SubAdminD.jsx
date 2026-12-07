
import { courseImages } from "@/assets";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { iCourses } from "@/data/iCourses";

const initialForm = {
  title: "",
  description: "",
  thumbnail: "",
  category: "Web Development",
  price: "0",
  level: "Beginner",
};

const menuItems = [
  { name: "Dashboard", icon: "fa-grip" },
  { name: "My Courses", icon: "fa-book-open" },
  { name: "Create Course", icon: "fa-circle-plus" },
];

const inputClass =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-text-main outline-none transition placeholder:text-text-muted/70 focus:border-brand-mint focus:ring-2 focus:ring-brand-light";

export default function SubAdminD() {
  const { user, logout } = useAuth();

  const instructorName = user?.name || "Instructor";
  const instructorInitial = instructorName.charAt(0).toUpperCase();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [courses, setCourses] = useState(
    () => (Array.isArray(iCourses) ? iCourses : [])
  );
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const published = courses.filter(
    (course) => course.status === "Published"
  ).length;

  const drafts = courses.filter(
    (course) => course.status === "Draft"
  ).length;

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return courses.filter((course) =>
      `${course.title} ${course.category} ${course.status}`
        .toLowerCase()
        .includes(query)
    );
  }, [courses, search]);

  const notify = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({ ...initialForm });
    setEditingId(null);
  };

  const openCreateForm = () => {
    resetForm();
    setActiveTab("Create Course");
    setSidebarOpen(false);
    setMessage("");
  };

  const editCourse = (course) => {
    setForm({
      title: course.title || "",
      description: course.description || "",
      thumbnail: course.thumbnail || "",
      category: course.category || "Web Development",
      price: String(course.price ?? 0),
      level: course.level || "Beginner",
    });

    setEditingId(course.id);
    setActiveTab("Create Course");
    setSidebarOpen(false);
    setMessage("");
  };

  const validateForm = () => {
    if (!form.title.trim() || !form.description.trim()) {
      notify("Please enter course title and description.", "error");
      return false;
    }

    if (
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) < 0
    ) {
      notify("Please enter a valid course price.", "error");
      return false;
    }

    if (
      form.thumbnail.trim() &&
      !/^https?:\/\/.+/i.test(form.thumbnail.trim())
    ) {
      notify("Please enter a valid image URL.", "error");
      return false;
    }

    return true;
  };

  const getCourseData = (status) => ({
    title: form.title.trim(),
    description: form.description.trim(),
    thumbnail: form.thumbnail.trim(),
    category: form.category,
    price: Number(form.price),
    level: form.level,
    status,
  });

  const saveCourse = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const existingCourse = courses.find(
      (course) => course.id === editingId
    );

    const courseData = getCourseData(
      editingId !== null
        ? existingCourse?.status || "Draft"
        : "Draft"
    );

    if (editingId !== null) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingId
            ? { ...course, ...courseData }
            : course
        )
      );

      notify("Course updated successfully!");
    } else {
      setCourses((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...courseData,
        },
      ]);

      notify("Course saved as draft successfully!");
    }

    resetForm();
    setActiveTab("My Courses");
  };

  const publishFromForm = () => {
    if (!validateForm()) return;

    const courseData = getCourseData("Published");

    if (editingId !== null) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingId
            ? { ...course, ...courseData }
            : course
        )
      );
    } else {
      setCourses((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...courseData,
        },
      ]);
    }

    resetForm();
    setActiveTab("My Courses");
    notify("Course published successfully!");
  };

  const changeStatus = (id, status) => {
    setCourses((previous) =>
      previous.map((course) =>
        course.id === id
          ? { ...course, status }
          : course
      )
    );

    notify(`Course ${status.toLowerCase()} successfully!`);
  };

  const deleteCourse = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    setCourses((previous) =>
      previous.filter((course) => course.id !== id)
    );

    if (editingId === id) {
      resetForm();
      setActiveTab("My Courses");
    }

    notify("Course deleted successfully!");
  };

  const handleMenuClick = (name) => {
    if (name !== "Create Course") {
      resetForm();
    }

    setActiveTab(name);
    setSidebarOpen(false);
    setMessage("");
  };

  const handleLogout = () => {
    logout();
  };

  const renderStatistics = () => {
    const stats = [
      {
        title: "Total Courses",
        value: courses.length,
        icon: "fa-book-open",
      },
      {
        title: "Published",
        value: published,
        icon: "fa-circle-check",
      },
      {
        title: "Draft Courses",
        value: drafts,
        icon: "fa-file-pen",
      },
      {
        title: "Total Students",
        value: "0",
        icon: "fa-users",
      },
    ];

    return (
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="theme-card flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-xl text-brand-primary">
              <i className={`fa-solid ${item.icon}`} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-text-main">
                {item.value}
              </h2>

              <p className="text-sm text-text-muted">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderCourseList = (list) => {
    if (list.length === 0) {
      return <EmptyCourses onCreate={openCreateForm} />;
    }

    return (
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onEdit={editCourse}
            onDelete={deleteCourse}
            onStatus={changeStatus}
          />
        ))}
      </div>
    );
  };

  const renderDashboard = () => (
    <>
      <div className="mb-8">
        <p className="text-sm font-semibold tracking-wider text-brand-hover">
          OVERVIEW
        </p>

        <h1 className="mt-2 text-3xl font-bold text-text-main">
          Welcome back, {instructorName}!
        </h1>

        <p className="mt-2 text-sm text-text-muted">
          Manage your courses and teaching activity.
        </p>
      </div>

      {renderStatistics()}

      <div className="theme-card mb-8 flex flex-wrap items-center justify-between gap-5 p-6">
        <div>
          <h2 className="text-xl font-bold text-text-main">
            Create Your Course
          </h2>

          <p className="mt-2 text-sm text-text-muted">
            Share your knowledge with LearnHub students.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-brand-dark px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary"
        >
          <i className="fa-solid fa-plus mr-2" />
          Create New Course
        </button>
      </div>

      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-text-main">
          Recent Courses
        </h2>

        <button
          type="button"
          onClick={() => setActiveTab("My Courses")}
          className="text-sm font-semibold text-brand-hover hover:underline"
        >
          View All
          <i className="fa-solid fa-arrow-right ml-2" />
        </button>
      </div>

      {renderCourseList(courses.slice(0, 3))}
    </>
  );

  const renderMyCourses = () => (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-main">
            My Courses
          </h1>

          <p className="mt-2 text-sm text-text-muted">
            Manage all your created courses.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-brand-dark px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary"
        >
          <i className="fa-solid fa-plus mr-2" />
          Create Course
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search your courses..."
          className={`${inputClass} pl-11`}
        />
      </div>

      {renderCourseList(filteredCourses)}
    </>
  );

  const renderCreateCourse = () => (
    <>
      <div className="mb-7">
        <p className="text-sm font-semibold tracking-wider text-brand-hover">
          COURSE MANAGEMENT
        </p>

        <h1 className="mt-2 text-3xl font-bold text-text-main">
          {editingId !== null ? "Edit Course" : "Create New Course"}
        </h1>

        <p className="mt-2 text-sm text-text-muted">
          Fill in the details to manage your course.
        </p>
      </div>

      <form
        onSubmit={saveCourse}
        className="theme-card max-w-4xl p-5 shadow-sm md:p-8"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-text-main">
              Course Title *
            </label>

            <input
              name="title"
              value={form.title}
              onChange={updateField}
              required
              maxLength={100}
              placeholder="Enter course title"
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-text-main">
              Course Description *
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              required
              maxLength={1000}
              rows={5}
              placeholder="Describe what students will learn..."
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-text-main">
              Thumbnail Image URL
            </label>

            <input
              name="thumbnail"
              type="url"
              value={form.thumbnail}
              onChange={updateField}
              placeholder="https://example.com/course-image.jpg"
              className={inputClass}
            />

            {form.thumbnail && (
              <img
                src={form.thumbnail}
                alt="Course preview"
                className="mt-4 h-36 w-56 rounded-lg border border-border object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                onLoad={(event) => {
                  event.currentTarget.style.display = "block";
                }}
              />
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-text-main">
              Category *
            </label>

            <select
              name="category"
              value={form.category}
              onChange={updateField}
              className={inputClass}
            >
              <option>Web Development</option>
              <option>Programming</option>
              <option>Database</option>
              <option>UI/UX Design</option>
              <option>Digital Marketing</option>
              <option>AI & Machine Learning</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-text-main">
              Course Level *
            </label>

            <select
              name="level"
              value={form.level}
              onChange={updateField}
              className={inputClass}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-text-main">
              Course Price (₹) *
            </label>

            <input
              name="price"
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={updateField}
              required
              className={inputClass}
            />

            <p className="mt-1 text-xs text-text-muted">
              Enter 0 for a free course.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
          <button
            type="submit"
            className="rounded-lg bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary"
          >
            <i className="fa-solid fa-floppy-disk mr-2" />
            {editingId !== null ? "Update Course" : "Save as Draft"}
          </button>

          <button
            type="button"
            onClick={publishFromForm}
            className="rounded-lg bg-brand-mint px-6 py-3 text-sm font-semibold text-brand-dark transition hover:bg-brand-hover"
          >
            <i className="fa-solid fa-paper-plane mr-2" />
            Publish Course
          </button>

          <button
            type="button"
            onClick={() => {
              resetForm();
              setActiveTab("My Courses");
            }}
            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-text-main transition hover:bg-page"
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );

  return (
    <div className="min-h-screen bg-page">
      <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-border bg-white/95 px-5 shadow-sm backdrop-blur md:px-8">
        <Link
          to="/"
          aria-label="LearnHub home"
          className="flex shrink-0 items-center"
        >
          <img
            src={courseImages.logo}
            alt="LearnHub Logo"
            className="h-15 w-auto max-w-[180px] object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium text-text-muted sm:block">
            Instructor Panel
          </span>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark font-bold text-brand-mint">
            {instructorInitial}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-text-main">
              {instructorName}
            </p>

            <p className="text-xs text-text-muted">
              Course Manager
            </p>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-80px)]">
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 md:hidden"
          />
        )}

        <aside
          className={`fixed bottom-0 left-0 top-20 z-40 flex w-[270px] flex-col bg-brand-dark p-6 text-white transition-transform duration-300 md:sticky md:top-20 md:z-10 md:min-h-[calc(100vh-80px)] ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-brand-mint">
                <i className="fa-solid fa-chalkboard-user text-xl" />
              </div>

              <div>
                <h2 className="font-bold">Instructor</h2>

                <p className="text-xs text-white/60">
                  Management Panel
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="text-white md:hidden"
              aria-label="Close menu"
            >
              <i className="fa-solid fa-xmark text-xl" />
            </button>
          </div>

          <p className="mb-4 text-xs font-bold tracking-widest text-white/40">
            INSTRUCTOR MENU
          </p>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => handleMenuClick(item.name)}
                aria-current={activeTab === item.name ? "page" : undefined}
                className={`flex w-full items-center gap-4 rounded-xl px-5 py-4 text-left text-sm font-semibold transition ${
                  activeTab === item.name
                    ? "bg-brand-mint text-brand-dark"
                    : "text-white/75 hover:bg-brand-primary hover:text-white"
                }`}
              >
                <i className={`fa-solid ${item.icon} w-5`} />
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-3 text-xs font-bold tracking-widest text-white/40">
              ACCOUNT
            </p>

            <Link
              to="/"
              className="flex items-center gap-4 rounded-xl px-5 py-3 text-sm text-white/75 transition hover:bg-brand-primary hover:text-white"
            >
              <i className="fa-solid fa-house w-5" />
              View Site
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-4 rounded-xl px-5 py-3 text-left text-sm text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
            >
              <i className="fa-solid fa-right-from-bracket w-5" />
              Logout
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-5 md:p-8">
          <button
            type="button"
            className="mb-5 flex items-center gap-2 rounded-lg bg-brand-dark px-4 py-2.5 text-sm font-semibold text-white md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars" />
            Menu
          </button>

          {message && (
            <div
              role="status"
              className={`mb-6 flex items-center justify-between gap-3 rounded-xl border p-4 text-sm font-medium ${
                messageType === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-brand-mint bg-brand-light text-brand-dark"
              }`}
            >
              <span className="flex items-center gap-3">
                <i
                  className={`fa-solid ${
                    messageType === "error"
                      ? "fa-circle-exclamation"
                      : "fa-circle-check"
                  }`}
                />
                {message}
              </span>

              <button
                type="button"
                onClick={() => setMessage("")}
                aria-label="Close message"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          )}

          {activeTab === "Dashboard" && renderDashboard()}
          {activeTab === "My Courses" && renderMyCourses()}
          {activeTab === "Create Course" && renderCreateCourse()}
        </main>
      </div>
    </div>
  );
}

function EmptyCourses({ onCreate }) {
  return (
    <div className="theme-card px-5 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-2xl text-brand-primary">
        <i className="fa-solid fa-book-open" />
      </div>

      <h2 className="mt-5 text-xl font-bold text-text-main">
        No courses found
      </h2>

      <p className="mt-2 text-sm text-text-muted">
        Create your first course to get started.
      </p>

      <button
        type="button"
        onClick={onCreate}
        className="mt-5 rounded-lg bg-brand-dark px-5 py-3 text-sm font-semibold text-white hover:bg-brand-primary"
      >
        <i className="fa-solid fa-plus mr-2" />
        Create Course
      </button>
    </div>
  );
}

function CourseCard({ course, onEdit, onDelete, onStatus }) {
  const isPublished = course.status === "Published";

  return (
    <div className="theme-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {course.thumbnail ? (
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-44 w-full object-cover"
        />
      ) : (
        <div className="flex h-44 items-center justify-center bg-brand-light">
          <i className="fa-solid fa-book-open text-5xl text-brand-primary" />
        </div>
      )}

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-primary">
            {course.category || "General"}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isPublished
                ? "bg-brand-light text-brand-primary"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {course.status || "Draft"}
          </span>
        </div>

        <h3 className="mb-2 line-clamp-1 text-lg font-bold text-text-main">
          {course.title}
        </h3>

        <p className="line-clamp-2 min-h-10 text-sm text-text-muted">
          {course.description}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-text-muted">
            {course.level || "Beginner"}
          </span>

          <span className="font-bold text-brand-primary">
            {Number(course.price) === 0
              ? "Free"
              : `₹${course.price}`}
          </span>
        </div>

        <div className="mt-5 flex gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onEdit(course)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-brand-primary py-2 text-sm font-semibold text-brand-primary transition hover:bg-brand-light"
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
            className="flex-1 rounded-lg bg-brand-dark py-2 text-sm font-semibold text-white transition hover:bg-brand-primary"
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
