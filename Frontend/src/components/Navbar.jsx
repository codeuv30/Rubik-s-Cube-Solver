
import React from "react";

const Navbar = () => {
  const navLinks = ["Solver", "Learn", "Algorithms", "About"];

  return (
    <nav className="w-full">
      <div className="h-16 w-full bg-white border border-black/10 shadow-sm px-8 flex items-center justify-between">

        {/* LEFT - Logo */}
        <div className="flex items-center gap-3">
          <div className="grid grid-cols-2 gap-[3px]">
            <span className="w-2.5 h-2.5 bg-[#388B70] rounded-[2px]" />
            <span className="w-2.5 h-2.5 bg-[#F5C542] rounded-[2px]" />
            <span className="w-2.5 h-2.5 bg-[#D65B50] rounded-[2px]" />
            <span className="w-2.5 h-2.5 border-2 border-[#252525] rounded-[2px]" />
          </div>

          <h1 className="text-lg font-semibold text-[#172033]">
            Cube Solver
          </h1>
        </div>

        {/* CENTER - Navigation */}
        <div className="flex items-center gap-2">
          {navLinks.map((link, index) => (
            <button
              key={link}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
                ${
                  index === 0
                    ? "bg-[#EAF2EF] text-[#245B4B]"
                    : "text-[#525866] hover:bg-gray-100"
                }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* RIGHT - Controls */}
        <div className="flex items-center gap-2">
          <button className="h-10 px-4 flex items-center gap-2 border border-[#E5E1D9] rounded-xl text-sm text-[#303846] hover:bg-gray-50 transition-colors">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>

            Face Labels: On
          </button>

          <button className="w-10 h-10 flex items-center justify-center border border-[#E5E1D9] rounded-xl text-[#303846] hover:bg-gray-50 transition-colors">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            </svg>
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
