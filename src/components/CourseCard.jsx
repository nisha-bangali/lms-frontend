import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";


const CourseCard = ({ course, onCourseRemoved }) => {

  const {url} = useContext(AuthContext)
  const [loading, setLoading] = useState(false);

  const handleRemoveCourse = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      setLoading(true);
      const response = await fetch(`${url}/api/courses/${id}`, {
        method: "DELETE",
        credentials: "include", // send cookies if using JWT in cookies
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Course deleted successfully ✅');
        if (onCourseRemoved) onCourseRemoved(id); // notify parent to update state
      } else {
        toast.error(data.message || "Failed to delete course ❌");
      }
    } catch (error) {
      console.error("Error deleting course:", error);
        toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-4 flex flex-col"
      key={course._id}
    >
      {/* Cover Image */}
      <img
        src={course.coverImage || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqfEkt5JZ1TA6PCPcclq19wQQ-ZR-dQQSW8g&s"}
        alt={course.title}
        className="rounded-xl w-full h-40 object-cover"
      />

      {/* Content */}
      <div className="mt-4 flex-1 flex flex-col">
        <h2 className="text-lg font-bold text-gray-800 line-clamp-2 flex justify-between">
          {course.title}
          <i className="fa-solid fa-trash"
            onClick={() => !loading && handleRemoveCourse(course._id)}
            style={{ cursor: loading ? "not-allowed" : "pointer" }}></i>
        </h2>
            <div
          className="prose max-w-none text-gray-700 leading-relaxed line-clamp-2 text-sm"
          dangerouslySetInnerHTML={{ __html: course.description }}
        />
   
        {/* Instructor */}
        <p className="text-sm text-gray-500 mt-3">
          By <span className="font-medium text-gray-700">{course.instructor.name}</span>
        </p>

        {/* Price & Duration */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-blue-600 font-semibold">
            ₹{course.price}
          </span>
          <span className="text-sm text-gray-500">{course.duration}</span>
        </div>

        {/* CTA Button */}
        <button className="mt-4 bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Link to={`/course/${course._id}`}>View Course</Link>
        </button>
      </div>
    </div>
  );
};

export default CourseCard;

