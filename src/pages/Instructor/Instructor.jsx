
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";

const Instructor = () => {
  return (
    <div className="flex flex-col sm:flex-row min-h-screen">
      {/* Sidebar (vertical on desktop, horizontal on mobile) */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-4 sm:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Instructor;
