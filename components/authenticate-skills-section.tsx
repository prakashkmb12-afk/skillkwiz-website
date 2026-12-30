import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          {/* Left side tilted card pair */}
          <div className="grid grid-cols-2 gap-4 items-center">
            <div className="overflow-hidden rounded-xl shadow-lg transform -rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-300 ease-out hover:shadow-xl">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={320}
                height={420}
                className="w-full h-56 sm:h-64 object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-lg mt-8 transform rotate-2 hover:rotate-0 hover:-translate-y-2 transition-all duration-300 ease-out hover:shadow-xl">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={320}
                height={420}
                className="w-full h-56 sm:h-64 object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="text-center px-2">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side tilted card pair */}
          <div className="grid grid-cols-2 gap-4 items-center">
            <div className="overflow-hidden rounded-xl shadow-lg mt-8 transform -rotate-2 hover:rotate-0 hover:-translate-y-2 transition-all duration-300 ease-out hover:shadow-xl">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={320}
                height={420}
                className="w-full h-56 sm:h-64 object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-lg transform rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-300 ease-out hover:shadow-xl">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={320}
                height={420}
                className="w-full h-56 sm:h-64 object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
