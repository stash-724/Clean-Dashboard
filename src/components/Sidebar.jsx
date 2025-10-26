// src\components\Sidebar.jsx
import { motion } from "framer-motion";
import SideBarBox from "./SideBarBox";

const DashBoardTabs = [
    { id: 1, label: "Default", src: "./src/assets/PieChart.svg", alt: "PieChart" },
    { id: 2, label: "eCommerce", src: "./src/assets/eCommerce.svg", alt:"ECommerce" },
    { id: 3, label: "Projects", src: "./src/assets/Projects.svg", alt:"Projects" },
    { id: 4, label: "Online Courses", src: "./src/assets/Courses.svg", alt:"Online Courses" },
];
const Pages = [
  {
    id: 1,
    label: "User Profile",
    src: "./src/assets/Profile.svg",
    alt: "Profile",
    subMenu: true,
    subMenuItems: ["Overview", "Projects", "Campaigns", "Documents", "Followers"],
  },
  { id: 2, label: "Account", src: "./src/assets/Account.svg", alt: "Account" },
  { id: 3, label: "Corporate", src: "./src/assets/Corporate.svg", alt: "Corporate" },
  { id: 4, label: "Blog", src: "./src/assets/Blog.svg", alt: "Blog" },
  { id: 5, label: "Social", src: "./src/assets/ChatsTeardrop.svg", alt: "Social" },
];

const Sidebar = () => {
  return (
    <aside className="flex flex-col h-screen w-[212px] py-5 px-4 gap-4 border-r border-[#1C1C1C1A] dark:border-white/10 bg-white dark:bg-[#121212] transition-colors">
      <div className="flex items-center gap-2 p-1 rounded-lg">
        <img src="./src/assets/IconSet.svg" alt="ByeWind Logo" className="w-6 h-6" />
        <span className="font-inter font-normal text-sm leading-5 text-[#1C1C1C] dark:text-white">
          ByeWind
        </span>
      </div>

      <div className="flex flex-col gap-1 pb-3">
        <div className="flex gap-2 rounded-lg">
          <button className="px-2 py-1 rounded-lg font-inter text-sm font-normal leading-5 text-[#1C1C1C66] dark:text-white/70 text-center">
            Favorites
          </button>
          <button className="px-2 py-1 rounded-lg font-inter text-sm font-normal leading-5 text-[#1C1C1C33] dark:text-white/50 text-center">
            Recently
          </button>
        </div>

        <div className="flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-black-5 dark:hover:bg-white/10 cursor-pointer">
          <div className="w-4 h-4 rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1C1C1C33] dark:bg-white/50" />
          </div>
          <span className="font-inter text-sm font-normal text-[#1C1C1C] dark:text-white leading-5">
            Overview
          </span>
        </div>

        <div className="flex items-center gap-1 w-[180px] h-7 px-2 py-1 rounded-lg hover:bg-black-5 dark:hover:bg-white/10 cursor-pointer">
          <div className="w-4 h-4 rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1C1C1C33] dark:bg-white/50" />
          </div>
          <span className="font-inter text-sm font-normal text-[#1C1C1C] dark:text-white leading-5">
            Projects
          </span>
        </div>
      </div>

      <SideBarBox Heading="Dashboards" Tabs={DashBoardTabs} />
      <SideBarBox Heading="Pages" Tabs={Pages} />
    </aside>
  );
};

export default Sidebar;
