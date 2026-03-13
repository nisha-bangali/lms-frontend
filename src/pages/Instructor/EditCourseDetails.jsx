import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactQuill from "react-quill-new";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

const categories = ["Programming", "Design", "Marketing", "Business", "Photography", "Music"];

export default function EditCourseDetail() {
  const { id } = useParams(); // course id from route
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const {url} = useContext(AuthContext)
  // Fetch existing course
  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${url}/api/courses/${id}`, {
          method: "GET",
          credentials: "include",
        });
        if (!res.ok) throw new Error("Failed to fetch course details");
        const data = await res.json();
        setCourseData(data[0]);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);
  

  // Handle input
  const handleChange = (field, value) => {
    setCourseData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleChange("coverImage", file);
  };


const handleSubmit = async (e) => {
  e.preventDefault();
  setSaving(true);
  try {
    const allowedFields = [
      "title",
      "description",
      "category",
      "price",
      "duration",
      "level",
      "coverImage"
    ];

    const formData = new FormData();
    allowedFields.forEach((key) => {
      if (courseData[key]) formData.append(key, courseData[key]);
    });

    const res = await fetch(`${url}/api/courses/${id}`, {
      method: "PUT",
      credentials: "include",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to update course");

    toast.success("Course updated successfully ✅");
    navigate(`/instructor/updatelesson?courseId=${id}`);
  } catch (err) {
    toast.error(err.message, { theme: "dark" });
  } finally {
    setSaving(false);
  }
};



  if (loading || !courseData)
    return <div className="text-center mt-10 text-gray-500">Loading course details...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">Edit Course Details</h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Course Title</label>
          <input
            type="text"
            value={courseData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="mt-1 block w-full border px-3 py-2 rounded-md"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <ReactQuill
            theme="snow"
            value={courseData.description}
            onChange={(value) => handleChange("description", value)}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <select
            value={courseData.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="mt-1 block w-full border rounded-md px-3 py-2"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="custom">Other (Custom)</option>
          </select>
          {courseData.category === "custom" && (
            <input
              type="text"
              onChange={(e) => handleChange("category", e.target.value)}
              placeholder="Enter custom category"
              className="mt-2 block w-full border rounded-md px-3 py-2"
            />
          )}
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
          <input
            type="number"
            value={courseData.price || ""}
            onChange={(e) => handleChange("price", e.target.value)}
            className="mt-1 block w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Duration</label>
          <input
            type="text"
            value={courseData.duration || ""}
            onChange={(e) => handleChange("duration", e.target.value)}
            className="mt-1 block w-full border rounded-md px-3 py-2"
          />
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Difficulty Level</label>
          <div className="flex gap-4 mt-2">
            {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
              <label key={lvl} className="flex items-center space-x-2">
                <input
                  type="radio"
                  value={lvl}
                  checked={courseData.level === lvl}
                  onChange={(e) => handleChange("level", e.target.value)}
                />
                <span>{lvl}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Thumbnail */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Course Thumbnail</label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {courseData.coverImage && typeof courseData.coverImage === "string" && (
            <img
              src={courseData.coverImage}
              alt="Current Thumbnail"
              className="mt-3 h-40 rounded-md border"
            />
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-indigo-600 text-white rounded-md px-4 py-2 font-semibold hover:bg-indigo-700 disabled:opacity-50"
        >
          {saving ? "Updating..." : "Update Course & Edit Lessons"}
        </button>
      </form>
    </div>
  );
}
