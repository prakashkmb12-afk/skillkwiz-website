"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <header className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-[86%] max-w-[920px] h-[76px] md:h-[88px] rounded-b-[30px] bg-[#3E6291]/90 backdrop-blur-sm shadow-md">
      <nav className="flex items-center justify-center md:justify-between h-full px-8 md:px-14 gap-8 text-white">
        {/* Left: SkillKwiz logo + text */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="SkillKwiz Logo"
            width={38}
            height={38}
            className="h-9 w-9 md:h-10 md:w-10 object-contain shrink-0"
            priority
          />
          <span className="text-xl font-bold text-white whitespace-nowrap group-hover:text-[#E9D28A] transition-colors">
            SkillKwiz
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 md:gap-8 text-lg md:text-[19px] font-medium">
          <Link
            href="/"
            className={`whitespace-nowrap pb-1 transition-colors ${
              pathname === "/"
                ? "text-[#E9D28A] border-b border-[#E9D28A]"
                : "text-white/95 hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`whitespace-nowrap pb-1 transition-colors ${
              pathname === "/about"
                ? "text-[#E9D28A] border-b border-[#E9D28A]"
                : "text-white/95 hover:text-white"
            }`}
          >
            About Us
          </Link>
          <Link
            href="/services"
            className={`whitespace-nowrap pb-1 transition-colors ${
              pathname === "/services"
                ? "text-[#E9D28A] border-b border-[#E9D28A]"
                : "text-white/95 hover:text-white"
            }`}
          >
            Services
          </Link>
          <Link
            href="/blog"
            className={`whitespace-nowrap pb-1 transition-colors ${
              pathname === "/blog"
                ? "text-[#E9D28A] border-b border-[#E9D28A]"
                : "text-white/95 hover:text-white"
            }`}
          >
            Blog
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2 rounded-md hover:bg-white/10 focus:outline-none ml-auto"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden flex flex-col items-center py-4 bg-[#3E6291] border-t border-white/15 rounded-b-[30px] shadow-lg">
          <Link
            href="/"
            className={`py-3 text-base w-full text-center ${
              pathname === "/" ? "text-[#E9D28A] font-semibold" : "text-white/95"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`py-3 text-base w-full text-center ${
              pathname === "/about"
                ? "text-[#E9D28A] font-semibold"
                : "text-white/95"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/services"
            className={`py-3 text-base w-full text-center ${
              pathname === "/services"
                ? "text-[#E9D28A] font-semibold"
                : "text-white/95"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/blog"
            className={`py-3 text-base w-full text-center ${
              pathname === "/blog"
                ? "text-[#E9D28A] font-semibold"
                : "text-white/95"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Blog
          </Link>
        </div>
      )}
    </header>
  );
}
