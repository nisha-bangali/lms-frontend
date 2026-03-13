import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const {url} = useContext(AuthContext)

  const fetchEnrollments = async () => {
    try {
      const response = await fetch(`${url}/api/enrollments/me`, {
        credentials: "include",
      });
      const data = await response.json();
      setEnrollments(data);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 mt-15">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">📚 My Enrollments</h1>

      {/* Table for Desktop */}
      <div className="hidden md:block bg-white shadow-md rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Course</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Duration</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Completed</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment) => {
              const progress =
                (enrollment.completedLessons.length / enrollment.course.lessonsCount) * 100;
              return (
                <tr key={enrollment._id} className="border-t">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <img
                      src={enrollment.course.coverImage}
                      alt={enrollment.course.title}
                      className="w-20 h-14 rounded-lg object-cover shadow-sm"
                    />
                    <span className="font-medium text-gray-800">
                      {enrollment.course.title}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {enrollment.course.duration}
                  </td>

                  <td className="px-6 py-4">
                    <div className="w-40">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-2 bg-blue-500"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {enrollment.completedLessons.length} /{" "}
                        {enrollment.course.lessonsCount} Lectures
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <Link
                      to={`/course/${enrollment.course._id}`}
                      className={`px-4 py-2 rounded-lg text-white text-sm font-medium ${
                        enrollment.status === "completed"
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {enrollment.status}
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Cards for Mobile */}
      <div className="grid gap-6 md:hidden">
        {enrollments.map((enrollment) => {
          const progress =
            (enrollment.completedLessons.length / enrollment.course.lessonsCount) *
            100;
          return (
            <div
              key={enrollment._id}
              className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={enrollment.course.coverImage}
                  alt={enrollment.course.title}
                  className="w-24 h-16 rounded-lg object-cover shadow-sm"
                />
                <div>
                  <h2 className="font-semibold text-gray-800">
                    {enrollment.course.title}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Duration: {enrollment.course.duration}
                  </p>
                </div>
              </div>

              <div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-blue-500 "
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {enrollment.completedLessons.length} /{" "}
                  {enrollment.course.lessonsCount} Lectures
                </p>
              </div>

              <Link
                to={`/course/${enrollment.course._id}`}
                className={`px-4 py-2 w-full text-center rounded-lg text-white text-sm font-medium ${
                  enrollment.status === "completed"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {enrollment.status}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
