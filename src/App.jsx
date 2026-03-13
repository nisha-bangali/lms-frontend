import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CourseDetails from "./components/CourseDetails";
import CreateCourse from "./pages/Instructor/CreateCourse";
import CourseList from "./pages/CourseList";
import AddLessonForm from "./pages/Instructor/AddLessons";
import EnrolledCourses from "./pages/EnrolledCourse";
import PrivateRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import InstructorPrivateRoute from "./pages/InstructorPrivateRoute";
import InstructorDashboard from "./pages/Instructor/Dashboard";
import Instructor from "./pages/Instructor/Instructor";
import InstructorProfile from "./pages/Instructor/InstructorProfile";
import About from "./pages/About";
import { ToastContainer } from 'react-toastify';
import "react-quill-new/dist/quill.snow.css";
import Player from "./pages/Player";
import ForgotPasswordOTP from "./components/ForgotPassword";
import EditCourseDetails from "./pages/Instructor/EditCourseDetails";
import UpdateLessonForm from "./pages/Instructor/UpdateLessonsForm";


function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<CourseList />} />
        {/* <Route path="/courses/:input" element={<CourseList />} /> */}
        <Route path="/about" element={<About />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/player/:id" element={<Player />} />
        <Route path="/forget-password" element={<ForgotPasswordOTP />} />


        {/* Protected Routes */}
        <Route
          path="/my-courses"
          element={
            <PrivateRoute>
              <EnrolledCourses />
            </PrivateRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        {/* Instructor Protected Routes */}
        <Route
          path="/instructor"
          element={
            <InstructorPrivateRoute>
              <Instructor />
            </InstructorPrivateRoute>
          }
        >
          {/* Default => redirect to dashboard */}
          <Route index element={<Navigate to="profile" replace />} />
          <Route path="dashboard" element={<InstructorDashboard />} />
          <Route path="createcourse" element={<CreateCourse />} />
          <Route path="createcourse/addlessons" element={<AddLessonForm />} />
          <Route path="profile" element={<InstructorProfile />} />
          <Route path="edit/:id" element={<EditCourseDetails />} />
          <Route path="updatelesson" element={<UpdateLessonForm />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
