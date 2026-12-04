import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { sCourses } from "../data/sCourses";

const initialStudent = {
  name: "Shreya Patel",
  email: "student@learnhub.com",
  phone: "+91 9876543210",
  location: "Ahmedabad, Gujarat",
  bio: "Passionate learner interested in web development and technology.",
  avatar: "",
};

export default function StudentProfile() {
  const [student, setStudent] = useState(initialStudent);
  const [activeTab, setActiveTab] = useState("Profile");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  const fileRef = useRef(null);

  const courses = sCourses;

  const completed = courses.filter(
    (course) => course.progress === 100
  ).length;

  const averageProgress = courses.length
    ? Math.round(
        courses.reduce(
          (sum, course) => sum + course.progress,
          0
        ) / courses.length
      )
    : 0;

  const earnedCertificates = courses.filter(
    (course) => course.progress === 100
  );

  const menu = [
    { name: "Profile", icon: "fa-user" },
    { name: "My Courses", icon: "fa-book-open" },
    { name: "Certificates", icon: "fa-certificate" },
    // { name: "Settings", icon: "fa-gear" },
  ];

  const updateStudent = (e) => {
    const { name, value } = e.target;

    setStudent((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const saveProfile = (e) => {
    e.preventDefault();

    setEditing(false);
    setMessage("Profile updated successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const uploadImage = (e) => {
  //   const file = e.target.files?.[0];

  //   if (!file) return;

  //   if (!file.type.startsWith("image/")) {
  //     setMessage("Please select a valid image.");
  //     e.target.value = "";
  //     return;
  //   }

  //   if (file.size > 2 * 1024 * 1024) {
  //     setMessage("Image must be smaller than 2 MB.");
  //     e.target.value = "";
  //     return;
  //   }

  //   const reader = new FileReader();

  //   reader.onload = () => {
  //     setStudent((previous) => ({
  //       ...previous,
  //       avatar: reader.result,
  //     }));

  //     setMessage("Profile photo updated!");

  //     setTimeout(() => {
  //       setMessage("");
  //     }, 3000);
  //   };

  //   reader.readAsDataURL(file);
  //   e.target.value = "";
   };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <header className="bg-white border-b border-gray-200 px-5 md:px-10 py-4 flex justify-between items-center sticky top-0 z-40">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-purple-600 text-white p-2.5 rounded-xl">
            <i className="fa-solid fa-graduation-cap text-xl" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Learn<span className="text-purple-600">Hub</span>
          </h1>
        </Link>

        <div className="flex items-center gap-4">

          <Link
            to="/courses"
            className="hidden sm:block text-gray-600 hover:text-purple-600 font-medium"
          >
            Browse Courses
          </Link>

          <div className="w-10 h-10 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold overflow-hidden">
            {student.avatar ? (
              <img
                src={student.avatar}
                alt="Student"
                className="w-full h-full object-cover"
              />
            ) : (
              student.name.charAt(0).toUpperCase()
            )}
          </div>

        </div>
      </header>

      <div className="flex min-h-[calc(100vh-72px)]">

        <aside className="hidden md:block w-64 shrink-0 bg-[#151f2e] text-white p-5 md:p-6">

          <h3 className="font-bold text-gray-500 px-3 py-3 uppercase text-xs tracking-wider">
            My Account
          </h3>

          <nav className="space-y-2">

            {menu.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => changeTab(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
                  activeTab === item.name
                    ? "bg-purple-600 text-white font-semibold"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <i className={`fa-solid ${item.icon} w-5`} />
                <span>{item.name}</span>
              </button>
            ))}

          </nav>

          <div className="border-t border-gray-700 mt-8 pt-5">
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg"
            >
              <i className="fa-solid fa-house w-5" />
              Back to Home
            </Link>
          </div>

        </aside>

        <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">

          <div className="max-w-7xl mx-auto">

            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">
                Student Profile
              </h1>

              <p className="text-gray-500 mt-2">
                Manage your personal information and learning activity.
              </p>
            </div>

            <div className="flex md:hidden gap-2 overflow-x-auto pb-4 mb-4">

              {menu.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => changeTab(item.name)}
                  className={`flex shrink-0 items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium ${
                    activeTab === item.name
                      ? "bg-purple-600 text-white"
                      : "bg-white border text-gray-600"
                  }`}
                >
                  <i className={`fa-solid ${item.icon}`} />
                  {item.name}
                </button>
              ))}

            </div>

            {message && (
              <div className="bg-green-100 text-green-700 border border-green-200 p-4 rounded-lg mb-6">
                <i className="fa-solid fa-circle-check mr-2" />
                {message}
              </div>
            )}

            <section className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-7">

              <div className="flex flex-col sm:flex-row items-center gap-6">

                <div className="relative">

                  {student.avatar ? (
                    <img
                      src={student.avatar}
                      alt="Student"
                      className="w-28 h-28 rounded-full object-cover border-4 border-purple-100"
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-purple-600 text-white text-4xl font-bold flex items-center justify-center">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="absolute bottom-0 right-0 bg-purple-600 text-white w-9 h-9 rounded-full border-2 border-white hover:bg-purple-700"
                    title="Change profile photo"
                  >
                    <i className="fa-solid fa-camera" />
                  </button>

                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={uploadImage}
                  />

                </div>

                <div className="text-center sm:text-left flex-1">

                  <h2 className="text-2xl font-bold text-gray-900">
                    {student.name}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {student.email}
                  </p>

                  <span className="inline-block bg-purple-100 text-purple-700 text-sm px-4 py-1 rounded-full mt-3">
                    <i className="fa-solid fa-user-graduate mr-2" />
                    Student
                  </span>

                </div>

                <button
                  type="button"
                  onClick={() => {
                    changeTab("Profile");
                    setEditing((previous) => !previous);
                  }}
                  className="bg-purple-600 text-white px-5 py-3 rounded-lg hover:bg-purple-700 transition"
                >
                  <i className="fa-solid fa-pen mr-2" />
                  {editing ? "Cancel Edit" : "Edit Profile"}
                </button>

              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">

              {[
                {
                  title: "Enrolled Courses",
                  value: courses.length,
                  icon: "fa-book-open",
                  color: "blue",
                },
                {
                  title: "Completed Courses",
                  value: completed,
                  icon: "fa-circle-check",
                  color: "green",
                },
                {
                  title: "Average Progress",
                  value: `${averageProgress}%`,
                  icon: "fa-chart-line",
                  color: "purple",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-xl p-6 flex items-center gap-4"
                >

                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl ${
                      item.color === "blue"
                        ? "bg-blue-100 text-blue-600"
                        : item.color === "green"
                        ? "bg-green-100 text-green-600"
                        : "bg-purple-100 text-purple-600"
                    }`}
                  >
                    <i className={`fa-solid ${item.icon}`} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {item.value}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      {item.title}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            <section className="bg-white border border-gray-200 rounded-xl p-5 md:p-8">

              {activeTab === "Profile" && (
                <>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                      Personal Information
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Update your personal details.
                    </p>
                  </div>

                  <form onSubmit={saveProfile}>

                    <div className="grid md:grid-cols-2 gap-5">

                      {[
                        { label: "Full Name", name: "name" },
                        {
                          label: "Email Address",
                          name: "email",
                          type: "email",
                        },
                        { label: "Phone Number", name: "phone" },
                        { label: "Location", name: "location" },
                      ].map((field) => (
                        <div key={field.name}>

                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            {field.label}
                          </label>

                          <input
                            name={field.name}
                            type={field.type || "text"}
                            value={student[field.name]}
                            onChange={updateStudent}
                            readOnly={!editing || field.name === "email"}
                            className={`w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500 ${
                              !editing || field.name === "email"
                                ? "bg-gray-50"
                                : "bg-white"
                            }`}
                          />

                        </div>
                      ))}

                      <div className="md:col-span-2">

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          About Me
                        </label>

                        <textarea
                          name="bio"
                          rows="4"
                          value={student.bio}
                          onChange={updateStudent}
                          readOnly={!editing}
                          className={`w-full border border-gray-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-purple-500 ${
                            !editing ? "bg-gray-50" : "bg-white"
                          }`}
                        />

                      </div>

                    </div>

                    {editing && (
                      <div className="flex justify-end mt-6">

                        <button
                          type="submit"
                          className="bg-purple-600 text-white px-7 py-3 rounded-lg hover:bg-purple-700"
                        >
                          <i className="fa-solid fa-floppy-disk mr-2" />
                          Save Changes
                        </button>

                      </div>
                    )}

                  </form>
                </>
              )}

              {activeTab === "My Courses" && (
                <>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                      My Learning
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Continue learning and track your course progress.
                    </p>
                  </div>

                  {courses.length > 0 ? (
                    <div className="space-y-5">

                      {courses.map((course) => (
                        <div
                          key={course.id}
                          className="border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-5 hover:shadow-md transition"
                        >

                          <img
                            src={course.image}
                            alt={course.title}
                            className="w-full sm:w-40 h-40 sm:h-28 object-cover rounded-lg"
                          />

                          <div className="flex-1">

                            <span className="text-purple-600 text-xs font-semibold">
                              {course.category}
                            </span>

                            <h3 className="font-bold text-lg mt-1 text-gray-900">
                              {course.title}
                            </h3>

                            <p className="text-gray-500 text-sm mt-1">
                              Instructor: {course.instructor}
                            </p>

                            <div className="bg-gray-200 h-2 rounded-full mt-4 overflow-hidden">
                              <div
                                className="bg-purple-600 h-full rounded-full"
                                style={{
                                  width: `${course.progress}%`,
                                }}
                              />
                            </div>

                            <p className="text-xs text-gray-500 mt-2">
                              {course.progress}% Completed
                            </p>

                            <Link
                              to={`/learn/${course.id}`}
                              className="inline-block mt-3 text-purple-600 font-semibold hover:underline"
                            >
                              Continue Learning →
                            </Link>

                          </div>

                        </div>
                      ))}

                    </div>
                  ) : (
                    <p className="text-gray-500">
                      You have not enrolled in any courses yet.
                    </p>
                  )}
                </>
              )}

              {activeTab === "Certificates" && (
                <>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                      My Certificates
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Your completed course certificates.
                    </p>
                  </div>

                  {earnedCertificates.length > 0 ? (
                    earnedCertificates.map((course) => (
                      <div
                        key={course.id}
                        className="border border-gray-200 rounded-xl p-5 mb-4 flex flex-wrap justify-between items-center gap-3"
                      >

                        <div className="flex items-center gap-4">

                          <i className="fa-solid fa-certificate text-4xl text-yellow-500" />

                          <div>
                            <h3 className="font-bold text-gray-900">
                              {course.title}
                            </h3>

                            <p className="text-sm text-gray-500">
                              Course Completed
                            </p>
                          </div>

                        </div>

                        <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm">
                          <i className="fa-solid fa-circle-check mr-1" />
                          Completed
                        </span>

                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">
                      Complete a course to earn your first certificate.
                    </p>
                  )}
                </>
              )}

              {activeTab === "Settings" && (
                <>
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                      Account Settings
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Manage your account information.
                    </p>
                  </div>

                  <div className="border border-gray-200 rounded-xl p-5 mb-5">

                    <h3 className="font-semibold text-gray-900">
                      Email Address
                    </h3>

                    <p className="text-gray-500 text-sm mt-2">
                      {student.email}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      Contact support to change your registered email.
                    </p>

                  </div>

                  <div className="border border-gray-200 rounded-xl p-5">

                    <h3 className="font-semibold mb-3 text-gray-900">
                      Account Role
                    </h3>

                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                      Student
                    </span>

                  </div>

                  <Link
                    to="/login"
                    className="inline-block mt-6 bg-red-50 text-red-600 px-5 py-3 rounded-lg hover:bg-red-100"
                  >
                    <i className="fa-solid fa-right-from-bracket mr-2" />
                    Logout
                  </Link>

                </>
              )}

            </section>

          </div>
        </main>

      </div>
    </div>
  );
}
