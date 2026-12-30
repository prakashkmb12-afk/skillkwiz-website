"use client";

import type React from "react";
import { useState } from "react";
import { ShieldCheck, BarChart3, Award } from "lucide-react";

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
          {/* Left side - Clean lightweight gradient visual */}
          <div className="w-full md:w-1/2 p-8 md:p-10 bg-gradient-to-br from-[#eef5ff] via-[#dbeaff] to-[#c3dfff] flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-white/80 text-[#00418d] text-xs font-semibold px-3 py-1.5 rounded-full w-fit mb-6 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#f73e5d]" />
              Trusted Skill Assessments
            </div>

            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Verify Talent with Confidence
            </h2>
            <p className="text-gray-700 text-sm md:text-base mb-8 leading-relaxed">
              Join SkillKwiz to schedule secure assessments, review verified
              reports, and streamline your hiring workflow.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-800">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#00418d]" />
                </div>
                <span className="text-sm font-medium">
                  Biometric-verified secure testing centers
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-800">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
                  <BarChart3 className="w-5 h-5 text-[#f73e5d]" />
                </div>
                <span className="text-sm font-medium">
                  Instant percentile & skill breakdown reports
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-800">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
                  <Award className="w-5 h-5 text-[#d4a017]" />
                </div>
                <span className="text-sm font-medium">
                  Built for both candidates and employers
                </span>
              </div>
            </div>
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
