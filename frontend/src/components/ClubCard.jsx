import React from "react";

export default function ClubCard({ title, description, gradient, icon }) {
  return (
    <div
      className="relative group rounded-2xl p-[1px] transition-all duration-500 hover:-translate-y-3"
      style={{
        background: gradient,
      }}
    >
      {/* Inner Card */}
      <div
        className="relative h-full border-y-0 border-2 border-[#8E2320] rounded-2xl bg-bgDark/80 backdrop-blur-md p-8 text-center
        shadow-[0_0_30px_rgba(0,0,0,0.6)]"
      >
        {/* Floating Icon */}
        <div className="absolute  -top-10 left-1/2 -translate-x-1/2">
          <div
            className="w-20 h-20 border-2 border-borderRed rounded-full flex items-center justify-center
            shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            style={{ background: gradient }}
          >
            <span className="text-3xl">{icon}</span>
          </div>
        </div>

        {/* Content */}
        <div className="pt-12 ">
          <h3 className="text-xl font-semibold text-lightBeige tracking-wide mb-3">
            {title}
          </h3>
          <p className="text-sm text-lightBeige/70 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Hover Glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
          transition duration-500 shadow-[0_0_40px_rgba(176,50,44,0.35)] pointer-events-none"
        />
      </div>
    </div>
  );
}
