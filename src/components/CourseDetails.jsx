import { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { ChevronDown, ChevronUp, CheckCircle } from "lucide-react";
import ReactPlayer from "react-player";
import { toast } from "react-toastify";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [openLesson, setOpenLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user, url } = useContext(AuthContext);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const navigate = useNavigate()

  const fetchOneCourse = async () => {
    try {
      const response = await fetch(`${url}/api/courses/${id}`);
      if (!response.ok) throw new Error("Failed to fetch course");
      const data = await response.json();
      setCourse(data[0]); // assuming API returns [course]
    } catch (error) {
      console.error("Error fetching course:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOneCourse();
  }, [id]);

  const toggleLesson = (index) => { setOpenLesson(openLesson === index ? null : index); };

  useEffect(() => {
    if (course && user) {
      const enrolled = course.students?.some(
        (studentId) => studentId._id === user._id // check if logged in user exists
      );
      setIsEnrolled(enrolled);
    }
  }, [course, user]);


console.log("Course Details", course);


  if (loading) return <p>Loading...</p>;

  if (!course) {
    return <h2 className="text-center text-red-500 mt-10">Course not found</h2>;
  }

  const handleEnroll = async () => {
    if (!user) {
      toast.info('Please login first to enroll in a course.');
      return;
    }

    try {
      const res = await fetch(url + "/api/enrollments", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ courseId: course._id }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('✅ Enrolled successfully!');
        setIsEnrolled(true); // update state immediately
        console.log("Enrollment:", data.enrollment);
      } else {
        toast.error(`❌ ${data.message}`);
      }
    } catch (error) {
      console.error("Enrollment error:", error);
      toast.warn('Something went wrong. Please try again.');
    }
  };

  function convertMinutesToHMS(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const seconds = 0; // since we only have minutes, seconds = 0

  // Optional: format with leading zeros
  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(seconds).padStart(2, "0");

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

const handleWatchLessons = (id) =>{
  navigate(`/player/${id}`)
}


  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 p-6 max-w-7xl mx-auto mt-15">
      {/* Left Side */}
      <div className="lg:col-span-3 space-y-6 mt-15">
        <h2 className="text-3xl font-bold text-gray-800">{course.title}</h2>
        <div
          className="prose max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: course.description }}
        />
        
        <h3 className="text-lg font-semibold text-gray-700">
          Course by <span className="text-blue-600">{course.instructor?.name || "Unknown"}</span>
        </h3>

        {/* Lessons Section */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-bold mb-4">Course Lessons</h3>
          <div className="flex justify-between text-gray-500 mb-4">
            <p>{course.lessons?.length || 0} Lessons</p>
            <p>{course.duration || "--"}</p>
          </div>

          {/* Dropdown Lessons */}
          {course.lessons && course.lessons.length > 0 ? (
            course.lessons.map((lesson, idx) => (
              <div key={lesson._id} className="border-b py-3">
                <button
                  onClick={() => toggleLesson(idx)}
                  className="flex justify-between w-full text-left items-center"
                >
                  <div className="flex items-center gap-2">
                    {lesson.completed ? (
                      <CheckCircle className="text-green-500 w-5 h-5" />
                    ) : (
                      <div className="w-5 h-5 border rounded-full" />
                    )}
                    <span className="font-medium">{lesson.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    {/* <span>{lesson.duration} mins</span> */}
                    <span>{convertMinutesToHMS(lesson.duration)}</span>
                    {openLesson === idx ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>
                {openLesson === idx && (
                  <div className="mt-2 text-gray-600 text-sm pl-7">
                    <p>{lesson.content || "No content available."}</p>
                    {lesson.videoUrl && isEnrolled && (
                      <button
                        onClick={() => handleWatchLessons(lesson.course)}
                        className="text-blue-600 underline text-sm mt-1 inline-block"
                      >
                        ▶ Watch Lesson
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-600">No lessons available.</p>
          )}
        </div>
      </div>

      {/* Right Side */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4 lg:col-span-2">
          <img
            src={course.coverImage}
            alt={course.title}
            className="rounded-xl w-full h-[250px] object-cover"
          />
          <p className="text-sm text-gray-500">Created on: {new Date(course.createdAt).toDateString()}</p>
        <p className="text-lg font-semibold">Price: ₹{course.price}</p>

        <div className="flex justify-between text-gray-700 font-medium">
          <p>⏱ Total Duration: {course.duration}</p>
          <p>📖 {course.lessons?.length || 0} Lessons</p>
        </div>

        {isEnrolled ? (
          <button
            disabled
            className="w-full bg-gray-400 text-white py-3 rounded-lg font-semibold cursor-not-allowed"
          >
            ✅ Already Enrolled
          </button>
        ) : (
          <button
            onClick={handleEnroll}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            🚀 Enroll Now
          </button>
        )}


        <div>
          <h3 className="text-lg font-semibold mb-2">What's in the course?</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Lifetime access with free updates</li>
            <li>Step by step hands-on project guidance</li>
            <li>Downloadable resources</li>
            <li>Certificate of completion</li>
          </ul>
        </div>

        <Link
          to="/courses"
          className="block text-center mt-4 text-gray-600 hover:text-gray-800"
        >
          ← Back to Courses
        </Link>
      </div>
    </div>
  );
}
