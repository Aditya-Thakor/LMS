import {Alert,  DSidebar, EmptyState, StatCard, CourseCard} from "@/components/dashboard/dInput";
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
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-600/70 focus:border-primary focus:ring-2 focus:ring-primary/10";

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
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={<i className={`fa-solid ${item.icon}`} />}
          />
        ))}
      </div>
    );
  };

  const renderCourseList = (list) => {
    if (list.length === 0) {
      return (
        <EmptyState message="No courses found.">
          <button type="button" onClick={openCreateForm} className="mt-4 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white">
            Create Course
          </button>
        </EmptyState>
      );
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
        <p className="text-sm font-semibold tracking-wider text-primary">
          OVERVIEW
        </p>

        <h1 className="mt-2 text-3xl font-bold text-black">
          Welcome back, {instructorName}!
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Manage your courses and teaching activity.
        </p>
      </div>

      {renderStatistics()}

      <div className="rounded-2xl border border-gray-200 bg-white mb-8 flex flex-wrap items-center justify-between gap-5 p-6">
        <div>
          <h2 className="text-xl font-bold text-black">
            Create Your Course
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Share your knowledge with TUPIQ students.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary"
        >
          <i className="fa-solid fa-plus mr-2" />
          Create New Course
        </button>
      </div>

      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-black">
          Recent Courses
        </h2>

        <button
          type="button"
          onClick={() => setActiveTab("My Courses")}
          className="text-sm font-semibold text-primary hover:underline"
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
          <h1 className="text-3xl font-bold text-black">
            My Courses
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Manage all your created courses.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-primary"
        >
          <i className="fa-solid fa-plus mr-2" />
          Create Course
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />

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
        <p className="text-sm font-semibold tracking-wider text-primary">
          COURSE MANAGEMENT
        </p>

        <h1 className="mt-2 text-3xl font-bold text-black">
          {editingId !== null ? "Edit Course" : "Create New Course"}
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          Fill in the details to manage your course.
        </p>
      </div>

      <form
        onSubmit={saveCourse}
        className="rounded-2xl border border-gray-200 bg-white max-w-4xl p-5 md:p-8"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-black">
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
            <label className="mb-2 block text-sm font-semibold text-black">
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
            <label className="mb-2 block text-sm font-semibold text-black">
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
                className="mt-4 h-36 w-56 rounded-lg border border-gray-200 object-cover"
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
            <label className="mb-2 block text-sm font-semibold text-black">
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
            <label className="mb-2 block text-sm font-semibold text-black">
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
            <label className="mb-2 block text-sm font-semibold text-black">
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

            <p className="mt-1 text-xs text-gray-600">
              Enter 0 for a free course.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-gray-200 pt-6">
          <button
            type="submit"
            className="rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary"
          >
            <i className="fa-solid fa-floppy-disk mr-2" />
            {editingId !== null ? "Update Course" : "Save as Draft"}
          </button>

          <button
            type="button"
            onClick={publishFromForm}
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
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
            className="rounded-lg border border-gray-200 px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-gray-200 bg-white/95 px-5 md:px-8">
        <Link
          to="/"
          aria-label="TUPIQ home"
          className="flex shrink-0 items-center"
        >
          <img
            src={courseImages.logo}
            alt="TUPIQ Logo"
            className="h-15 w-auto max-w-[180px] object-contain transition-transform"
          />
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium text-gray-600 sm:block">
            Instructor Panel
          </span>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black font-bold text-primary">
            {instructorInitial}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-black">
              {instructorName}
            </p>

            <p className="text-xs text-gray-600">
              Course Manager
            </p>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-80px)]">
        <DSidebar
          title="Instructor"
          icon="fa-chalkboard-user"
          items={menuItems}
          activeTab={activeTab}
          onSelect={handleMenuClick}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onLogout={handleLogout}
          offset="md:top-20 md:h-[calc(100vh-80px)]"
        />

        <main className="min-w-0 flex-1 p-5 md:p-8">
          <button
            type="button"
            className="mb-5 flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars" />
            Menu
          </button>

          <Alert message={message} type={messageType} onClose={() => setMessage("")} />

          {activeTab === "Dashboard" && renderDashboard()}
          {activeTab === "My Courses" && renderMyCourses()}
          {activeTab === "Create Course" && renderCreateCourse()}
        </main>
      </div>
    </div>
  );
}


