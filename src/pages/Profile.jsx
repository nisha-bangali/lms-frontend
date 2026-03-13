
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";
import {  Mail, User, Info } from "lucide-react";
import ProfilePage from "./EditProfile";
import EditUserAvatar from "../components/EditUserAvatar";

const Profile = () => {
  const { user } = useContext(AuthContext);
  

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <p className="text-gray-600 text-lg bg-white px-6 py-4 rounded-xl shadow">
          🔑 Please login to see your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 mt-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md relative overflow-hidden"
      >
        {/* Decorative Blur */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-30"></div>

        {/* Avatar */}
        <div className="flex flex-col items-center relative z-10">
         <EditUserAvatar />
          <h2 className="text-2xl font-bold text-gray-800 mt-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" /> {user.name}
          </h2>
          <span className="mt-1 px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-full">
            {user.role?.toUpperCase()}
          </span>
        </div>

        {/* User Info */}
        <div className="mt-8 space-y-5">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-gray-800 font-medium">{user.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-gray-500 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Bio</p>
              <p className="text-gray-700 leading-snug">
                {user.bio || "No bio provided yet."}
              </p>
            </div>
          </div>
        </div>

        {/* Edit Button */}
        <div className="flex justify-center">
          <ProfilePage />
        </div>
        {/* <div className="mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            <Edit className="w-5 h-5" /> Edit Profile
          </motion.button>
        </div> */}
      </motion.div>
    </div>
  );
};

export default Profile;
