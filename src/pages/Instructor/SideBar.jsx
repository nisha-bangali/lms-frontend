

import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Sidebar = () => {
  const { logout } = useContext(AuthContext);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded ${isActive ? "bg-gray-700 text-white" : "hover:bg-gray-800"}`;

  return (
    <aside className="bg-gray-900 text-white mt-15">
      {/* Mobile (top bar) */}
      <nav className="flex sm:hidden justify-around px-2 py-3 shadow-md">
        <NavLink to="profile" className={linkClass}>Profile</NavLink>
        <NavLink to="dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="createcourse" className={linkClass}>Create</NavLink>
        <button onClick={logout} className="px-3 py-2 rounded hover:bg-red-600">Logout</button>
      </nav>

      {/* Desktop (sidebar) */}
      <nav className="hidden sm:flex sm:flex-col sm:w-64 sm:h-screen sm:p-6 sm:space-y-4">
        <NavLink to="profile" className={linkClass}>Profile</NavLink>
        <NavLink to="dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="createcourse" className={linkClass}>Create Course</NavLink>
        <button onClick={logout} className="px-3 py-2 rounded hover:bg-red-600 text-left">
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default Sidebar;
