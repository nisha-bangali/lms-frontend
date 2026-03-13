import React, { useContext, useRef, useState } from 'react'
import { AuthContext } from "../context/AuthContext";
import avatarImage from "../assets/avatar.jpg";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";



const EditUserAvatar = () => {

  const { user, url } = useContext(AuthContext);
  const fileInputRef = useRef(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatarUrl || avatarImage);
  const [loading, setLoading] = useState(false);

  // Trigger file picker
  const handleEditClick = () => {
    fileInputRef.current?.click();
  };

  // Handle file selection + preview + upload
  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Preview image immediately
    const previewUrl = URL.createObjectURL(file);
    setAvatarPreview(previewUrl);

    // Upload image
    await updateAvatarImage(file);
  };

  // API call to update avatar
  const updateAvatarImage = async (file) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("avatarUrl", file);

      const response = await fetch(url + "/api/user/updateUserAvatar", {
        method: "PATCH",
        body: formData,
        credentials: "include", // if using cookies/session

      });

      const data = await response.json();

      if (response.ok) {
        // If backend returns new avatar URL, update preview
        if (data.avatarUrl) {
          setAvatarPreview(data.avatarUrl);
        }
        toast.success('Profile update successfully');
      } else {
        console.error("Failed to update avatar:", data.message);
        toast.error(data.message || "Failed to update avatar");
      }
    } catch (error) {
      console.error("Error updating avatar:", error);
      toast.error('Something went wrong while updating avatar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="relative">
        <img
          src={avatarPreview}
          alt="Instructor Avatar"
          className="w-32 h-32 rounded-full border-4 border-blue-100 shadow-md object-cover"
        />

        {/* Hidden File Input */}
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Edit / Upload Button */}
        <button
          onClick={handleEditClick}
          className="absolute bottom-1 right-1 bg-blue-600 text-white rounded-full p-2 shadow hover:bg-blue-700 transition"
          disabled={loading}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  )
}

export default EditUserAvatar
