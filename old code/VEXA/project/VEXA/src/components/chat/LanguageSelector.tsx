import React, { useState } from "react";

interface Language {
  code: string;
  name: string;
  flag: React.ReactNode;
}

export const LanguageSelector: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>({
    code: "en",
    name: "English",
    flag: (
      <svg
        width="25"
        height="25"
        viewBox="0 0 25 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "32px", height: "24px" }}
      >
        <g clipPath="url(#clip0_49_11414)">
          <path d="M-3.5 0.012207H28.5V24.0122H-3.5" fill="#BD3D44" />
          <path
            d="M-3.5 2.77734H28.5H-3.5ZM-3.5 6.46234H28.5H-3.5ZM-3.5 10.1623H28.5H-3.5ZM-3.5 13.8623H28.5H-3.5ZM-3.5 17.5623H28.5H-3.5ZM-3.5 21.2623H28.5H-3.5Z"
            fill="#612A74"
          />
          <path
            d="M-3.5 2.77734H28.5M-3.5 6.46234H28.5M-3.5 10.1623H28.5M-3.5 13.8623H28.5M-3.5 17.5623H28.5M-3.5 21.2623H28.5"
            stroke="white"
            strokeWidth="1.85"
          />
          <path d="M-3.5 0.012207H14.74V12.9372H-3.5" fill="#192F5D" />
        </g>
        <defs>
          <clipPath id="clip0_49_11414">
            <rect
              width="32"
              height="24"
              fill="white"
              transform="translate(-3.5 0.012207)"
            />
          </clipPath>
        </defs>
      </svg>
    ),
  });

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      <button
        onClick={toggleDropdown}
        className="flex items-center shadow-[0px_0px_0px_1px_rgba(107,51,118,0.20)_inset,0px_1px_2px_0px_rgba(103,48,117,0.05)] bg-[#F7F4F2] p-1.5 rounded-xl"
        aria-label="Select language"
        aria-expanded={isOpen}
      >
        <div className="w-6 h-6 border flex items-center justify-center rounded-xl border-solid border-[#E1E1E1]">
          {selectedLanguage.flag}
        </div>
        <svg
          width="17"
          height="17"
          viewBox="0 0 17 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          style={{ width: "16px", height: "16px", stroke: "#39004D" }}
        >
          <path
            d="M4.5 6.01221L8.5 10.0122L12.5 6.01221"
            stroke="#39004D"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 right-0 bg-white shadow-lg rounded-lg py-2 z-10 min-w-[150px]">
          <ul className="text-sm">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
              <span className="w-5 h-4 flex-shrink-0">
                {selectedLanguage.flag}
              </span>
              <span>English</span>
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
              <span className="w-5 h-4 flex-shrink-0">
                <svg
                  width="20"
                  height="15"
                  viewBox="0 0 20 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="20" height="5" fill="#0055A4" />
                  <rect y="5" width="20" height="5" fill="white" />
                  <rect y="10" width="20" height="5" fill="#EF4135" />
                </svg>
              </span>
              <span>Français</span>
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2">
              <span className="w-5 h-4 flex-shrink-0">
                <svg
                  width="20"
                  height="15"
                  viewBox="0 0 20 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="20" height="5" fill="black" />
                  <rect y="5" width="20" height="5" fill="#DD0000" />
                  <rect y="10" width="20" height="5" fill="#FFCE00" />
                </svg>
              </span>
              <span>Deutsch</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};
