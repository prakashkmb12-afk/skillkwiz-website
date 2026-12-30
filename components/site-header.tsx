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
    <header className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[780px] h-[72px] rounded-b-[24px] bg-[#3B6296]/90 backdrop-blur-sm shadow-md">
      <nav className="flex items-center justify-between h-full px-8 text-white">
        {/* Left: Logo + SkillKwiz Text */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="SkillKwiz Logo"
            width={36}
            height={36}
            className="h-9 w-9 object-contain shrink-0"
            priority
          />
          <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap group-hover:text-yellow-300 transition-colors">
            SkillKwiz
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7 text-base font-medium">
          <Link
            href="/"
            className={`relative group py-1 whitespace-nowrap transition-colors ${
              pathname === "/"
                ? "text-[#FACC15]"
                : "text-white hover:text-[#FACC15]"
            }`}
          >
            Home
            <span
              className={`absolute left-0 bottom-0 w-full h-0.5 bg-[#FACC15] transition-transform duration-300 origin-left ${
                pathname === "/"
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
          <Link
            href="/about"
            className={`relative group py-1 whitespace-nowrap transition-colors ${
              pathname === "/about"
                ? "text-[#FACC15]"
                : "text-white hover:text-[#FACC15]"
            }`}
          >
            About Us
            <span
              className={`absolute left-0 bottom-0 w-full h-0.5 bg-[#FACC15] transition-transform duration-300 origin-left ${
                pathname === "/about"
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
          <Link
            href="/services"
            className={`relative group py-1 whitespace-nowrap transition-colors ${
              pathname === "/services"
                ? "text-[#FACC15]"
                : "text-white hover:text-[#FACC15]"
            }`}
          >
            Services
            <span
              className={`absolute left-0 bottom-0 w-full h-0.5 bg-[#FACC15] transition-transform duration-300 origin-left ${
                pathname === "/services"
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
          <Link
            href="/blog"
            className={`relative group py-1 whitespace-nowrap transition-colors ${
              pathname === "/blog"
                ? "text-[#FACC15]"
                : "text-white hover:text-[#FACC15]"
            }`}
          >
            Blog
            <span
              className={`absolute left-0 bottom-0 w-full h-0.5 bg-[#FACC15] transition-transform duration-300 origin-left ${
                pathname === "/blog"
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2 rounded-md hover:bg-white/10 focus:outline-none"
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
        <div className="md:hidden flex flex-col items-center py-4 bg-[#3B6296] border-t border-white/15 rounded-b-[24px] shadow-lg">
          <Link
            href="/"
            className={`py-3 text-base w-full text-center ${
              pathname === "/" ? "text-[#FACC15] font-semibold" : "text-white"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`py-3 text-base w-full text-center ${
              pathname === "/about"
                ? "text-[#FACC15] font-semibold"
                : "text-white"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </Link>
          <Link
            href="/services"
            className={`py-3 text-base w-full text-center ${
              pathname === "/services"
                ? "text-[#FACC15] font-semibold"
                : "text-white"
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/blog"
            className={`py-3 text-base w-full text-center ${
              pathname === "/blog"
                ? "text-[#FACC15] font-semibold"
                : "text-white"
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
