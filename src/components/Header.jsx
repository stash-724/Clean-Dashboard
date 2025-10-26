// src/components/Header.jsx
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon } from "lucide-react";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <header
      role="banner"
      aria-label="Main header"
      className="w-[948px] h-[68px] justify-between flex items-center py-5 px-7 absolute left-[212px] opacity-100 border-b border-[#1C1C1C1A]
                 bg-white text-black dark:bg-[#0D0D0D] dark:text-white transition-colors duration-300"
    >
      <div className="flex gap-2 rounded-lg opacity-100">
        <div className="flex gap-2">
          <img
            className="p-1 rounded-lg cursor-pointer hover:bg-[#1C1C1C0D] dark:hover:bg-white/10"
            src="./src/assets/Collapse.svg"
            alt="Sidebar Collapse"
          />
          <img
            className="p-1 rounded-lg cursor-pointer hover:bg-[#1C1C1C0D] dark:hover:bg-white/10"
            src="./src/assets/Star.svg"
            alt="Starred"
          />
        </div>
        <div className="flex items-center justify-center gap-2 rounded-lg opacity-100">
          <span className="px-2 py-1 rounded-lg cursor-pointer font-inter text-sm font-normal leading-5 text-[#1C1C1C66] dark:text-white/70 hover:bg-[#1C1C1C0D] dark:hover:bg-white/10">
            Dashboards
          </span>
          <span className="font-inter rounded-lg cursor-pointer text-sm font-normal leading-5 text-[#1C1C1C66] dark:text-white/70 hover:bg-[#1C1C1C0D] dark:hover:bg-white/10">
            /
          </span>
          <span className="px-2 py-1 rounded-lg cursor-pointer font-inter text-sm font-normal leading-5 text-[#1C1C1C] dark:text-white hover:bg-[#1C1C1C0D] dark:hover:bg-white/10">
            Default
          </span>
        </div>
      </div>

      <div className="flex gap-5 opacity-100">
        <div className="flex px-2 gap-14 justify-between items-center rounded-lg bg-[#1C1C1C0D] dark:bg-white/10 hover:bg-[#1C1C1C0D] dark:hover:bg-white/20 transition-colors">
          <div role="search" aria-label="Search bar" className="flex py-1 gap-1">
            <img src="./src/assets/Search.svg" alt="Search" />
            <span className="align-top rounded-lg cursor-pointer font-inter text-sm font-normal leading-5 text-[#1C1C1C33] dark:text-white/50">
              Search
            </span>
          </div>
          <img className="py-1" src="./src/assets/Text.svg" alt="Text" />
        </div>

        <div className="gap-2 flex items-center">
          <button
            onClick={toggleTheme}
            className="p-1 rounded-lg cursor-pointer hover:bg-[#1C1C1C0D] dark:hover:bg-white/10 transition-colors"
          >
            {isDarkMode ? (
              <Sun size={18} className="text-white" />
            ) : (
              <Moon size={18} className="text-black" />
            )}
          </button>

          <img
            className="p-1 rounded-lg cursor-pointer hover:bg-[#1C1C1C0D] dark:hover:bg-white/10"
            src="./src/assets/rewind.svg"
            alt="Notifications"
          />
          <img
            className="p-1 rounded-lg cursor-pointer hover:bg-[#1C1C1C0D] dark:hover:bg-white/10"
            src="./src/assets/bell.svg"
            alt="History"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
