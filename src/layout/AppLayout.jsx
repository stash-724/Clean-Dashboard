// src/layout/AppLayout.jsx
import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Rightbar from "../components/Rightbar";
import Dashboard from "../components/Dashboard";

const AppLayout = () => {
  return (
    <div className="relative w-[1440px] min-h-screen mx-auto bg-white text-black dark:bg-[#0D0D0D] dark:text-white transition-colors duration-300">
      <aside className="absolute left-0 top-0">
        <Sidebar />
      </aside>

      <div
        className="absolute ml-[212px] mt-[68px] flex flex-col"
        style={{
          width: "892px",
          height: "970px",
          gap: "28px",
          opacity: 1,
        }}
      >
        <Dashboard />
      </div>

      <aside className="absolute top-0">
        <Rightbar />
      </aside>

      <header className="absolute top-0 left-0 right-0 z-10">
        <Header />
      </header>
    </div>
  );
};

export default AppLayout;
