import React from "react";
import ncsLogo from "../assets/ncs-logo.png";

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-30">
      <div className="flex items-center justify-between px-6 py-4 bg-black/20 backdrop-blur-sm">
        {/* Left Logo */}
        <div className="flex items-center gap-3">
          <img src={ncsLogo} alt="NCS Logo" className="h-10 w-auto" />
        </div>

        {/* Right Menu */}
        <ul className="flex items-center gap-8 text-beige font-serif text-sm tracking-widest">
          <li className="font-shuriken cursor-pointer hover:text-primaryRed transition duration-300">
            ABOUT US
          </li>

          <li className="font-shuriken cursor-pointer hover:text-primaryRed transition duration-300">
            REGISTER
          </li>

          {/* Use PROFILE instead of REGISTER after login */}
          {/* <li className="cursor-pointer hover:text-primaryRed transition duration-300">
            PROFILE
          </li> */}
        </ul>
      </div>
    </nav>
  );
}
