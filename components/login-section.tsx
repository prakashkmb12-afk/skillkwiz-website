"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import {
  Play,
  Target,
  PieChart,
  ClipboardList,
  Search,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && password !== confirmPassword) {
      setFeedback("Passwords do not match.");
      return;
    }
    setFeedback(
      mode === "signin"
        ? "Signed in successfully!"
        : "Account created successfully!"
    );
  };

  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Clean Skill Assessment Library panel + Watch Video button */}
          <div className="w-full md:w-1/2 p-8 md:p-10 bg-white flex flex-col items-center justify-center">
            <div className="w-full max-w-[420px] rounded-xl bg-[#F8FAFC] border border-gray-100 p-6 sm:p-7 shadow-sm">
              {/* Top Icon Row */}
              <div className="flex items-center justify-between mb-4 px-2">
                <Target className="w-10 h-10 text-[#f73e5d]" />
                <PieChart className="w-10 h-10 text-[#00a8e8]" />
                <Settings className="w-9 h-9 text-[#94a3b8]" />
              </div>

              {/* Stacked Brand Typography */}
              <div className="space-y-1 my-4">
                <div className="text-left pl-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#f73e5d]">
                  SKILL
                </div>
                <div className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00a8e8]">
                  ASSESSMENT
                </div>
                <div className="text-right pr-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F59E0B]">
                  LIBRARY
                </div>
              </div>

              {/* Bottom Icon Row */}
              <div className="flex items-center justify-between mt-5 px-2">
                <ClipboardList className="w-9 h-9 text-[#0A3478]" />
                <Users className="w-10 h-10 text-[#00a8e8]" />
                <Search className="w-9 h-9 text-[#64748b]" />
                <BarChart3 className="w-9 h-9 text-[#0A3478]" />
              </div>
            </div>

            <Link
              href="/about#video"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0A3478] hover:bg-[#082A61] text-white font-semibold px-7 py-3 shadow-md transition"
            >
              <Play className="w-4 h-4 fill-white" />
              Watch Video
            </Link>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 md:p-10 flex items-center">
            <div className="w-full">
              {/* Toggle Tabs */}
              <div className="grid grid-cols-2 bg-white/10 p-1 rounded-lg mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setFeedback(null);
                  }}
                  className={`py-2 rounded-md text-sm font-semibold transition-colors ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow"
                      : "text-white hover:text-white/80"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setFeedback(null);
                  }}
                  className={`py-2 rounded-md text-sm font-semibold transition-colors ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow"
                      : "text-white hover:text-white/80"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-5">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full bg-gray-100/95 text-gray-800 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    required
                  />
                )}

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full bg-gray-100/95 text-gray-800 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-gray-100/95 text-gray-800 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  required
                />

                {mode === "signup" && (
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="w-full bg-gray-100/95 text-gray-800 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    required
                  />
                )}

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm px-1">
                    <label className="flex items-center text-white/90">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a href="#" className="text-white hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                )}

                {feedback && (
                  <p className="text-sm text-[#f6c648] font-medium px-1">
                    {feedback}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white py-3 rounded-full font-semibold hover:bg-[#e13250] transition-colors shadow-md"
                >
                  {mode === "signin" ? "Sign In" : "Sign Up"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
