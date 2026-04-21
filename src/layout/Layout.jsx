import { Outlet } from "react-router-dom";

import Sidebar from "../components/common/Sidebar";
import { useTheme } from "../context/ThemeContext";
import Header from "../components/common/Header";

export default function Layout() {
  const { darkMode, sidebarOpen } = useTheme();

  return (
    <div
      className={`flex h-screen overflow-hidden ${darkMode ? "bg-[#0a0f1e]" : "bg-[#f8faff]"}`}
    >
      <Sidebar />

      {/* Main content area */}
      <div
        className={`
          flex-1 flex flex-col min-w-0 overflow-hidden
          transition-all duration-300 ease-in-out
          ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}
        `}
      >
        <Header />

        <main
          className={`flex-1 overflow-y-auto p-4 md:p-6 ${darkMode ? "text-slate-100" : "text-slate-700"}`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
