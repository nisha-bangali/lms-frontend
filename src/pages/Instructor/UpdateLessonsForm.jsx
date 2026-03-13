import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

export default function UpdateLessonForm() {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const {url} = useContext(AuthContext)
  // courseId from query param
  const params = new URLSearchParams(location.search);
  const courseId = params.get("courseId");

  // Fetch all lessons for this course
  useEffect(() => {
    const fetchLessons = async () => {
      if (!courseId) return toast.error("Course ID missing ❌");
      setLoading(true);
      try {
        const res = await fetch(`${url}/api/lessons/course/${courseId}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch lessons");
        const data = await res.json();
        setLessons(data);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLessons();
  }, [courseId]);

  // Handle field changes in edit form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelectedLesson((prev) => ({ ...prev, [name]: value }));
  };

  // Submit lesson update
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedLesson?._id) return;
    setSaving(true);
    try {
      const res = await fetch(`${url}/api/lessons/${selectedLesson._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(selectedLesson),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update lesson");

      toast.success("Lesson updated ✅");
      setLessons((prev) =>
        prev.map((l) => (l._id === data._id ? data : l))
      );
      setSelectedLesson(null);
    } catch (err) {
      toast.error(err.message, { theme: "dark" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center text-gray-500 mt-10">Loading lessons...</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 mt-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">✏️ Update Lessons</h2>

      {/* List all lessons */}
      {!selectedLesson && (
        <>
          {lessons.length === 0 ? (
            <p className="text-gray-500 text-center">No lessons found for this course.</p>
          ) : (
            <div className="space-y-4">
              {lessons.map((lesson) => (
                <div
                  key={lesson._id}
                  className="border rounded-lg p-4 bg-gray-50 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">{lesson.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{lesson.content}</p>
                  </div>
                  <button
                    onClick={() => setSelectedLesson(lesson)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Edit form */}
      {selectedLesson && (
        <form onSubmit={handleUpdate} className="space-y-6 mt-6">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Lesson Title</label>
            <input
              type="text"
              name="title"
              value={selectedLesson.title || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Content</label>
            <textarea
              name="content"
              value={selectedLesson.content || ""}
              onChange={handleChange}
              rows="4"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Video URL</label>
            <input
              type="url"
              name="videoUrl"
              value={selectedLesson.videoUrl || ""}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Duration (mins)</label>
              <input
                type="number"
                name="duration"
                value={selectedLesson.duration || ""}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Order</label>
              <input
                type="number"
                name="order"
                value={selectedLesson.order || ""}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              />
            </div>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setSelectedLesson(null)}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Update Lesson"}
            </button>
          </div>
        </form>
      )}

      {/* Back to dashboard */}
      {!selectedLesson && (
        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/instructor/dashboard")}
            className="text-indigo-600 hover:underline"
          >
            ← Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
