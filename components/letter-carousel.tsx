"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  title: string;
  alt: string;
  image: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    alt: "Drivers License verification",
    image: "/images/homepage/Carousel/Drivers License.jpg",
  },
  {
    title: "Quiz Excellence",
    alt: "Pick a laptop assessment",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
  },
  {
    title: "Learning Journey",
    alt: "Secure testing center",
    image: "/images/homepage/Carousel/Secure Center.jpg",
  },
  {
    title: "Hiring Simplified",
    alt: "Skill Library",
    image: "/images/homepage/Carousel/Skill Library.jpg",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="relative min-h-[420px] sm:min-h-[470px] md:min-h-[520px] w-full bg-white">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-white py-8 px-4 transition-all duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0 z-10"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full pointer-events-none z-0"
                  : "opacity-0 translate-x-full pointer-events-none z-0"
              }`}
              aria-hidden={index !== currentSlide}
            >
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-[#2563EB] via-[#7C8E7A] to-[#FACC15] bg-clip-text text-transparent tracking-tight mb-6">
                {slide.title}
              </h3>
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full max-w-[680px] h-[280px] sm:h-[320px] md:h-[360px] object-contain mx-auto rounded-xl"
              />
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 border border-gray-200 p-2 rounded-full shadow-md z-20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 border border-gray-200 p-2 rounded-full shadow-md z-20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              key={slide.alt}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-gray-300 w-2.5 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.alt}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
