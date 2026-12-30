"use client";

const rows = [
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
      "SkillKwiz seeks to benchmark people's skills in their chosen profession. We conduct skill testing in secure centers with candidate authentication. The skill reports will be available to you, so you no longer have to conduct technical interviews",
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
  return (
    <section className="bg-white py-16 md:py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        {rows.map((row, index) => (
          <div
            key={row.leftFront}
            className={`grid grid-cols-1 md:grid-cols-3 items-center gap-10 md:gap-12 ${
              index === 1 ? "mt-20 md:mt-24" : ""
            }`}
          >
            {/* Left Column: Stacked Tilted Cards */}
            <div className="relative w-[220px] sm:w-[250px] h-[300px] sm:h-[340px] mx-auto group">
              <img
                src={row.leftBack}
                alt={row.leftBackAlt}
                className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-lg opacity-90 rotate-6 translate-x-3 translate-y-2 transition-transform duration-300 group-hover:rotate-3"
              />
              <img
                src={row.leftFront}
                alt={row.leftFrontAlt}
                className="relative z-10 w-full h-full object-cover rounded-2xl shadow-xl -rotate-6 transition-transform duration-300 hover:rotate-0"
              />
            </div>

            {/* Center Column: Heading & Paragraph */}
            <div className="text-center px-2">
              <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-[#0F1E54] text-center leading-tight">
                Authenticate Skills,
                <br />
                Simplify Hiring
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#1E293B] text-center leading-relaxed max-w-[340px] mx-auto">
                {row.paragraph}
              </p>
            </div>

            {/* Right Column: Stacked Tilted Cards */}
            <div className="relative w-[220px] sm:w-[250px] h-[300px] sm:h-[340px] mx-auto group">
              <div className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl shadow-lg opacity-90 -rotate-6 -translate-x-3 translate-y-2 transition-transform duration-300 group-hover:-rotate-3">
                <img
                  src={row.rightBack}
                  alt={row.rightBackAlt}
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl shadow-xl rotate-6 transition-transform duration-300 hover:rotate-0">
                <img
                  src={row.rightFront}
                  alt={row.rightFrontAlt}
                  className="w-full h-full object-cover scale-110"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
