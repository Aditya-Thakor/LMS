
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { iCourses } from "@/data/iCourses";

const iForm = {
  title: "",
  description: "",
  thumbnail: "",
  category: "Web Development",
  price: "0",
  level: "Beginner",
};
const menuItems = [
  { name: "Dashboard", icon: "fa-solid fa-grip" },
  { name: "My Courses", icon: "fa-solid fa-book-open" },
  { name: "Create Course", icon: "fa-solid fa-plus-circle" },
];
export default function subAdminD() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [courses, setCourses] = useState(iCourses);
  const [form, setForm] = useState(iForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [message, setMessage] = useState("");

  const published = courses.filter(
    (course) => course.status === "Published"
  ).length;

  const drafts = courses.filter(
    (course) => course.status === "Draft"
  ).length;

  const filteredCourses = useMemo(
    () =>
      courses.filter((course) =>
        `${course.title} ${course.category}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [courses, search]
  );

  const notify = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3000);
  };

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(iForm);
    setEditingId(null);
  };

  const openCreateForm = () => {
    resetForm();
    setActiveTab("Create Course");
  };

  const editCourse = (course) => {
    setForm({
      title: course.title,
      description: course.description,
      thumbnail: course.thumbnail || "",
      category: course.category,
      price: String(course.price),
      level: course.level,
    });

    setEditingId(course.id);
    setActiveTab("Create Course");
  };

  const saveCourse = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      notify("Please enter course title and description.");
      return;
    }

    if (!Number.isFinite(Number(form.price)) || Number(form.price) < 0) {
      notify("Please enter a valid course price.");
      return;
    }

    const courseData = {
      ...form,
      price: Number(form.price),
    };

    if (editingId) {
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
          status: "Draft",
        },
      ]);
      notify("Course created successfully!");
    }

    resetForm();
    setActiveTab("My Courses");
  };

  const changeStatus = (id, status) => {
    setCourses((previous) =>
      previous.map((course) =>
        course.id === id ? { ...course, status } : course
      )
    );

    notify(`Course ${status.toLowerCase()} successfully!`);
  };

  const deleteCourse = (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    setCourses((previous) =>
      previous.filter((course) => course.id !== id)
    );

    notify("Course deleted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50">

     
      <header className="h-[72px] bg-white border-b flex items-center justify-between px-5 md:px-8">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-purple-600 text-white p-2.5 rounded-xl">
            <i className="fa-solid fa-graduation-cap text-xl" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Learn<span className="text-purple-600">Hub</span>
          </h1>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-gray-600">
            Instructor Panel
          </span>

          <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold">
            I
          </div>

          <span className="font-medium">Instructor</span>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-72px)]">

        {sidebarOpen && (
          <button
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 z-30 md:hidden"
          />
        )}

        <aside
          className={`fixed md:static top-0 left-0 z-40 md:z-0 w-[270px] bg-[#151f2e] text-white min-h-screen md:min-h-full p-6 flex flex-col transition-transform ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }`}
        >

          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="bg-purple-600 p-3 rounded-xl">
                <i className="fa-solid fa-chalkboard-user text-xl" />
              </div>
              <h2 className="text-xl font-bold">Instructor</h2>
            </div>

            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <i className="fa-solid fa-xmark text-xl" />
            </button>
          </div>

          <p className="text-gray-500 text-xs font-bold tracking-widest mb-4">
            INSTRUCTOR MENU
          </p>

          <nav className="space-y-2 flex-1">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setSidebarOpen(false);
                  if (item.name !== "Create Course") resetForm();
                }}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition ${
                  activeTab === item.name
                    ? "bg-[#5b1028] text-white"
                    : "text-gray-300 hover:bg-[#292a2d]"
                }`}
              >
                <i className={`${item.icon} w-5`} />
                {item.name}
              </button>
            ))}
          </nav>

          <p className="text-gray-500 text-xs font-bold tracking-widest mb-3">
            ACCOUNT
          </p>

          <Link
            to="/"
            className="flex items-center gap-4 px-5 py-4 text-gray-300 hover:text-white"
          >
            <i className="fa-solid fa-house w-5" />
            View Site
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-4 px-5 py-4 text-red-500 hover:text-red-400"
          >
            <i className="fa-solid fa-right-from-bracket w-5" />
            Logout
          </Link>
        </aside>

        <main className="flex-1 min-w-0 p-5 md:p-8">

          <button
            className="md:hidden mb-5 bg-[#151f2e] text-white px-4 py-2 rounded-lg"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars mr-2" />
            Menu
          </button>

          {message && (
            <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-lg mb-5">
              <i className="fa-solid fa-circle-check mr-2" />
              {message}
            </div>
          )}

          {activeTab === "Dashboard" && (
            <>
              <div className="mb-7">
                <h1 className="text-3xl font-bold text-gray-900">
                  Instructor Dashboard
                </h1>
                <p className="text-gray-500 mt-2">
                  Manage your courses and teaching activity.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                {[
                  {
                    title: "Total Courses",
                    value: courses.length,
                    icon: "fa-book-open",
                    color: "blue",
                  },
                  {
                    title: "Published",
                    value: published,
                    icon: "fa-circle-check",
                    color: "green",
                  },
                  {
                    title: "Draft Courses",
                    value: drafts,
                    icon: "fa-file-pen",
                    color: "orange",
                  },
                  {
                    title: "Total Students",
                    value: "0",
                    icon: "fa-users",
                    color: "purple",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border rounded-xl p-5 flex items-center gap-4 hover:shadow-md transition"
                  >
                    <div className={`p-4 rounded-xl ${
                      item.color === "blue"
                        ? "bg-blue-100 text-blue-600"
                        : item.color === "green"
                        ? "bg-green-100 text-green-600"
                        : item.color === "orange"
                        ? "bg-orange-100 text-orange-600"
                        : "bg-purple-100 text-purple-600"
                    }`}>
                      <i className={`fa-solid ${item.icon} text-xl`} />
                    </div>

                    <div>
                      <h2 className="text-3xl font-bold">
                        {item.value}
                      </h2>
                      <p className="text-gray-500 text-sm">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border rounded-xl p-6 mb-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      Create Your Course
                    </h2>
                    <p className="text-gray-500 mt-1">
                      Start sharing your knowledge with students.
                    </p>
                  </div>

                  <button
                    onClick={openCreateForm}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg"
                  >
                    <i className="fa-solid fa-plus mr-2" />
                    Create New Course
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold">Recent Courses</h2>

                <button
                  onClick={() => setActiveTab("My Courses")}
                  className="text-purple-600 hover:underline"
                >
                  View All →
                </button>
              </div>

              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {courses.slice(0, 3).map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onEdit={editCourse}
                    onDelete={deleteCourse}
                    onStatus={changeStatus}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === "My Courses" && (
            <>
              <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
                <div>
                  <h1 className="text-3xl font-bold">
                    My Courses
                  </h1>
                  <p className="text-gray-500 mt-2">
                    Manage all your created courses.
                  </p>
                </div>

                <button
                  onClick={openCreateForm}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-lg"
                >
                  <i className="fa-solid fa-plus mr-2" />
                  Create Course
                </button>
              </div>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your courses..."
                className="w-full md:w-96 border rounded-lg p-3 mb-6 outline-none focus:ring-2 focus:ring-purple-500"
              />

              {filteredCourses.length === 0 ? (
                <div className="bg-white border rounded-xl p-10 text-center">
                  <i className="fa-solid fa-book-open text-4xl text-gray-300 mb-4" />
                  <h2 className="font-bold text-xl">
                    No courses found
                  </h2>
                  <p className="text-gray-500 mt-2">
                    Create your first course to get started.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onEdit={editCourse}
                      onDelete={deleteCourse}
                      onStatus={changeStatus}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "Create Course" && (
            <>
              <div className="mb-7">
                <h1 className="text-3xl font-bold">
                  {editingId ? "Edit Course" : "Create New Course"}
                </h1>
                <p className="text-gray-500 mt-2">
                  Fill in the details to create your course.
                </p>
              </div>

              <form
                onSubmit={saveCourse}
                className="bg-white border rounded-xl p-5 md:p-8 max-w-4xl shadow-sm"
              >
                <div className="grid md:grid-cols-2 gap-5">

                  <div className="md:col-span-2">
                    <label className="block font-semibold mb-2">
                      Course Title *
                    </label>
                    <input
                      name="title"
                      value={form.title}
                      onChange={updateField}
                      required
                      placeholder="Enter course title"
                      className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-semibold mb-2">
                      Course Description *
                    </label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={updateField}
                      required
                      rows="5"
                      placeholder="Describe what students will learn..."
                      className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block font-semibold mb-2">
                      Thumbnail Image URL
                    </label>
                    <input
                      name="thumbnail"
                      type="url"
                      value={form.thumbnail}
                      onChange={updateField}
                      placeholder="https://example.com/course-image.jpg"
                      className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500"
                    />

                    {form.thumbnail && (
                      <img
                        src={form.thumbnail}
                        alt="Course preview"
                        className="mt-3 w-48 h-28 object-cover rounded-lg border"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={updateField}
                      className="w-full border rounded-lg p-3 bg-white"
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
                    <label className="block font-semibold mb-2">
                      Course Level *
                    </label>
                    <select
                      name="level"
                      value={form.level}
                      onChange={updateField}
                      className="w-full border rounded-lg p-3 bg-white"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">
                      Course Price (₹) *
                    </label>
                    <input
                      name="price"
                      type="number"
                      min="0"
                      value={form.price}
                      onChange={updateField}
                      required
                      className="w-full border rounded-lg p-3"
                    />
                    <p className="text-gray-400 text-xs mt-1">
                      Enter 0 for a free course.
                    </p>
                  </div>

                </div>

                <div className="flex flex-wrap gap-3 mt-8 pt-5 border-t">
                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold"
                  >
                    <i className="fa-solid fa-save mr-2" />
                    {editingId ? "Update Course" : "Save as Draft"}
                  </button>

                  <button
                    type="button"
                    onClick={() => changeStatusForForm()}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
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
                    className="border border-gray-300 px-6 py-3 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </>
          )}
        </main>
      </div>
    </div>
  );

  function changeStatusForForm() {
    if (!form.title.trim() || !form.description.trim()) {
      notify("Please enter course title and description.");
      return;
    }

    if (!Number.isFinite(Number(form.price)) || Number(form.price) < 0) {
      notify("Please enter a valid course price.");
      return;
    }

    const courseData = {
      ...form,
      price: Number(form.price),
      status: "Published",
    };

    if (editingId) {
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
        { id: Date.now(), ...courseData },
      ]);
    }

    resetForm();
    setActiveTab("My Courses");
    notify("Course published successfully!");
  }
}

function CourseCard({ course, onEdit, onDelete, onStatus }) {
  return (
    <div className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition">

      {course.thumbnail ? (
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-44 object-cover"
        />
      ) : (
        <div className="h-44 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
          <i className="fa-solid fa-book-open text-5xl text-purple-500" />
        </div>
      )}

      <div className="p-5">
        <div className="flex justify-between items-center gap-2 mb-3">
          <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
            {course.category}
          </span>

          <span
            className={`text-xs px-3 py-1 rounded-full ${
              course.status === "Published"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {course.status}
          </span>
        </div>

        <h3 className="text-lg font-bold mb-2">
          {course.title}
        </h3>

        <p className="text-sm text-gray-500 line-clamp-2">
          {course.description}
        </p>

        <div className="flex justify-between items-center mt-4 text-sm">
          <span className="text-gray-500">{course.level}</span>
          <span className="font-bold text-purple-600">
            {Number(course.price) === 0 ? "Free" : `₹${course.price}`}
          </span>
        </div>

        <div className="flex gap-2 border-t mt-4 pt-4">
          <button
            onClick={() => onEdit(course)}
            className="flex-1 border border-purple-600 text-purple-600 py-2 rounded-lg hover:bg-purple-50"
          >
            <i className="fa-solid fa-pen mr-1" />
            Edit
          </button>

          <button
            onClick={() =>
              onStatus(
                course.id,
                course.status === "Published" ? "Draft" : "Published"
              )
            }
            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
          >
            {course.status === "Published" ? "Unpublish" : "Publish"}
          </button>

          <button
            onClick={() => onDelete(course.id)}
            className="px-3 border border-red-200 text-red-500 rounded-lg hover:bg-red-50"
            title="Delete course"
          >
            <i className="fa-solid fa-trash" />
          </button>
        </div>
      </div>
    </div>
  );
}
