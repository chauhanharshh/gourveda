"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Prevent scrolling while preloader is active
    document.body.style.overflow = "hidden";

    // Start fade-out at 2.6 seconds
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 2600);

    // Completely remove preloader after 3.2 seconds
    const removeTimer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = "";
    }, 3200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FEF8EC] transition-opacity duration-700 ease-in-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center text-center px-4 animate-fade-in">
        
        {/* Animated Brand Logo */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-4 animate-bounce-gentle">
          <Image
            src="/gourvedlogo.png"
            alt="Gourveda Logo"
            fill
            priority
            className="object-contain drop-shadow-sm"
          />
        </div>

        {/* Brand Name */}
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-widest text-[#4A2411]">
          GOURVEDA
        </h1>

        {/* Tagline */}
        <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#7C401E] uppercase mt-2">
          Pure • Fresh • Natural
        </p>

        {/* Elegant Animated Progress Bar */}
        <div className="w-36 sm:w-44 h-1 bg-[#E8DAC6] rounded-full overflow-hidden mt-6">
          <div className="h-full bg-[#7C401E] rounded-full animate-progress" />
        </div>

      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounceGentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes progress {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animate-bounce-gentle {
          animation: bounceGentle 2s ease-in-out infinite;
        }

        .animate-progress {
          animation: progress 2.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
}
