import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactQuill from "react-quill-new";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";


const categories = ["Programming", "Design", "Marketing", "Business", "Photography", "Music"];

export default function CreateCourse() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [level, setLevel] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {url} = useContext(AuthContext)

  const navigate = useNavigate();

  const handleThumbnailChange = (e) => {
    setCoverImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("duration", duration);
      formData.append("level", level);
      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      const res = await fetch(`${url}/api/courses/`, {
        method: "POST",
        credentials: "include", 
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to create course");
      }

      const data = await res.json();

      toast.success('Course Created ✅');
      console.log("Created Course:", data);
      
      const courseId = data._id;
      // Navigate to Add Lessons page
      navigate(`/instructor/createcourse/addlessons?courseId=${courseId}`);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h1 className="text-3xl font-semibold mb-6 text-gray-800">Publish New Course</h1>
      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Course Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Course Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter course title"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description <span className="text-red-500">*</span>
          </label>
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            className="mt-1 bg-white rounded-md"
            placeholder="Write a brief description..."
            modules={{
              toolbar: [
                [{ header: [1, 2, 3, false] }],
                ["bold", "italic", "underline", "strike"],
                [{ color: [] }, { background: [] }],
                [{ list: "ordered" }, { list: "bullet" }],
                ["link", "image"],
                ["clean"],
              ],
            }}
          />
        </div>

        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2"
            required
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="custom">Other (Custom)</option>
          </select>

          {category === "custom" && (
            <input
              type="text"
              placeholder="Enter custom category"
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2"
              required
            />
          )}
        </div>

        {/* Price */}
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">
            Price (₹)
          </label>
          <input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter course price"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        {/* Duration */}
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
            Duration
          </label>
          <input
            id="duration"
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="e.g. 10 hours, 4 weeks"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>

        {/* Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Difficulty Level <span className="text-red-500">*</span>
          </label>
          <div className="mt-2 space-x-4 flex">
            {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
              <label key={lvl} className="inline-flex items-center">
                <input
                  type="radio"
                  name="difficulty"
                  value={lvl}
                  checked={level === lvl}
                  onChange={(e) => setLevel(e.target.value)}
                  className="h-4 w-4 text-indigo-600 border-gray-300"
                />
                <span className="ml-2 text-sm text-gray-700">{lvl}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Thumbnail Upload */}
        <div>
          <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700">
            Course Thumbnail (optional)
          </label>
          <input
            id="coverImage"
            type="file"
            accept="image/*"
            onChange={handleThumbnailChange}
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
          />
          {coverImage && (
            <p className="mt-2 text-sm text-gray-600">Selected file: {coverImage.name}</p>
          )}
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Course & Add Lessons"}
          </button>
        </div>
      </form>
    </div>
  );
}
