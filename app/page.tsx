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
      <section className="relative w-full bg-white overflow-x-clip">
        {/* Dark Blue Tech Background (Top ~60%) */}
        <div className="relative w-full rounded-b-[32px] overflow-hidden pt-28 md:pt-32 pb-36 sm:pb-48 md:pb-56">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt="Tech network background"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#071B44]/55" />

          <div className="relative z-20 max-w-[1280px] mx-auto px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left Text Column */}
            <div className="max-w-[600px] text-left">
              <h1 className="text-4xl sm:text-5xl md:text-[56px] font-bold text-white leading-[1.15] tracking-tight">
                Master Your Skills with
                <br />
                Engaging Quizzes!
              </h1>
              <p className="mt-5 text-lg md:text-[21px] text-white/90 leading-[1.45] max-w-[500px]">
                Interactive, fun, and personalized learning designed to boost your
                knowledge effortlessly.
              </p>
              <a
                href="#login"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#F44B68] hover:bg-[#e13b58] text-white font-semibold text-base md:text-lg px-9 py-3 shadow-md transition"
              >
                Get Started
              </a>
            </div>

            {/* Right Rotating Globe */}
            <img
              src="/images/homepage/home_globe.gif"
              alt="Global skill assessment"
              className="w-56 h-56 sm:w-64 sm:h-64 md:w-[320px] md:h-[320px] object-contain shrink-0"
            />
          </div>
        </div>

        {/* Full-Width 3D Figures Overlapping Bottom Edge of Blue Section */}
        <div className="relative z-30 w-full -mt-28 sm:-mt-40 md:-mt-52 pointer-events-none">
          <img
            src="/images/hero-figures.png"
            alt="Candidates taking skill assessments"
            className="w-full h-auto block object-cover object-bottom"
          />
        </div>

        {/* Bottom-Left Orange Ribbon Banner */}
        <div
          className="absolute bottom-0 left-0 z-40 bg-[#EC8F1A] text-white font-semibold text-base sm:text-lg md:text-[22px] leading-[1.3] text-center px-8 sm:px-12 md:px-16 py-4 sm:py-5 md:py-6 pr-14 sm:pr-20"
          style={{ clipPath: "polygon(0 0, 100% 0, 88% 100%, 0 100%)" }}
        >
          SkillKwiz – Verified Skills,
          <br />
          Simplified Hiring
        </div>
      </section>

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
