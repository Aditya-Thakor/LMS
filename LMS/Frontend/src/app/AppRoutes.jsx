
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

import Layout from "../components/Layout";

import Home from "../pages/Home";
import Courses from "../pages/Courses";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Admin from "@/dashbords/Admin";
import SubAdminD from "@/dashbords/SubAdminD";
import StudentP from "../pages/StudentP";

import CourseDetails from "../components/CourseDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:id" element={<CourseDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Dashboard Routes */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/subadmin" element={<SubAdminD />} />
          <Route path="/student" element={<StudentP />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
