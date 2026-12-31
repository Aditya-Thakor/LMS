
import { courseImages } from "../assets";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";

import {
  faUser,
  faBookOpen,
  faAward,
  faCamera,
  faGraduationCap,
  faChartLine,
  faCircleCheck,
  faArrowLeft,
  faXmark,
  faRightFromBracket,
  faPenToSquare,
  faFloppyDisk,
  faLocationDot,
  faPhone,
  faEnvelope,
  faCertificate,
  faMagnifyingGlass,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

import { sCourses } from "../data/sCourses";

const initialStudent = {
  name: "Learner",
  email: "",
  phone: "",
  location: "",
  bio: "Passionate learner interested in web development and technology.",
  avatar: "",
};

const getSavedStudent = (user) => {
  try {
    const saved = localStorage.getItem("learnhub_student_profile");
    const profile = saved ? JSON.parse(saved) : {};

    return {
      ...initialStudent,
      ...profile,
      name: profile.name || user?.name || initialStudent.name,
      email: user?.email || profile.email || initialStudent.email,
    };
  } catch {
    return {
      ...initialStudent,
      name: user?.name || initialStudent.name,
      email: user?.email || initialStudent.email,
    };
  }
};

const getProgress = (course) =>
  Math.min(100, Math.max(0, Number(course.progress) || 0));

const menuItems = [
  { name: "Profile", icon: faUser },
  { name: "My Courses", icon: faBookOpen },
  { name: "Certificates", icon: faAward },
  { name: "Settings", icon: faGear },
];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-600/70 focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-600";

export default function StudentP() {
  const { user, logout } = useAuth();

  const [student, setStudent] = useState(() => getSavedStudent(user));
  const [savedStudent, setSavedStudent] = useState(() => getSavedStudent(user));
  const [activeTab, setActiveTab] = useState("Profile");
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const fileRef = useRef(null);

  const courses = sCourses;

  const completedCourses = courses.filter(
    (course) => getProgress(course) === 100
  );
  const token= localStorage.getItem("JWT");
  useEffect(()=>{
  
      if(token){
  
        fetch("http://localhost:5000/auth/user",{
          headers:{Authorization:`Bearer ${token}`}
        }).then(res=>res.json()).then(data=>{
          console.log(data);          
        })
      }
  
    },[token]);

  // JWT Token
  const token = localStorage.getItem("JWT");

  // Verify logged-in user with backend
  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        console.log("JWT token not found.");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/auth/user", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "User verification failed");
        }

        console.log("Verified User:", data);
      } catch (error) {
        console.error("User verification error:", error.message);
      }
    };

    verifyUser();
  }, [token]);

  const averageProgress =
    courses.length > 0
      ? Math.round(
          courses.reduce(
            (total, course) => total + getProgress(course),
            0
          ) / courses.length
        )
      : 0;

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const updateStudent = (event) => {
    const { name, value } = event.target;

    setStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveProfile = (event) => {
    event.preventDefault();

    const updatedStudent = {
      ...student,
      name: student.name.trim(),
      email: user?.email || student.email,
    };

    if (updatedStudent.name.length < 2) {
      showMessage("Name must contain at least 2 characters.", "error");
      return;
    }

    try {
      localStorage.setItem(
        "learnhub_student_profile",
        JSON.stringify(updatedStudent)
      );

      setStudent(updatedStudent);
      setSavedStudent(updatedStudent);
      setEditing(false);

      showMessage("Profile updated successfully!");
    } catch {
      showMessage(
        "Unable to save profile. Please use a smaller profile image.",
        "error"
      );
    }
  };

  const cancelEditing = () => {
    setStudent(savedStudent);
    setEditing(false);
    showMessage("Changes cancelled.", "info");
  };

  const uploadImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showMessage("Please select a valid image file.", "error");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showMessage("Image size must be less than 2 MB.", "error");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const updatedStudent = {
        ...student,
        avatar: reader.result,
      };

      try {
        localStorage.setItem(
          "learnhub_student_profile",
          JSON.stringify(updatedStudent)
        );

        setStudent(updatedStudent);
        setSavedStudent(updatedStudent);
        showMessage("Profile photo updated successfully!");
      } catch {
        showMessage(
          "Unable to save photo. Please try a smaller image.",
          "error"
        );
      }
    };

    reader.onerror = () => {
      showMessage("Unable to upload image. Please try again.", "error");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const changeTab = (tab) => {
    if (editing) {
      setStudent(savedStudent);
      setEditing(false);
    }

    setActiveTab(tab);
    setMessage("");
  };

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="bg-black px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white/20 bg-primary text-3xl font-bold text-primary">
                {student.avatar ? (
                  <img
                    src={student.avatar}
                    alt="Student profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (student.name || "U").charAt(0).toUpperCase()
                )}
              </div>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-primary text-white transition hover:bg-primary-dark"
                title="Upload profile photo"
                aria-label="Upload profile photo"
              >
                <FontAwesomeIcon icon={faCamera} />
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={uploadImage}
                className="hidden"
              />
            </div>

            <div className="text-center sm:text-left">
              <p className="mb-1 text-sm font-medium text-primary">
                Student Account
              </p>

              <h2 className="text-2xl font-bold">{student.name}</h2>

              <p className="mt-1 text-sm text-white/70">
                {student.email}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="text-lg font-bold text-black">
              Personal Information
            </h3>

            <p className="mt-1 text-sm text-gray-600">
              Manage your personal profile details.
            </p>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              <FontAwesomeIcon icon={faPenToSquare} />
              Edit Profile
            </button>
          )}
        </div>

        <form
          onSubmit={saveProfile}
          className="space-y-5 px-6 pb-8 sm:px-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-black">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={student.name}
                onChange={updateStudent}
                disabled={!editing}
                required
                minLength={2}
                className={inputClass}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-black">
                Email Address
              </label>

              <div className="relative">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
                />

                <input
                  type="email"
                  value={student.email}
                  disabled
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-black">
                Phone Number
              </label>

              <div className="relative">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
                />

                <input
                  type="tel"
                  name="phone"
                  value={student.phone}
                  onChange={updateStudent}
                  disabled={!editing}
                  className={`${inputClass} pl-11`}
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-black">
                Location
              </label>

              <div className="relative">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
                />

                <input
                  type="text"
                  name="location"
                  value={student.location}
                  onChange={updateStudent}
                  disabled={!editing}
                  className={`${inputClass} pl-11`}
                  placeholder="Enter your location"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-black">
              About Me
            </label>

            <textarea
              name="bio"
              value={student.bio}
              onChange={updateStudent}
              disabled={!editing}
              rows={4}
              className={`${inputClass} resize-none`}
              placeholder="Write something about yourself..."
            />
          </div>

          {editing && (
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                <FontAwesomeIcon icon={faFloppyDisk} />
                Save Changes
              </button>

              <button
                type="button"
                onClick={cancelEditing}
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-50"
              >
                <FontAwesomeIcon icon={faXmark} />
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-black">My Courses</h2>

        <p className="mt-2 text-sm text-gray-600">
          Continue learning and track your course progress.
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <FontAwesomeIcon
            icon={faBookOpen}
            className="text-4xl text-primary"
          />

          <h3 className="mt-4 text-lg font-bold text-black">
            No courses enrolled yet
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Explore our courses and start learning today.
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {courses.map((course) => {
            const progress = getProgress(course);

            return (
              <div
                key={course.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition"
              >
                <div className="h-44 overflow-hidden bg-primary/10">
                  {course.image ? (
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover transition"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <FontAwesomeIcon
                        icon={faGraduationCap}
                        className="text-5xl text-primary"
                      />
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {course.category || "General"}
                  </span>

                  <h3 className="mt-4 text-lg font-bold text-black">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    Instructor: {course.instructor || "TUPIQ"}
                  </p>

                  <div className="mt-5">
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-black">
                        Course Progress
                      </span>

                      <span className="font-bold text-primary">
                        {progress}%
                      </span>
                    </div>

                    <div
                      className="h-2 overflow-hidden rounded-full bg-primary/10"
                      role="progressbar"
                      aria-label={`${course.title} progress`}
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {progress === 100 ? (
                    <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">
                      <FontAwesomeIcon icon={faCircleCheck} />
                      Course Completed
                    </div>
                  ) : (
                    <Link
                      to={`/learn/${course.id}`}
                      className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
                    >
                      Continue Learning
                      <FontAwesomeIcon
                        icon={faArrowLeft}
                        className="rotate-180"
                      />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderCertificates = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-black">
          My Certificates
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Certificates earned after completing your courses.
        </p>
      </div>

      {completedCourses.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <FontAwesomeIcon
            icon={faAward}
            className="text-5xl text-primary"
          />

          <h3 className="mt-4 text-lg font-bold text-black">
            No certificates available
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Complete a course to earn your certificate.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {completedCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl border border-gray-200 border-t-4 border-t-primary bg-white p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <FontAwesomeIcon
                    icon={faCertificate}
                    className="text-3xl text-primary"
                  />

                  <h3 className="mt-4 text-lg font-bold text-black">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-600">
                    Successfully completed
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  Completed
                </span>
              </div>

              <div className="mt-5 border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600">Awarded to</p>

                <p className="mt-1 font-semibold text-black">
                  {student.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-black">
          Account Settings
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Manage your TUPIQ account information.
        </p>
      </div>

      <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
        <div className="p-6">
          <h3 className="font-bold text-black">Account Information</h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-gray-600">Email Address</p>

              <p className="mt-1 font-medium text-black">
                {student.email}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-600">Account Role</p>

              <p className="mt-1 font-medium capitalize text-black">
                {user?.role || "Student"}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-bold text-black">Profile Management</h3>

          <p className="mt-2 text-sm text-gray-600">
            Update your name, phone number, location and profile photo.
          </p>

          <button
            type="button"
            onClick={() => changeTab("Profile")}
            className="mt-4 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Manage Profile
          </button>
        </div>

        <div className="p-6">
          <h3 className="font-bold text-black">Account Access</h3>

          <p className="mt-2 text-sm text-gray-600">
            Sign out from your student account.
          </p>

          <button
            type="button"
            onClick={logout}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <FontAwesomeIcon icon={faRightFromBracket} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "My Courses":
        return renderCourses();

      case "Certificates":
        return renderCertificates();

      case "Settings":
        return renderSettings();

      default:
        return renderProfile();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            aria-label="TUPIQ home"
            className="flex shrink-0 items-center"
          >
            <img
              src={courseImages.logo}
              alt="TUPIQ Logo"
              className="h-15 w-auto max-w-[180px] object-contain mix-blend-multiply transition-transform"
            />
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/courses"
              className="hidden text-sm font-semibold text-gray-600 transition hover:text-primary sm:block"
            >
              Browse Courses
            </Link>

            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-primary/10 font-bold text-primary">
              {student.avatar ? (
                <img
                  src={student.avatar}
                  alt="Student"
                  className="h-full w-full object-cover"
                />
              ) : (
                (student.name || "U").charAt(0).toUpperCase()
              )}
            </div>

            <button
              type="button"
              onClick={logout}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-black transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row">
        <aside className="hidden min-h-[calc(100vh-73px)] w-64 shrink-0 flex-col bg-black p-5 lg:flex">
          <div className="mb-8 rounded-2xl bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Student Dashboard
            </p>

            <h2 className="mt-2 text-lg font-bold text-white">
              Welcome Back!
            </h2>

            <p className="mt-1 text-sm text-white/60">
              {student.name}
            </p>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => changeTab(item.name)}
                aria-current={
                  activeTab === item.name ? "page" : undefined
                }
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  activeTab === item.name
                    ? "bg-primary text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5" />
                {item.name}
              </button>
            ))}
          </nav>

          <Link
            to="/"
            className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Home
          </Link>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
          <div className="mb-7">
            <p className="text-sm font-semibold tracking-wide text-primary">
              TUPIQ / STUDENT
            </p>

            <h1 className="mt-2 text-3xl font-bold text-black">
              Student Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-600">
              Manage your learning journey from one place.
            </p>
          </div>

          <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-600">
                  Enrolled Courses
                </p>

                <FontAwesomeIcon
                  icon={faBookOpen}
                  className="text-xl text-primary"
                />
              </div>

              <h3 className="mt-3 text-3xl font-bold text-black">
                {courses.length}
              </h3>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-600">
                  Completed Courses
                </p>

                <FontAwesomeIcon
                  icon={faAward}
                  className="text-xl text-primary"
                />
              </div>

              <h3 className="mt-3 text-3xl font-bold text-black">
                {completedCourses.length}
              </h3>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-600">
                  Average Progress
                </p>

                <FontAwesomeIcon
                  icon={faChartLine}
                  className="text-xl text-primary"
                />
              </div>

              <h3 className="mt-3 text-3xl font-bold text-black">
                {averageProgress}%
              </h3>
            </div>
          </div>

          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {menuItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => changeTab(item.name)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  activeTab === item.name
                    ? "bg-black text-white"
                    : "border border-gray-200 bg-white text-gray-600"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} />
                {item.name}
              </button>
            ))}
          </div>

          {message && (
            <div
              role="status"
              className={`mb-6 flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium ${
                messageType === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : messageType === "info"
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-green-200 bg-green-50 text-green-700"
              }`}
            >
              <span>{message}</span>

              <button
                type="button"
                onClick={() => setMessage("")}
                className="ml-3"
                aria-label="Close notification"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          )}

          {renderContent()}
        </main>
      </div>
    </div>
  );
}
