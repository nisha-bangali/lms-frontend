import { useContext, useEffect, useState } from "react";
import { PlayCircle, CheckCircle } from "lucide-react";
import { useParams } from "react-router-dom";
import ReactPlayer from "react-player"
import { AuthContext } from "../context/AuthContext";

export default function Player() {
  const [currentLesson, setCurrentLesson] = useState({});
  const [allLessons, setAllLessons] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [enrollmentId, setEnrollmentId] = useState(null); // ✅ track enrollmentId
  const { id } = useParams(); // courseId

  const {url} = useContext(AuthContext)

  const fetchedEnrollCourse = async () => {
  try {
    const response = await fetch(
      `${url}/api/enrollments/course/${id}`,
      { credentials: "include" }
    );
    if (!response.ok) throw new Error("Failed to fetch enrollment");

    const data = await response.json();
    if (data) {
      setEnrollmentId(data._id);
      setCompletedLessons(data.completedLessons || []);
    }
  } catch (error) {
    console.log("Error fetching enrollment:", error);
  }
};



  // ✅ fetch lessons
  const fetchLessonsInCourse = async () => {
    try {
      const response = await fetch(
        `${url}/api/lessons/course/${id}`
      );
      if (!response.ok) throw new Error("Failed to fetch lessons");
      const data = await response.json();
      setAllLessons(data);
      setCurrentLesson(data[0]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLessonsInCourse();
    fetchedEnrollCourse();
  }, [id]);

  // ✅ update progress in backend
  const updateProgress = async (updatedLessons) => {
    if (!enrollmentId) return;
    try {
      const response = await fetch(
        `${url}/api/enrollments/${enrollmentId}/progress`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ completedLessons: updatedLessons }),
        }
      );
      const updated = await response.json();
      // update local state
      setCompletedLessons(updated.completedLessons || []);
    } catch (error) {
      console.log("Error updating progress:", error);
    }
  };

  // ✅ mark a lesson as complete
  const handleLessonComplete = async (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      const updated = [...completedLessons, lessonId];
      setCompletedLessons(updated); // update UI immediately
      await updateProgress(updated); // sync with backend
    }
  };

  // ✅ convert minutes to HH:MM:SS
  function convertMinutesToHMS(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:00`;
  }

const extractYoutubeId = (url) => {
  const regExp = /(?:youtube\.com.*(?:\?|&)v=|youtu\.be\/)([^&]+)/;
  const match = url?.match(regExp);
  return match ? match[1] : null;
};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 p-6 max-w-7xl mx-auto mt-15">
      {/* Left Side: Video Player */}
      <div className="lg:col-span-3 bg-white rounded-xl shadow-md p-4">
        <div className="flex justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              {currentLesson.course?.title}
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              {currentLesson.createdAt &&
                new Date(currentLesson.createdAt).toDateString()}
            </p>
          </div>

          {/* Mark Completed button */}
          <button
            onClick={() => handleLessonComplete(currentLesson._id)}
            className="flex items-center gap-x-1"
          >
            {completedLessons.includes(currentLesson._id) ? (
              <>
                <CheckCircle className="text-green-500 w-5 h-5" />
                Completed
              </>
            ) : (
              <>
                <CheckCircle className="text-gray-400 w-5 h-5" />
                Mark Completed
              </>
            )}
          </button>
        </div>

        {currentLesson?.videoUrl ? (
          // <iframe
          //   width="100%"
          //   height="400"
          //   src={`https://www.youtube.com/embed/${extractYoutubeId(
          //     currentLesson.videoUrl
          //   )}`}
          //   title="Course Preview"
          //   frameBorder="0"
          //   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          //   allowFullScreen
          //   className="rounded-xl shadow-md"
          // ></iframe>

          <ReactPlayer
            url={`https://www.youtube.com/watch?v=${extractYoutubeId(currentLesson.videoUrl)}`}// video link
            controls={true} // show play/pause, volume, fullscreen
            width="100%"
            height="350px"
            playing
            loop
            onEnded={() => alert("Video finished!")}
            muted
          />
        ) : (
          <img
            src="https://via.placeholder.com/800x400?text=Course+Preview"
            alt="Preview"
            className="w-full h-[400px] object-cover rounded-lg"
          />
        )}

        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <h2 className="mt-4 text-2xl font-bold text-gray-800">
              {currentLesson.title}
            </h2>
            <p className="text-md text-gray-800">{currentLesson.content}</p>
          </div>
          <p className="text-gray-500">
            Duration: {convertMinutesToHMS(currentLesson.duration || 0)}
          </p>
        </div>
      </div>

      {/* Right Side: Lessons List */}
      <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-4 space-y-4 mt-6">
        <h3 className="text-xl font-semibold mb-2">Course Lessons</h3>
        <ul className="space-y-3">
          {allLessons.map((lesson) => (
            <li
              key={lesson._id}
              className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition ${currentLesson._id === lesson._id
                ? "bg-blue-100 border-blue-400"
                : "hover:bg-gray-50"
                }`}
              onClick={() => setCurrentLesson(lesson)}
            >
              <div className="flex items-center gap-3">
                {completedLessons.includes(lesson._id) ? (
                  <CheckCircle className="w-6 h-6 text-green-600" />
                ) : (
                  <PlayCircle className="w-6 h-6 text-gray-400" />
                )}
                <span className="font-medium text-gray-700">
                  {lesson.title}
                </span>
              </div>
              <span className="text-sm text-gray-500">
                {convertMinutesToHMS(lesson.duration || 0)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
