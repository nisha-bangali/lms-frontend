// src/pages/Instructor/InstructorProfile.jsx
import React, { useContext, useRef, useState } from "react";
import { Mail, BookOpen, Star, Users, Plus } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import EditProfile from "../EditProfile"
import EditUserAvatar from "../../components/EditUserAvatar";

const InstructorProfile = () => {
  const { user } = useContext(AuthContext);


  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 mt-20 relative">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        {/* Avatar with Edit Button */}
        <EditUserAvatar />

        {/* Info */}
        <div className="flex-1 text-center md:text-left space-y-3 mt-5">
          <h3 className="text-2xl font-bold text-gray-900">{user?.name}</h3>
          <p className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
            <Mail size={18} className="text-blue-500" /> {user?.email}
          </p>
        </div>
      </div>

      {/* Bio */}
      <div className="ml-5 mt-10">
        <h2 className="text-lg font-semibold text-blue-900">About Me</h2>
        <p className="mt-2 text-gray-700 leading-relaxed">
          {user?.bio || "No bio provided yet."}
        </p>
      </div>

      {/* <button className="bg-blue-500 text-white px-4 py-2 rounded m-5">Edit Profile</button> */}
      <EditProfile />

      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-6 mt-10 text-center">
        <div className="p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
          <BookOpen className="mx-auto text-blue-500 mb-2" size={28} />
          <h4 className="text-xl font-bold text-gray-900">25+</h4>
          <p className="text-gray-600 text-sm">Courses</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
          <Users className="mx-auto text-green-500 mb-2" size={28} />
          <h4 className="text-xl font-bold text-gray-900">10k+</h4>
          <p className="text-gray-600 text-sm">Students</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition">
          <Star className="mx-auto text-yellow-500 mb-2" size={28} />
          <h4 className="text-xl font-bold text-gray-900">4.8/5</h4>
          <p className="text-gray-600 text-sm">Rating</p>
        </div>
      </div>
    </div>
  );
};

export default InstructorProfile;
