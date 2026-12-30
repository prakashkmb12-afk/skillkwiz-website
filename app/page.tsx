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
      <section className="relative w-full -mt-16 min-h-[600px] lg:h-[calc(100vh-16px)] max-h-[780px] flex flex-col justify-between overflow-hidden bg-white">
        {/* Dark Blue Tech Background */}
        <div className="relative w-full rounded-b-[32px] overflow-hidden pt-24 md:pt-28 pb-36 md:pb-44">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt="Tech network background"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#071B44]/55" />

          <div className="relative z-20 max-w-[1280px] mx-auto px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Text Column */}
            <div className="max-w-[600px] text-left">
              <h1 className="text-3xl sm:text-4xl md:text-[50px] font-bold text-white leading-[1.12] tracking-tight">
                Master Your Skills with
                <br />
                Engaging Quizzes!
              </h1>
              <p className="mt-4 text-base md:text-[19px] text-white/90 leading-[1.45] max-w-[500px]">
                Interactive, fun, and personalized learning designed to boost your
                knowledge effortlessly.
              </p>
              <a
                href="#login"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F44B68] hover:bg-[#e13b58] text-white font-semibold text-base px-8 py-2.5 shadow-md transition"
              >
                Get Started
              </a>
            </div>

            {/* Right Rotating Globe */}
            <img
              src="/images/homepage/home_globe.gif"
              alt="Global skill assessment"
              className="w-48 h-48 sm:w-56 sm:h-56 md:w-[260px] md:h-[260px] object-contain shrink-0"
            />
          </div>
        </div>

        {/* 3D Figures Overlapping Bottom Edge of Blue Section */}
        <div className="relative z-30 w-full -mt-36 sm:-mt-44 md:-mt-52 pointer-events-none">
          <img
            src="/images/homepage/call-center.png"
            alt="Candidates taking skill assessments"
            className="w-full max-w-[1100px] mx-auto h-auto max-h-[260px] md:max-h-[300px] object-contain object-bottom block"
          />
        </div>

        {/* Bottom-Left Orange Ribbon Banner */}
        <div
          className="absolute bottom-3 left-0 z-40 bg-[#EC8F1A] text-white font-semibold text-base md:text-xl leading-snug text-center px-8 md:px-12 py-3.5 md:py-4 pr-12 md:pr-16 shadow-md"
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
