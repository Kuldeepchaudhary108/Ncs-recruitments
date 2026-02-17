import React from "react";
import bgImage from "../assets/BG.png";
import texture from "../assets/bg2.jpg";
import ncsLogo from "../assets/ncs-logo.png"; // import the logo

export default function HeroPage() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center text-center relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Dark Overlay for cinematic feel */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex items-center justify-start p-4 z-20">
        <img src={ncsLogo} alt="NCS Logo" className="h-12 sm:h-10" />
      </nav>

      {/* Content */}
      <div className="relative -top-24">
        {/* Title */}
        <h1 className="font-shuriken text-black text-2xl sm:text-6xl md:text-5xl tracking-wider drop-shadow-[0_5px_15px_rgba(212,175,55,0.9)]">
          RECRUITMENT
        </h1>

        <h2 className="font-shuriken text-black text-3xl sm:text-5xl md:text-6xl mt-2 drop-shadow-[0_5px_15px_rgba(212,175,55,0.9)]">
          2026
        </h2>
      </div>

      <div className="relative z-10 top-12 flex flex-col items-center px-4">
        {/* Subtitle */}
        <p className="text-beige text-lg sm:text-xl md:text-2xl mt-12 font-serif tracking-wide">
          The Journey Begins Here
        </p>

        {/* Button */}
        <div className="border-2 border-borderRed rounded-md  shadow-md animate-pulse mt-2">
          <button
            className="m-[2px] px-5 py-2 text-lg font-semibold text-deepBrown"
            style={{
              backgroundImage: `url(${texture})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            BEGIN YOUR JOURNEY
          </button>
        </div>
      </div>
    </div>
  );
}
