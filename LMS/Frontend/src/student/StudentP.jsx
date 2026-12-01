import { useState } from "react";
import { sCourses } from "../data/sCourses";
import {Header, Sidebar, Stats, MyCourses, Certificates, ProfileForm} from "./components/index";

const student = {
  name: "Shreya Patel",
  email: "student@learnhub.com",
  phone: "+91 9876543210",
  location: "Ahmedabad, Gujarat",
  bio: "Passionate learner interested in web development and technology.",
  avatar: "",
};

export default function StudentProfile() {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="min-h-screen bg-[#07152F]">

      <Header student={student} />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 p-5 md:flex-row">

        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <main className="min-w-0 flex-1 space-y-6">

          {activeTab === "Profile" && (
            <>
              <div>
                <h1 className="text-2xl font-bold text-slate-300">
                  Welcome, {student.name}
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your learning journey with LearnHub.
                </p>
              </div>

              <Stats courses={sCourses} />

              <ProfileForm student={student} />
            </>
          )}

          {activeTab === "My Courses" && (
            <MyCourses courses={sCourses} />
          )}

          {activeTab === "Certificates" && (
            <Certificates courses={sCourses} />
          )}
        
        </main>

      </div>
    </div>
  );
}
