import React, { useContext, useEffect, useState } from "react";
import { Edit, Trash2, GraduationCap } from "lucide-react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Dashboard = () => {

  const [allCourses, setAllCourses] = useState([]);
  const {url} = useContext(AuthContext)

  const fetchAllCourses = async () => {
    try {
      const res = await fetch(`${url}/api/courses/instructor-course`, {
        method:"GET",
        credentials: "include",
      })
      
      if (res.ok) {
        const data = await res.json();     
        setAllCourses(data.courses);
      }
    } catch (error) {
        console.error("Error fetching courses:", error);
    }
  }


  useEffect(() => {
    fetchAllCourses()
  }, [])


  const totalLessons = allCourses.reduce((sum, course) => {
    return sum + (course.lessonsCount || 0); // add lessonsCount safely
  }, 0);

  const totalEarnings = allCourses.reduce((sum, course) => {
    return sum + (course.students.length * course.price)
  }, 0)

  const totalEnrolledStudent = allCourses.reduce((sum, course) => {
    return sum + (course.students.length)
  }, 0)


const handleRemoveCourse = async (id) => {
  if (!window.confirm("Are you sure you want to remove this course?")) return;

  try {
    const res = await fetch(`${url}/api/courses/${id}`, {
      method: "DELETE", // ✅ Correct method
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to delete course");
    }

    toast("✅ Course removed successfully!");
    setAllCourses((prevCourses) => prevCourses.filter((course) => course._id !== id));

  } catch (error) {
    console.error("Error removing course:", error);
    toast("❌ Failed to remove course. Please try again.");
  }
};

  return (
    <div className="p-6 mt-15">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">📊 Instructor Dashboard</h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-sm">Total Courses</h2>
          <p className="text-3xl font-bold">{allCourses.length}</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-700 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-sm">Enrolled Students</h2>
          <p className="text-3xl font-bold">{totalEnrolledStudent}</p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-700 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-sm">Total Lessons</h2>
          <p className="text-3xl font-bold">{totalLessons}</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg">
          <h2 className="text-sm">Earnings</h2>
          <p className="text-3xl font-bold">₹{totalEarnings}</p>
        </div>
      </div>

      {/* Courses List */}
      <div className="bg-gradient-to-b from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg mb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            📚 Your Courses
          </h2>
          <p className="text-gray-500 text-sm">
            Total Courses: <span className="font-semibold text-blue-600">{allCourses.length}</span>
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Course Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Students</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Lessons</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {allCourses.length > 0 ? (
                allCourses.map((course) => (
                  <tr
                    key={course._id}
                    className="hover:bg-blue-50 transition duration-150 ease-in-out"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {course.title}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{course.students.length}</td>
                    <td className="px-6 py-4 text-gray-600">{course.lessons.length}</td>
                    <td className="px-6 py-4 flex justify-center gap-4">
                      <button
                        className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-600 transition"
                        title="Edit Course"
                      >
                        <Link to={`/instructor/edit/${course._id}`}><Edit size={18} /></Link>
                      </button>

                      <button
                        onClick={() => handleRemoveCourse(course._id)}
                        className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 transition"
                        title="Delete Course"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center text-gray-500 py-6 italic"
                  >
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Students */}
      <div className="bg-gradient-to-b from-blue-50 to-blue-100 p-6 rounded-2xl shadow-lg mt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <GraduationCap className="text-blue-600 w-6 h-6" />
            Recent Enrollments
          </h2>
          <span className="text-gray-500 text-sm">
            Updated: {new Date().toLocaleDateString()}
          </span>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Course Title
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Student Name
                </th>
                <th className="px-6 py-3 text-left font-semibold text-gray-700">
                  Enrolled Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {allCourses
                .filter((course) => course.students && course.students.length > 0)
                .map((course) =>
                  course.students.slice(0, 3).map((student, index) => (
                    <tr
                      key={`${course._id}-${student._id}-${index}`}
                      className="hover:bg-blue-50 transition duration-150"
                    >
                      <td className="px-6 py-4 font-medium text-gray-800">
                        {course.title}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {student.name}
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(course.createdAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                    </tr>
                  ))
                )}
            </tbody>
          </table>

          {/* Empty State */}
          {allCourses.every(
            (course) => !course.students || course.students.length === 0
          ) && (
              <p className="text-center text-gray-500 italic py-6">
                No recent enrollments yet 📭
              </p>
            )}
        </div>
      </div>


    </div>
  );
};

export default Dashboard;
