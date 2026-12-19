import { Alert, DNavbar, DSidebar, EmptyState, Button, Heading, StatCard, StatusBadge  } from "@/components/dashboard/dInput";
import { useCallback, useMemo, useState } from "react";
import {  useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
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

  const matchesSearch = useCallback(
    (value) => String(value ?? "").toLowerCase().includes(appliedSearch),
    [appliedSearch]
  );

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
    [courses, matchesSearch]
  );

  const filteredUsers = useMemo(
    () =>
      users.filter((item) =>
        [item.name, item.email, item.role].some(matchesSearch)
      ),
    [users, matchesSearch]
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
    <div className="min-h-screen bg-gray-50">
      <DNavbar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
        user={user}
      />

      <div className="flex min-h-[calc(100vh-72px)]">
        <DSidebar
          title="Admin"
          icon="fa-shield-halved"
          items={menuItems}
          activeTab={activeTab}
          onSelect={setActiveTab}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onLogout={handleLogout}
        />

        <main className="min-w-0 flex-1 p-5 md:p-7">
          <button
            type="button"
            className="mb-5 rounded-lg bg-black px-4 py-2.5 text-white md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars mr-2" />
            Menu
          </button>

          <Alert message={message} onClose={() => setMessage("")} />

          {activeTab === "Dashboard" && showWelcome && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-primary bg-primary/10 p-5 text-black">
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
              <Heading
                title="Platform Dashboard"
                subtitle="Overview of TUPIQ activity"
              />

              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                  <StatCard
                    key={item.title}
                    title={item.title}
                    value={item.value}
                    icon={<i className={item.icon} />}
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
                <section className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-black">
                      Courses Pending Review
                    </h2>

                    <button
                      type="button"
                      onClick={() => changeTab("Courses")}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  {pendingCourses.length === 0 ? (
                    <div className="rounded-xl bg-primary/10 p-5 text-primary">
                      <i className="fa-solid fa-circle-check mr-2" />
                      No courses pending review.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pendingCourses.map((course) => (
                        <div
                          key={course.id}
                          className="rounded-xl border border-gray-200 p-4"
                        >
                          <h3 className="font-semibold text-black">
                            {course.title}
                          </h3>

                          <p className="mt-1 text-sm text-gray-600">
                            {course.instructor || "Not assigned"}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateCourseStatus(course.id, "Published")
                              }
                              className="rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary"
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

                <section className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-black">
                      Recent Registrations
                    </h2>

                    <button
                      type="button"
                      onClick={() => changeTab("Users")}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {registrations.map((item) => (
                      <div
                        key={item.email}
                        className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-white">
                            {item.initial}
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-semibold text-black">
                              {item.name}
                            </h3>

                            <p className="truncate text-sm text-gray-600">
                              {item.email}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-lg bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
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
                <Heading
                  title="Course Management"
                  subtitle="Manage, review and organize all courses"
                />

                <Button onClick={openAddCourse}>
                  <i className="fa-solid fa-plus mr-2" />
                  Add Course
                </Button>
              </div>

              {courseFormOpen && (
                <form
                  onSubmit={saveCourse}
                  className="mb-6 rounded-2xl border border-gray-200 bg-white p-5"
                >
                  <h3 className="mb-4 text-lg font-bold text-black">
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
                      className="rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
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
                      className="rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
                    />

                    <select
                      value={courseForm.category}
                      onChange={(e) =>
                        setCourseForm((previous) => ({
                          ...previous,
                          category: e.target.value,
                        }))
                      }
                      className="rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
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
                      className="rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button type="submit">
                      Save Course
                    </Button>

                    <button
                      type="button"
                      onClick={() => setCourseFormOpen(false)}
                      className="rounded-lg border border-gray-200 px-5 py-2.5 font-semibold text-black hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                <table className="w-full min-w-[750px] text-left">
                  <thead className="bg-primary/10 text-sm text-black">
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
                        className="border-t border-gray-200"
                      >
                        <td className="p-4 font-semibold text-black">
                          {course.title}
                        </td>

                        <td className="p-4 text-gray-600">
                          {course.instructor || "Not assigned"}
                        </td>

                        <td className="p-4 text-gray-600">
                          {course.category}
                        </td>

                        <td className="p-4 text-black">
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
                              className="text-primary hover:text-primary"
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
                                  className="text-primary hover:text-primary"
                                  title="Publish course"
                                >
                                  <i className="fa-solid fa-check" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCourseStatus(course.id, "Rejected")
                                  }
                                  className="text-primary hover:text-primary"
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
                                className="text-primary hover:text-primary"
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
              <Heading
                title="User Management"
                subtitle="View and manage students, instructors and admins"
              />

              <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-primary/10 text-sm text-black">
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
                        className="border-t border-gray-200"
                      >
                        <td className="p-4 font-semibold text-black">
                          {item.name}
                        </td>

                        <td className="p-4 text-gray-600">
                          {item.email}
                        </td>

                        <td className="p-4">
                          <span className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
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
                            <span className="text-sm text-gray-600">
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
              <Heading
                title="Category Management"
                subtitle="Create and manage course categories"
              />

              <form
                onSubmit={addCategory}
                className="mb-6 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row"
              >
                <input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter new category"
                  className="min-w-0 flex-1 rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
                />

                <Button type="submit">
                  <i className="fa-solid fa-plus mr-2" />
                  Add Category
                </Button>
              </form>

              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <h2 className="mb-4 text-lg font-bold text-black">
                  All Categories ({categories.length})
                </h2>

                {filteredCategories.map((category) => (
                  <div
                    key={category}
                    className="flex items-center justify-between border-b border-gray-200 py-4 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-3 text-primary">
                        <i className="fa-solid fa-folder" />
                      </div>

                      <span className="font-medium text-black">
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
              <Heading
                title="Coupon Management"
                subtitle="Create and manage discount coupons"
              />

              <form
                onSubmit={addCoupon}
                className="mb-6 rounded-2xl border border-gray-200 bg-white p-5"
              >
                <h2 className="mb-4 text-lg font-bold text-black">
                  Create New Coupon
                </h2>

                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    required
                    value={newCoupon}
                    onChange={(e) => setNewCoupon(e.target.value)}
                    placeholder="Coupon code"
                    className="rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
                  />

                  <input
                    required
                    type="number"
                    min="1"
                    max="100"
                    value={newDiscount}
                    onChange={(e) => setNewDiscount(e.target.value)}
                    placeholder="Discount percentage"
                    className="rounded-lg border border-gray-200 p-3 outline-none focus:border-primary"
                  />

                  <Button type="submit">
                    <i className="fa-solid fa-plus mr-2" />
                    Create Coupon
                  </Button>
                </div>
              </form>

              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <h2 className="mb-4 text-lg font-bold text-black">
                  Active Coupons ({coupons.length})
                </h2>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCoupons.map((coupon) => (
                    <div
                      key={coupon.id}
                      className="rounded-xl border border-dashed border-primary p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-primary">
                            {coupon.code}
                          </h3>

                          <p className="mt-2 text-sm text-gray-600">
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
