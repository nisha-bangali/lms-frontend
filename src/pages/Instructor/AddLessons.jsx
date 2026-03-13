
import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

export default function AddMultipleLessons() {
  const [lessons, setLessons] = useState([
    { title: "", content: "", videoUrl: "", duration: "", order: "" },
  ]);
  const [loading, setLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const {url} = useContext(AuthContext)

  const params = new URLSearchParams(location.search);
  const courseId = params.get("courseId");

  // Handle input change
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedLessons = [...lessons];
    updatedLessons[index][name] = value;
    setLessons(updatedLessons);
  };

  // Add new lesson form
  const addLesson = () => {
    setLessons([
      ...lessons,
      { title: "", content: "", videoUrl: "", duration: "", order: "" },
    ]);
  };

  // Remove a lesson form
  const removeLesson = (index) => {
    const updatedLessons = lessons.filter((_, i) => i !== index);
    setLessons(updatedLessons);
  };

  // Submit all lessons
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validLessons = lessons.filter((l) => l.title && l.content);
    if (validLessons.length === 0) {
      toast.info('Please fill in at least one lesson with title and content!');
      return;
    }

    if (!courseId) {
      toast.error('CourseId is missing ❌');
      return;
    }

    try {
      setLoading(true);

      for (let lesson of validLessons) {
        const res = await fetch(`${url}/api/lessons/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            ...lesson,
            courseId, 
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to add lesson");
        }
      }
      toast.success('All lessons added successfully ✅');


      // redirect back to course page
      navigate("/instructor/dashboard");
    } catch (err) {
      console.error(err);
       toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6 mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">➕ Add Multiple Lessons</h2>

      <form className="space-y-8" onSubmit={handleSubmit}>
        {lessons.map((lesson, index) => (
          <div key={index} className="border rounded-lg p-5 bg-gray-50 relative">
            <h3 className="text-lg font-semibold mb-4">Lesson {index + 1}</h3>

            {/* Title */}
            <div className="mb-3">
              <label className="block text-gray-700 font-medium mb-1">Lesson Title</label>
              <input
                type="text"
                name="title"
                value={lesson.title}
                onChange={(e) => handleChange(index, e)}
                placeholder="Enter lesson title"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Content */}
            <div className="mb-3">
              <label className="block text-gray-700 font-medium mb-1">Lesson Content</label>
              <textarea
                name="content"
                value={lesson.content}
                onChange={(e) => handleChange(index, e)}
                placeholder="Enter lesson content"
                rows="3"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Video URL */}
            <div className="mb-3">
              <label className="block text-gray-700 font-medium mb-1">Video URL</label>
              <input
                type="url"
                name="videoUrl"
                value={lesson.videoUrl}
                onChange={(e) => handleChange(index, e)}
                placeholder="https://youtube.com/..."
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Duration & Order */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Duration (mins)</label>
                <input
                  type="number"
                  name="duration"
                  value={lesson.duration}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="e.g. 15"
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Order</label>
                <input
                  type="number"
                  name="order"
                  value={lesson.order}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="e.g. 1"
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Remove Button */}
            {lessons.length > 1 && (
              <button
                type="button"
                onClick={() => removeLesson(index)}
                className="absolute top-3 right-3 text-red-500 hover:underline"
              >
                ✖ Remove
              </button>
            )}
          </div>
        ))}

        {/* Add Lesson Button */}
        <button
          type="button"
          onClick={addLesson}
          className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition"
        >
          ➕ Add Another Lesson
        </button>

        {/* Submit All Lessons */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Saving Lessons..." : "Submit All Lessons"}
        </button>
      </form>
    </div>
  );
}
