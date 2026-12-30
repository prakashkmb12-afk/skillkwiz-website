"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  const [scrollStage, setScrollStage] = useState(0);
  const [isCallCenterVisible, setIsCallCenterVisible] = useState(false);
  const globeRef = useRef<HTMLDivElement>(null);
  const callCenterRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setScrollStage(0);
      } else if (scrollY < 400) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.2,
      rootMargin: "-100px",
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.target === callCenterRef.current) {
          setIsCallCenterVisible(entry.isIntersecting);
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions
    );

    if (callCenterRef.current) {
      observer.observe(callCenterRef.current);
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Wrapper */}
      <div className="relative w-full overflow-hidden bg-white">
        {/* Dark Blue Tech Background Section */}
        <section
          ref={heroRef}
          className="relative w-full -mt-16 pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-48 bg-[#001a5c] text-white overflow-hidden rounded-b-[2rem] z-10"
        >
          {/* Dark Blue Plexus/Network Background */}
          <Image
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-95"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#001a5c]/70 via-[#00246b]/40 to-[#001a5c]/60 z-0"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-30">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Left Side Hero Content */}
              <div className="max-w-xl text-center lg:text-left relative z-30">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
                  Master Your Skills with
                  <br />
                  Engaging Quizzes!
                </h1>
                <p className="text-base sm:text-lg text-white/90 mb-8 leading-relaxed">
                  Interactive, fun, and personalized learning designed to boost
                  your knowledge effortlessly.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#ff4d6d] hover:bg-[#e63e5d] text-white px-9 py-3 rounded-full font-semibold transition-colors shadow-lg"
                >
                  Get Started
                </Link>
              </div>

              {/* Right Side Rotating Globe */}
              <div ref={globeRef} className="flex justify-center items-center shrink-0">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform globe"
                  width={360}
                  height={360}
                  className="w-64 h-64 md:w-80 md:h-80 object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Foreground 3D Figures Overlapping Dark Blue Bottom Edge + Orange Ribbon */}
        <div
          ref={callCenterRef}
          className="relative w-full -mt-24 md:-mt-36 lg:-mt-44 z-20 pointer-events-none"
        >
          <Image
            src="/images/homepage/call-center.png"
            alt="3D figures wearing orange headphones with orange laptops"
            width={1400}
            height={700}
            className="w-full max-w-[1400px] mx-auto h-auto object-cover"
            priority
          />

          {/* Bottom-Left Orange Ribbon Banner */}
          <div
            className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 z-30 bg-[#F59E0B] text-white font-semibold text-sm sm:text-base md:text-xl px-6 sm:px-8 py-3 sm:py-4 pr-10 sm:pr-14 shadow-lg pointer-events-auto"
            style={{
              clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)",
            }}
          >
            SkillKwiz – Verified Skills,
            <br />
            Simplified Hiring
          </div>
        </div>

        {/* 4-Slide Banner Carousel */}
        <div className="relative z-20 bg-white pt-8 pb-12">
          <LetterCarousel />
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
