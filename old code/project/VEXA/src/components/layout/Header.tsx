import React from "react";
import { Link } from "react-router-dom";

export const Header: React.FC = () => {
  return (
    <header className="flex w-full justify-between items-center px-[120px] py-9 border-b-[#D0CAC5] border-b border-solid max-md:px-[60px] max-md:py-6 max-sm:px-5 max-sm:py-4">
      <Link
        to="/"
        className="flex items-center gap-3.5 max-sm:justify-center max-sm:w-full"
      >
        <img src="https://cdn.builder.io/api/v1/image/assets/TEMP/69a9d52834073e8742f4a7a054493121bbccaeec?placeholderIfAbsent=true" className="w-12 h-12" alt="Vexa Logo" />
        <div className="text-[#612A74] text-[32px] font-semibold">Vexa</div>
      </Link>

      <Link 
        to="/contact" 
        className="flex items-center text-[#F3EEE9] text-base font-bold gap-2 bg-[#612A74] px-6 py-4 rounded-[36px_36px_8px_36px] max-md:text-sm max-md:px-5 max-md:py-3 max-sm:hidden"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="contact-icon"
        >
          <path
            d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
            stroke="#F3EEE9"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Contact us</span>
      </Link>
    </header>
  );
};
