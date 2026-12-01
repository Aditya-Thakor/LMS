
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

import Home from "../pages/Home";
import Courses from "../pages/Courses";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Admin from "@/dashbords/Admin";
import SubAdminD from "@/dashbords/SubAdminD";
import StudentP from "@/student/StudentP";
import StudentL from "@/student/StudentL";
import CourseDetails from "../components/CourseDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseDetails />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/admin" element={<Admin />} />
          <Route path="/subadmin" element={<SubAdminD />} />

          <Route path="/student" element={<StudentP />} />
           <Route path="/learn/:id" element={<StudentL />} />
        </Routes>
  
      </AuthProvider>
    </BrowserRouter>
  );
}
