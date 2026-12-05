
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { courseImages } from "@/assets";
import { iCourses } from "@/data/iCourses";

const initialUsers = [
  { id: 1, name: "Trupti", email: "admin@lms.com", role: "Admin" },
  { id: 2, name: "Jane Smith", email: "jane@lms.com", role: "Instructor" },
  { id: 3, name: "Bob Johnson", email: "bob@lms.com", role: "Instructor" },
  { id: 4, name: "Rahul Patel", email: "rahul@gmail.com", role: "Student" },
  { id: 5, name: "Priya Shah", email: "priya@gmail.com", role: "Student" },
];

const initialCategories = [
  "Web Development",
  "Programming",
  "Database",
  "Design",
];

const initialCoupons = [
  { id: 1, code: "WELCOME20", discount: 20 },
  { id: 2, code: "LEARN10", discount: 10 },
];

const menuItems = [
  { name: "Dashboard", icon: "fa-solid fa-grip" },
  { name: "Courses", icon: "fa-solid fa-book-open" },
  { name: "Users", icon: "fa-solid fa-users" },
  { name: "Categories", icon: "fa-solid fa-tags" },
  { name: "Coupons", icon: "fa-solid fa-ticket" },
];

const registrations = [
  { name: "Trupti", email: "admin@lms.com", role: "Admin", initial: "T" },
  { name: "Jane Smith", email: "jane@lms.com", role: "Instructor", initial: "J" },
  { name: "Bob Johnson", email: "bob@lms.com", role: "Instructor", initial: "B" },
];

function AdminNavbar({ search, setSearch, onSearch, user }) {
  const adminName = user?.name || "Admin";

  return (
    <header className="sticky top-0 z-20 flex min-h-[72px] flex-wrap items-center justify-between gap-4 border-b border-border bg-white px-5 py-3 shadow-sm md:px-8">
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

      <form
        onSubmit={onSearch}
        className="order-3 flex w-full max-w-md items-center rounded-xl border border-border bg-page px-3 md:order-none"
      >
        <i className="fa-solid fa-magnifying-glass text-text-muted" />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dashboard..."
          className="w-full bg-transparent px-3 py-2.5 text-sm outline-none"
        />

        <button
          type="submit"
          className="text-sm font-semibold text-brand-primary"
        >
          Search
        </button>
      </form>

      <div className="flex items-center gap-3 md:gap-5">
        <Link
          to="/courses"
          className="hidden text-sm font-medium text-text-main hover:text-brand-hover sm:block"
        >
          Courses
        </Link>

        <span className="hidden text-sm text-text-muted md:block">
          Admin Panel
        </span>

        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary font-semibold text-white">
            {adminName.charAt(0).toUpperCase()}
          </span>

          <span className="hidden max-w-[120px] truncate text-sm font-semibold text-text-main sm:block">
            {adminName}
          </span>
        </div>
      </div>
    </header>
  );
}

function AdminSidebar({
  activeTab,
  setActiveTab,
  sidebarOpen,
  setSidebarOpen,
  onLogout,
}) {
  return (
    <>
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-40 flex h-screen w-[270px] shrink-0 flex-col bg-brand-dark p-6 text-white transition-transform duration-300 md:sticky md:top-[72px] md:h-[calc(100vh-72px)] md:w-[250px] ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-mint p-3 text-brand-dark">
              <i className="fa-solid fa-shield-halved text-xl" />
            </div>

            <h2 className="text-2xl font-bold">Admin</h2>
          </div>

          <button
            type="button"
            className="text-xl md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>

        <p className="mb-4 ml-2 text-xs font-bold tracking-widest text-gray-400">
          MANAGEMENT
        </p>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setActiveTab(item.name);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3.5 text-left transition ${
                activeTab === item.name
                  ? "bg-brand-mint font-semibold text-brand-dark"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <i className={`${item.icon} w-5 text-center`} />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-8 border-t border-white/10 pt-5">
          <p className="mb-3 ml-2 text-xs font-bold tracking-widest text-gray-400">
            ACCOUNT
          </p>

          <Link
            to="/"
            className="flex items-center gap-4 rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            <i className="fa-solid fa-house w-5" />
            View Site
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-red-300 transition hover:bg-white/10 hover:text-red-200"
          >
            <i className="fa-solid fa-right-from-bracket w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

function StatCard({ item }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-brand-light text-brand-primary",
    orange: "bg-orange-100 text-orange-600",
    purple: "bg-purple-100 text-purple-600",
    yellow: "bg-amber-100 text-amber-600",
    red: "bg-red-100 text-red-600",
  };

  return (
    <div className="flex min-h-[115px] items-center gap-4 rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">
      <div className={`rounded-xl p-4 ${colors[item.color]}`}>
        <i className={`${item.icon} text-xl`} />
      </div>

      <div>
        <h3 className="text-2xl font-bold text-text-main">
          {item.value}
        </h3>

        <p className="text-sm text-text-muted">
          {item.title}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-7">
      <h1 className="text-2xl font-bold text-text-main md:text-3xl">
        {title}
      </h1>

      <p className="mt-1 text-sm text-text-muted">
        {subtitle}
      </p>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="rounded-xl border border-dashed border-border p-8 text-center text-text-muted">
      <i className="fa-solid fa-folder-open mb-3 text-3xl" />
      <p>{message}</p>
    </div>
  );
}

function PrimaryButton({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="rounded-lg bg-brand-primary px-5 py-2.5 font-semibold text-white transition hover:bg-brand-dark"
    >
      {children}
    </button>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Published: "bg-brand-light text-brand-primary",
    Pending: "bg-amber-100 text-amber-700",
    Rejected: "bg-red-100 text-red-700",
    Draft: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || styles.Draft
      }`}
    >
      {status || "Draft"}
    </span>
  );
}

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const adminName = user?.name || "Admin";

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [courses, setCourses] = useState(
    () => (Array.isArray(iCourses) ? iCourses : [])
  );

  const [users, setUsers] = useState(initialUsers);
  const [categories, setCategories] = useState(initialCategories);
  const [coupons, setCoupons] = useState(initialCoupons);

  const [courseFormOpen, setCourseFormOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState(null);

  const [courseForm, setCourseForm] = useState({
    title: "",
    instructor: "",
    category: "Web Development",
    price: "",
  });

  const [newCategory, setNewCategory] = useState("");
  const [newCoupon, setNewCoupon] = useState("");
  const [newDiscount, setNewDiscount] = useState("10");
  const [message, setMessage] = useState("");

  const notify = (text) => {
    setMessage(text);
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedSearch(search.trim().toLowerCase());
  };

  const matchesSearch = (value) =>
    String(value ?? "").toLowerCase().includes(appliedSearch);

  const filteredCourses = useMemo(
    () =>
      courses.filter((course) =>
        [
          course.title,
          course.instructor,
          course.category,
          course.status,
        ].some(matchesSearch)
      ),
    [courses, appliedSearch]
  );

  const filteredUsers = useMemo(
    () =>
      users.filter((item) =>
        [item.name, item.email, item.role].some(matchesSearch)
      ),
    [users, appliedSearch]
  );

  const filteredCategories = categories.filter(matchesSearch);

  const filteredCoupons = coupons.filter((coupon) =>
    matchesSearch(coupon.code)
  );

  const stats = [
    {
      title: "Students",
      value: users.filter((item) => item.role === "Student").length,
      icon: "fa-solid fa-user-graduate",
      color: "blue",
    },
    {
      title: "Instructors",
      value: users.filter((item) => item.role === "Instructor").length,
      icon: "fa-solid fa-chalkboard-teacher",
      color: "purple",
    },
    {
      title: "Courses",
      value: courses.length,
      icon: "fa-solid fa-book-open",
      color: "green",
    },
    {
      title: "Enrollments",
      value: "14",
      icon: "fa-solid fa-user-check",
      color: "orange",
    },
    {
      title: "Revenue",
      value: "₹19,488",
      icon: "fa-solid fa-indian-rupee-sign",
      color: "yellow",
    },
    {
      title: "Reviews",
      value: "14",
      icon: "fa-solid fa-star",
      color: "red",
    },
    {
      title: "Lessons",
      value: "145",
      icon: "fa-solid fa-circle-play",
      color: "blue",
    },
    {
      title: "Pending",
      value: courses.filter((course) => course.status === "Pending").length,
      icon: "fa-solid fa-hourglass",
      color: "orange",
    },
  ];

  const pendingCourses = courses.filter(
    (course) => course.status === "Pending"
  );

  const changeTab = (tab) => {
    setActiveTab(tab);
    setAppliedSearch("");
    setSearch("");
    setSidebarOpen(false);
    setCourseFormOpen(false);
  };

  const openAddCourse = () => {
    setEditingCourseId(null);

    setCourseForm({
      title: "",
      instructor: "",
      category: categories[0] || "",
      price: "",
    });

    setCourseFormOpen(true);
  };

  const openEditCourse = (course) => {
    setEditingCourseId(course.id);

    setCourseForm({
      title: course.title || "",
      instructor: course.instructor || "",
      category: course.category || categories[0] || "",
      price: String(course.price ?? 0),
    });

    setCourseFormOpen(true);
  };

  const saveCourse = (e) => {
    e.preventDefault();

    if (
      !courseForm.title.trim() ||
      !courseForm.instructor.trim() ||
      courseForm.price === "" ||
      !Number.isFinite(Number(courseForm.price)) ||
      Number(courseForm.price) < 0
    ) {
      notify("Please enter valid course details.");
      return;
    }

    if (editingCourseId !== null) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingCourseId
            ? {
                ...course,
                ...courseForm,
                price: Number(courseForm.price),
              }
            : course
        )
      );

      notify("Course updated successfully!");
    } else {
      setCourses((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...courseForm,
          price: Number(courseForm.price),
          description: "",
          thumbnail: "",
          level: "Beginner",
          status: "Pending",
        },
      ]);

      notify("Course added successfully!");
    }

    setCourseFormOpen(false);
    setEditingCourseId(null);
  };

  const updateCourseStatus = (id, status) => {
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

  const deleteUser = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    setUsers((previous) =>
      previous.filter((item) => item.id !== id)
    );

    notify("User deleted successfully!");
  };

  const addCategory = (e) => {
    e.preventDefault();

    const value = newCategory.trim();

    if (!value) return;

    if (
      categories.some(
        (item) => item.toLowerCase() === value.toLowerCase()
      )
    ) {
      notify("Category already exists.");
      return;
    }

    setCategories((previous) => [...previous, value]);
    setNewCategory("");
    notify("Category added successfully!");
  };

  const deleteCategory = (category) => {
    if (
      courses.some((course) => course.category === category)
    ) {
      notify("This category is assigned to a course.");
      return;
    }

    if (!window.confirm("Delete this category?")) return;

    setCategories((previous) =>
      previous.filter((item) => item !== category)
    );

    notify("Category deleted successfully!");
  };

  const addCoupon = (e) => {
    e.preventDefault();

    const code = newCoupon.trim().toUpperCase();
    const discount = Number(newDiscount);

    if (
      !code ||
      !Number.isFinite(discount) ||
      discount < 1 ||
      discount > 100
    ) {
      notify("Enter a coupon and discount between 1 and 100.");
      return;
    }

    if (coupons.some((coupon) => coupon.code === code)) {
      notify("Coupon already exists.");
      return;
    }

    setCoupons((previous) => [
      ...previous,
      { id: Date.now(), code, discount },
    ]);

    setNewCoupon("");
    setNewDiscount("10");
    notify("Coupon created successfully!");
  };

  const deleteCoupon = (id) => {
    if (!window.confirm("Delete this coupon?")) return;

    setCoupons((previous) =>
      previous.filter((coupon) => coupon.id !== id)
    );

    notify("Coupon deleted successfully!");
  };

  return (
    <div className="min-h-screen bg-page">
      <AdminNavbar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
        user={user}
      />

      <div className="flex min-h-[calc(100vh-72px)]">
        <AdminSidebar
          activeTab={activeTab}
          setActiveTab={changeTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          onLogout={handleLogout}
        />

        <main className="min-w-0 flex-1 p-5 md:p-7">
          <button
            type="button"
            className="mb-5 rounded-lg bg-brand-dark px-4 py-2.5 text-white md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars mr-2" />
            Menu
          </button>

          {message && (
            <div
              role="status"
              className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-brand-mint bg-brand-light p-3 text-brand-dark"
            >
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-circle-check" />
                {message}
              </span>

              <button
                type="button"
                onClick={() => setMessage("")}
                aria-label="Close notification"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          )}

          {activeTab === "Dashboard" && showWelcome && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-brand-mint bg-brand-light p-5 text-brand-dark">
              <p className="font-medium">
                Welcome back, {adminName}!
              </p>

              <button
                type="button"
                onClick={() => setShowWelcome(false)}
                aria-label="Close welcome message"
              >
                <i className="fa-solid fa-xmark text-xl" />
              </button>
            </div>
          )}

          {activeTab === "Dashboard" && (
            <>
              <SectionHeading
                title="Platform Dashboard"
                subtitle="Overview of LearnHub activity"
              />

              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                  <StatCard key={item.title} item={item} />
                ))}
              </div>

              <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
                <section className="rounded-2xl border border-border bg-white p-5">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-text-main">
                      Courses Pending Review
                    </h2>

                    <button
                      type="button"
                      onClick={() => changeTab("Courses")}
                      className="text-sm font-semibold text-brand-primary hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  {pendingCourses.length === 0 ? (
                    <div className="rounded-xl bg-brand-light p-5 text-brand-primary">
                      <i className="fa-solid fa-circle-check mr-2" />
                      No courses pending review.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingCourses.map((course) => (
                        <div
                          key={course.id}
                          className="rounded-xl border border-border p-4"
                        >
                          <h3 className="font-semibold text-text-main">
                            {course.title}
                          </h3>

                          <p className="mt-1 text-sm text-text-muted">
                            {course.instructor || "Not assigned"}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateCourseStatus(course.id, "Published")
                              }
                              className="rounded-lg bg-brand-light px-3 py-2 text-sm font-semibold text-brand-primary"
                            >
                              Publish
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                updateCourseStatus(course.id, "Rejected")
                              }
                              className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="rounded-2xl border border-border bg-white p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-text-main">
                      Recent Registrations
                    </h2>

                    <button
                      type="button"
                      onClick={() => changeTab("Users")}
                      className="text-sm font-semibold text-brand-primary hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {registrations.map((item) => (
                      <div
                        key={item.email}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border p-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary font-semibold text-white">
                            {item.initial}
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-semibold text-text-main">
                              {item.name}
                            </h3>

                            <p className="truncate text-sm text-text-muted">
                              {item.email}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-lg bg-brand-light px-2 py-1 text-xs font-medium text-brand-primary">
                          {item.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {activeTab === "Courses" && (
            <>
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <SectionHeading
                  title="Course Management"
                  subtitle="Manage, review and organize all courses"
                />

                <PrimaryButton onClick={openAddCourse}>
                  <i className="fa-solid fa-plus mr-2" />
                  Add Course
                </PrimaryButton>
              </div>

              {courseFormOpen && (
                <form
                  onSubmit={saveCourse}
                  className="mb-6 rounded-2xl border border-border bg-white p-5 shadow-sm"
                >
                  <h3 className="mb-4 text-lg font-bold text-text-main">
                    {editingCourseId !== null
                      ? "Edit Course"
                      : "Add New Course"}
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      value={courseForm.title}
                      onChange={(e) =>
                        setCourseForm((previous) => ({
                          ...previous,
                          title: e.target.value,
                        }))
                      }
                      placeholder="Course title"
                      className="rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                    />

                    <input
                      required
                      value={courseForm.instructor}
                      onChange={(e) =>
                        setCourseForm((previous) => ({
                          ...previous,
                          instructor: e.target.value,
                        }))
                      }
                      placeholder="Instructor name"
                      className="rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                    />

                    <select
                      value={courseForm.category}
                      onChange={(e) =>
                        setCourseForm((previous) => ({
                          ...previous,
                          category: e.target.value,
                        }))
                      }
                      className="rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>

                    <input
                      required
                      type="number"
                      min="0"
                      value={courseForm.price}
                      onChange={(e) =>
                        setCourseForm((previous) => ({
                          ...previous,
                          price: e.target.value,
                        }))
                      }
                      placeholder="Course price"
                      className="rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <PrimaryButton type="submit">
                      Save Course
                    </PrimaryButton>

                    <button
                      type="button"
                      onClick={() => setCourseFormOpen(false)}
                      className="rounded-lg border border-border px-5 py-2.5 font-semibold text-text-main hover:bg-page"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto rounded-2xl border border-border bg-white">
                <table className="w-full min-w-[750px] text-left">
                  <thead className="bg-brand-light text-sm text-brand-dark">
                    <tr>
                      <th className="p-4">Course</th>
                      <th className="p-4">Instructor</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCourses.map((course) => (
                      <tr
                        key={course.id}
                        className="border-t border-border"
                      >
                        <td className="p-4 font-semibold text-text-main">
                          {course.title}
                        </td>

                        <td className="p-4 text-text-muted">
                          {course.instructor || "Not assigned"}
                        </td>

                        <td className="p-4 text-text-muted">
                          {course.category}
                        </td>

                        <td className="p-4 text-text-main">
                          ₹{course.price}
                        </td>

                        <td className="p-4">
                          <StatusBadge status={course.status} />
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => openEditCourse(course)}
                              className="text-blue-600 hover:text-blue-800"
                              title="Edit course"
                            >
                              <i className="fa-solid fa-pen" />
                            </button>

                            {course.status === "Pending" && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCourseStatus(course.id, "Published")
                                  }
                                  className="text-brand-primary hover:text-brand-hover"
                                  title="Publish course"
                                >
                                  <i className="fa-solid fa-check" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCourseStatus(course.id, "Rejected")
                                  }
                                  className="text-orange-600 hover:text-orange-800"
                                  title="Reject course"
                                >
                                  <i className="fa-solid fa-ban" />
                                </button>
                              </>
                            )}

                            {course.status === "Rejected" && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateCourseStatus(course.id, "Pending")
                                }
                                className="text-amber-600 hover:text-amber-800"
                                title="Send for review"
                              >
                                <i className="fa-solid fa-rotate-left" />
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => deleteCourse(course.id)}
                              className="text-red-600 hover:text-red-800"
                              title="Delete course"
                            >
                              <i className="fa-solid fa-trash" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredCourses.length === 0 && (
                  <EmptyState message="No courses found." />
                )}
              </div>
            </>
          )}

          {activeTab === "Users" && (
            <>
              <SectionHeading
                title="User Management"
                subtitle="View and manage students, instructors and admins"
              />

              <div className="overflow-x-auto rounded-2xl border border-border bg-white">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-brand-light text-sm text-brand-dark">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-border"
                      >
                        <td className="p-4 font-semibold text-text-main">
                          {item.name}
                        </td>

                        <td className="p-4 text-text-muted">
                          {item.email}
                        </td>

                        <td className="p-4">
                          <span className="rounded-lg bg-brand-light px-3 py-1 text-xs font-semibold text-brand-primary">
                            {item.role}
                          </span>
                        </td>

                        <td className="p-4">
                          {item.role !== "Admin" ? (
                            <button
                              type="button"
                              onClick={() => deleteUser(item.id)}
                              className="text-red-600 hover:text-red-800"
                              title="Delete user"
                            >
                              <i className="fa-solid fa-trash" />
                            </button>
                          ) : (
                            <span className="text-sm text-text-muted">
                              Protected
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredUsers.length === 0 && (
                  <EmptyState message="No users found." />
                )}
              </div>
            </>
          )}

          {activeTab === "Categories" && (
            <>
              <SectionHeading
                title="Category Management"
                subtitle="Create and manage course categories"
              />

              <form
                onSubmit={addCategory}
                className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 sm:flex-row"
              >
                <input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter new category"
                  className="min-w-0 flex-1 rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                />

                <PrimaryButton type="submit">
                  <i className="fa-solid fa-plus mr-2" />
                  Add Category
                </PrimaryButton>
              </form>

              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="mb-4 text-lg font-bold text-text-main">
                  All Categories ({categories.length})
                </h2>

                {filteredCategories.map((category) => (
                  <div
                    key={category}
                    className="flex items-center justify-between border-b border-border py-4 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-brand-light p-3 text-brand-primary">
                        <i className="fa-solid fa-folder" />
                      </div>

                      <span className="font-medium text-text-main">
                        {category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteCategory(category)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete category"
                    >
                      <i className="fa-solid fa-trash" />
                    </button>
                  </div>
                ))}

                {filteredCategories.length === 0 && (
                  <EmptyState message="No categories found." />
                )}
              </div>
            </>
          )}

          {activeTab === "Coupons" && (
            <>
              <SectionHeading
                title="Coupon Management"
                subtitle="Create and manage discount coupons"
              />

              <form
                onSubmit={addCoupon}
                className="mb-6 rounded-2xl border border-border bg-white p-5"
              >
                <h2 className="mb-4 text-lg font-bold text-text-main">
                  Create New Coupon
                </h2>

                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    required
                    value={newCoupon}
                    onChange={(e) => setNewCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                  />

                  <input
                    required
                    type="number"
                    min="1"
                    max="100"
                    value={newDiscount}
                    onChange={(e) => setNewDiscount(e.target.value)}
                    placeholder="Discount percentage"
                    className="rounded-lg border border-border p-3 outline-none focus:border-brand-mint"
                  />

                  <PrimaryButton type="submit">
                    <i className="fa-solid fa-plus mr-2" />
                    Create Coupon
                  </PrimaryButton>
                </div>
              </form>

              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="mb-4 text-lg font-bold text-text-main">
                  Active Coupons ({coupons.length})
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCoupons.map((coupon) => (
                    <div
                      key={coupon.id}
                      className="rounded-xl border border-dashed border-brand-mint p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-brand-primary">
                            {coupon.code}
                          </h3>

                          <p className="mt-2 text-sm text-text-muted">
                            {coupon.discount}% discount
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteCoupon(coupon.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete coupon"
                        >
                          <i className="fa-solid fa-trash" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredCoupons.length === 0 && (
                  <EmptyState message="No coupons found." />
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
