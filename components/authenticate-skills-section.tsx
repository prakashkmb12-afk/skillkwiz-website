"use client";

import { useEffect, useState } from "react";

const states = [
  {
    leftFront: "/images/homepage/skills_6.png",
    leftFrontAlt: "Man in suit facing glowing data screens",
    leftBack: "/images/homepage/skills_5.png",
    leftBackAlt: "Woman with glasses looking at tablet",
    rightFront: "/images/homepage/skills_1.png",
    rightFrontAlt: "Developer working on laptop at night",
    rightBack: "/images/homepage/skills_4.png",
    rightBackAlt: "Woman working at desk with lamp",
    paragraph:
      "SkillKwiz seeks to benchmark people's skills in their chosen profession. We conduct skill testing in secure centers with candidate authentication. The skill reports will be available to you, so you no longer have to conduct technical interviews.",
  },
  {
    leftFront: "/images/homepage/skills_5.png",
    leftFrontAlt: "Woman with glasses looking at tablet",
    leftBack: "/images/homepage/skills_6.png",
    leftBackAlt: "Man in suit facing glowing data screens",
    rightFront: "/images/homepage/skills_4.png",
    rightFrontAlt: "Woman working at desk with lamp",
    rightBack: "/images/homepage/skills_1.png",
    rightBackAlt: "Developer working on laptop at night",
    paragraph:
      "SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.",
  },
];

export default function AuthenticateSkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const current = states[activeIndex];

  return (
    <section className="bg-white py-16 md:py-24 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-10 md:gap-12">
        {/* Left Column: Stacked Tilted Cards */}
        <div
          className="relative w-[220px] sm:w-[250px] h-[300px] sm:h-[340px] mx-auto cursor-pointer"
          onClick={() => setActiveIndex((prev) => (prev === 0 ? 1 : 0))}
          title="Click to switch cards"
        >
          <img
            src={current.leftBack}
            alt={current.leftBackAlt}
            className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-lg opacity-90 rotate-6 transition-all duration-700 ease-in-out"
          />
          <img
            src={current.leftFront}
            alt={current.leftFrontAlt}
            className="relative z-10 w-full h-full object-cover rounded-2xl shadow-xl -rotate-6 transition-all duration-700 ease-in-out"
          />
        </div>

        {/* Center Column: Heading & Paragraph */}
        <div className="text-center px-2">
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-[#0F1E54] text-center leading-tight">
            Authenticate Skills,
            <br />
            Simplify Hiring
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#1E293B] text-center leading-relaxed max-w-[340px] mx-auto transition-opacity duration-500">
            {current.paragraph}
          </p>
        </div>

        {/* Right Column: Stacked Tilted Cards */}
        <div
          className="relative w-[220px] sm:w-[250px] h-[300px] sm:h-[340px] mx-auto cursor-pointer"
          onClick={() => setActiveIndex((prev) => (prev === 0 ? 1 : 0))}
          title="Click to switch cards"
        >
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl shadow-lg opacity-90 -rotate-6 transition-all duration-700 ease-in-out">
            <img
              src={current.rightBack}
              alt={current.rightBackAlt}
              className="w-full h-full object-cover scale-110"
            />
          </div>
          <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl shadow-xl rotate-6 transition-all duration-700 ease-in-out">
            <img
              src={current.rightFront}
              alt={current.rightFrontAlt}
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
