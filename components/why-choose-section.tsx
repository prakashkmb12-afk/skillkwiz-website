import Link from "next/link";

const features = [
  {
    title: "Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    icon: "/images/homepage/books.gif",
  },
  {
    title: "Secure Testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    icon: "/images/homepage/guard.gif",
  },
  {
    title: "Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    icon: "/images/homepage/dollar.gif",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 bg-white text-white relative overflow-hidden">
      {/* Top dark-blue tech banner */}
      <div className="absolute top-0 left-0 right-0 h-[36%] bg-[#001a5c] z-0 overflow-hidden">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-85"
          aria-hidden="true"
        />
      </div>

      {/* Bottom dark-blue tech banner with globe */}
      <div className="absolute bottom-0 left-0 right-0 h-[36%] bg-[#001a5c] z-0 overflow-hidden">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-85"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 top-0 flex justify-center opacity-45 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-md"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 drop-shadow">
          Why Choose <span className="text-[#f6c648]">SkillKwiz</span> ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm md:text-base text-white/90">
          Discover our unique value propositions designed to enhance your
          recruitment strategy. Experience the difference SkillKwiz can make
          in your organization.
        </p>

        {/* Responsive 3-card row spanning the white middle band */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 items-stretch">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`bg-white rounded-xl p-6 text-gray-900 shadow-xl border border-gray-100 flex flex-col items-center text-center transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-2 hover:shadow-2xl ${
                index === 0
                  ? "md:-rotate-3"
                  : index === 2
                  ? "md:rotate-3"
                  : "md:-translate-y-3 md:scale-105 z-10"
              }`}
            >
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden mb-4 shrink-0">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-14 h-14 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center relative z-20 pt-2">
          <h3 className="text-2xl font-bold mb-3 drop-shadow">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm md:text-base text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#f2c622] transition-colors shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
