import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import avatarImage from "../assets/avatar.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, loading } = useContext(AuthContext);

  if (loading) return null;

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="flex items-center space-x-2 text-blue-600 text-2xl font-bold"
            >
              <i className="fas fa-graduation-cap"></i>
              <span>EduLearn</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link
              to="/courses"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Courses
            </Link>

            {/* If user logged in */}
            {user ? (
              user.role === "student" ? (
                // Student => Dropdown
                <div className="relative inline-block text-left">
                  <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none"
                  >
                    <img
                      src={user.avatarImage || avatarImage}
                      alt="avatar"
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-700">
                      {user.name || "User"}
                    </span>
                    <svg
                      className="w-4 h-4 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Dropdown */}
                  {isOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50">
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsOpen(false)}
                      >
                        Profile
                      </Link>
                      <Link
                        to="/my-courses"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsOpen(false)}
                      >
                        My Learning
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setIsOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // Instructor => Only Dashboard button
                <div className="flex items-center gap-4">
                  <Link
                    to="/instructor"
                    className=" text-blue-600 px-4 py-2"
                  >
                   Instructor Dashboard
                  </Link>
                </div>
              )
            ) : (
              <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
                <Link to="/register">Create Account</Link>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 space-y-2">
          <Link to="/" className="block text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link
            to="/courses"
            className="block text-gray-700 hover:text-blue-600"
          >
            Courses
          </Link>

          {user ? (
            user.role === "student" ? (
              <>
                <Link
                  to="/profile"
                  className="block text-gray-700 hover:text-blue-600"
                >
                  Profile
                </Link>
                <Link
                  to="/my-courses"
                  className="block text-gray-700 hover:text-blue-600"
                >
                  My Learning
                </Link>
                <button
                  onClick={logout}
                  className="w-full text-left text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/instructor/dashboard"
                  className="block text-black px-4 py-2 rounded "
                >
                 Instructor Dashboard
                </Link>
             
              </>
            )
          ) : (
            <Link
              to="/register"
              className="block text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
            >
              Create Account
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
