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
      {/* Outer Hero Wrapper */}
      <div className="relative w-full overflow-hidden bg-white">
        {/* Dark Blue Tech Background */}
        <section
          ref={heroRef}
          className="relative w-full -mt-16 rounded-b-[30px] overflow-hidden pt-28 md:pt-32 pb-44 md:pb-56 bg-[#001a5c]"
        >
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center"
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-[1280px] mx-auto px-8 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left Text Block */}
            <div className="max-w-[600px] text-left">
              <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold text-white leading-[1.15] tracking-tight">
                Master Your Skills with
                <br />
                Engaging Quizzes!
              </h1>
              <p className="mt-5 text-lg md:text-[21px] text-white/90 font-normal leading-[1.45] max-w-[500px]">
                Interactive, fun, and personalized learning designed to boost
                your knowledge effortlessly.
              </p>
              <Link
                href="/services"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#F44B68] hover:bg-[#e13b58] text-white font-semibold text-base md:text-lg px-9 py-3 shadow-md transition"
              >
                Get Started
              </Link>
            </div>

            {/* Right Globe */}
            <img
              src="/images/homepage/home_globe.gif"
              alt="SkillKwiz globe"
              className="w-56 h-56 sm:w-64 sm:h-64 md:w-[320px] md:h-[320px] object-contain shrink-0 md:mr-4"
            />
          </div>
        </section>

        {/* Full-Width 3D Figures Row (Overlapping Bottom of Blue Section) */}
        <div
          ref={callCenterRef}
          className="relative z-30 w-full -mt-32 sm:-mt-44 md:-mt-56 pointer-events-none"
        >
          <img
            src="/images/homepage/call-center.png"
            alt="3D figures wearing orange headsets and typing on orange laptops"
            className="w-full h-auto block object-cover object-bottom"
          />
        </div>

        {/* Bottom-Left Orange Ribbon Banner */}
        <div
          className="absolute bottom-0 left-0 z-40 bg-[#EC8F1A] text-white font-semibold text-lg sm:text-xl md:text-[22px] leading-[1.3] text-center px-10 md:px-14 py-5 md:py-6 pr-16 md:pr-20"
          style={{ clipPath: "polygon(0 0, 100% 0, 88% 100%, 0 100%)" }}
        >
          SkillKwiz – Verified Skills,
          <br />
          Simplified Hiring
        </div>
      </div>

      {/* 4-Slide Banner Carousel */}
      <div className="relative z-20 bg-white pt-10 pb-12">
        <LetterCarousel />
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
