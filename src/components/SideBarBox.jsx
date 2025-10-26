import React, { useState } from "react";
import { motion } from "framer-motion";

const SideBarBox = ({ Heading, Tabs }) => {
  const [selected, setSelected] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="flex flex-col pb-3 gap-1">
      {/* Heading */}
      <div className="px-3 py-1 rounded-lg flex items-center">
        <span className="font-inter text-sm font-normal leading-5 text-[#1C1C1C66]">
          {Heading}
        </span>
      </div>

      {/* Tabs */}
      {Tabs.map((tab) => {
        const isSelected = selected === tab.id;
        const isOpen = openMenu === tab.id;

        const handleClick = () => {
          if (tab.subMenu) {
            setOpenMenu(isOpen ? null : tab.id);
          } else {
            setSelected(tab.id);
            setOpenMenu(null);
          }
        };

        return (
          <div key={tab.id} className="flex flex-col">
            <motion.button
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
              onClick={handleClick}
              className={`flex items-center justify-between py-1 rounded-lg transition-colors
                ${isSelected && Heading === "Dashboards"
                  ? "bg-[#1C1C1C0D]"
                  : "bg-white hover:bg-[#1C1C1C0A]"
                }`}
            >
              {/* Left section */}
              <div className="flex items-center gap-2">
                {/* Left indicator */}
                <div className="w-5 h-5 flex items-center justify-center">
                  {Heading === "Dashboards" ? (
                    isSelected ? (
                      <img src="./src/assets/Selected.svg" alt="selected" className={`opacity-100 h-5 w-5`} />
                    ) : (
                      <img src="./src/assets/RightLineArrow.svg" alt="selected" className={`ml-3 mt-0.5 opacity-100 hover:opactity-0 h-4 w-4`} />
                    )
                  ) : (
                    (isOpen || isSelected) ? (
                      <img src="./src/assets/ArrowLineDown.svg" alt="selected" className={`ml-3 mt-0.5 opacity-100 hover:opactity-100 h-4 w-4`} />
                    ) : (
                      <img src="./src/assets/RightLineArrow.svg" alt="selected" className={`ml-3 mt-0.5 opacity-100 hover:opactity-0 h-4 w-4`} />
                    )
                  )}
                </div>

                {/* Icon + Label */}
                <div className="flex items-center gap-1">
                  <img src={tab.src} alt={tab.alt} className="h-5 w-5" />
                  <span className="font-inter text-sm font-normal leading-5 text-[#1C1C1C]">
                    {tab.label}
                  </span>
                </div>
              </div>

            </motion.button>

            {/* Submenu (shown when open) */}
            {tab.subMenu && isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-1 mt-1"
              >
                {tab.subMenuItems.map((item, index) => (
                  <button
                    key={index}
                    className="flex items-center ml-11 px-2 py-1 rounded-lg transition-colors
                   bg-white hover:bg-[#1C1C1C0A]"
                  >
                    {/* Submenu text */}
                    <span className="font-inter text-sm font-normal leading-5 text-[#1C1C1C]">
                      {item}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SideBarBox;
