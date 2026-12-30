"use client";

import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title?: string;
  message?: string;
  buttonText?: string;
  onContinue: () => void;
  asModal?: boolean;
}

export default function SuccessMessage({
  title = "Thank You!",
  message = "Your submission has been received successfully.",
  buttonText = "Close",
  onContinue,
  asModal = false,
}: SuccessMessageProps) {
  const card = (
    <div className="relative w-full max-w-md mx-auto rounded-2xl bg-white text-gray-900 p-8 shadow-2xl text-center">
      {asModal && (
        <button
          type="button"
          onClick={onContinue}
          aria-label="Close popup"
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <div className="flex justify-center mb-5">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-3">
        {title}
      </h2>
      <p className="text-gray-600 text-sm sm:text-base mb-7 leading-relaxed">
        {message}
      </p>

      <button
        type="button"
        onClick={onContinue}
        className="px-10 py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-semibold transition-opacity shadow-md"
      >
        {buttonText}
      </button>
    </div>
  );

  if (asModal) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        {card}
      </div>
    );
  }

  return card;
}
