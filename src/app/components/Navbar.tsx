"use client";

import { useState } from "react";
import Image from "next/image";

const RANCHI_LOCATIONS = [
  "Morabadi, Ranchi",
  "Kanke Road, Ranchi",
  "Lalpur, Ranchi",
  "Bariatu, Ranchi",
  "Harmu, Ranchi",
  "Doranda, Ranchi",
  "Ashok Nagar, Ranchi",
  "Hinoo, Ranchi",
  "Ratu Road, Ranchi",
];

export default function Navbar() {
  const [selectedLocation, setSelectedLocation] = useState("Select Location");
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FEF8EC]/95 backdrop-blur-md border-b border-[#E8DAC6]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-3 flex items-center justify-between gap-2">
          
          {/* Logo & Brand Name */}
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 touch-manipulation">
            <Image
              src="/gourvedlogo.png"
              alt="Gourveda Logo"
              width={32}
              height={32}
              className="object-contain w-7 h-7 sm:w-9 sm:h-9"
              priority
            />
            <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#4A2411]">
              GOURVEDA
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#4A2411]">
            <a
              href="#"
              className="relative text-[#4A2411] font-semibold py-1 border-b-2 border-[#4A2411]"
            >
              Home
            </a>
            <a
              href="#our-milk"
              className="text-[#5D3D28] hover:text-[#7C401E] transition-colors py-1"
            >
              Our Milk
            </a>
            <a
              href="#how-it-works"
              className="text-[#5D3D28] hover:text-[#7C401E] transition-colors py-1"
            >
              How It Works
            </a>
            <a
              href="#plans"
              className="text-[#5D3D28] hover:text-[#7C401E] transition-colors py-1"
            >
              Plans
            </a>
            <a
              href="#about-us"
              className="text-[#5D3D28] hover:text-[#7C401E] transition-colors py-1"
            >
              About Us
            </a>
          </nav>

          {/* Right Action: Select Location + Login Button + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3.5 flex-shrink-0">
            
            {/* Location Selector (Desktop) */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsLocationOpen(!isLocationOpen)}
                className="flex items-center gap-1.5 text-xs sm:text-sm text-[#4A2411] hover:text-[#7C401E] font-medium transition-colors cursor-pointer py-1.5 px-2.5 rounded-lg border border-[#E8DAC6] bg-[#FAF4E8]"
              >
                <svg
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7C401E]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="truncate max-w-[110px] lg:max-w-[130px]">{selectedLocation}</span>
                <svg
                  className="w-3 h-3 text-[#6E5444]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLocationOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-[#E8DAC6] py-2 z-50">
                  <div className="px-3 py-1.5 text-xs font-semibold text-[#7C401E] border-b border-gray-100 uppercase tracking-wider">
                    Serving In Ranchi
                  </div>
                  {RANCHI_LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSelectedLocation(loc.split(",")[0]);
                        setIsLocationOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs sm:text-sm text-[#4A2411] hover:bg-[#FAEFDD] hover:text-[#7C401E] transition-colors"
                    >
                      📍 {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Login / Sign Up Button (No text wrapping on mobile) */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-[#7C401E] hover:bg-[#653114] text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors cursor-pointer shadow-xs whitespace-nowrap flex-shrink-0 touch-manipulation"
            >
              <span className="sm:hidden">Login</span>
              <span className="hidden sm:inline">Login / Sign Up</span>
            </button>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-1.5 text-[#4A2411] hover:text-[#7C401E] cursor-pointer touch-manipulation flex-shrink-0 rounded-lg flex items-center justify-center min-w-[36px] min-h-[36px]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#FAEFDD] border-t border-[#E8DAC6] px-4 py-4 space-y-3 shadow-lg">
            
            {/* Prominent Login / Sign Up inside menu */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsAuthModalOpen(true);
              }}
              className="w-full bg-[#7C401E] hover:bg-[#653114] text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
            >
              <span>Login / Sign Up</span>
              <span>→</span>
            </button>

            <nav className="flex flex-col space-y-1 text-sm font-semibold pt-1">
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-lg bg-[#FEF8EC] text-[#7C401E]"
              >
                Home
              </a>
              <a
                href="#our-milk"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-lg text-[#4A2411] hover:bg-[#FEF8EC] transition-colors"
              >
                Our Milk
              </a>
              <a
                href="#how-it-works"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-lg text-[#4A2411] hover:bg-[#FEF8EC] transition-colors"
              >
                How It Works
              </a>
              <a
                href="#plans"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-lg text-[#4A2411] hover:bg-[#FEF8EC] transition-colors"
              >
                Plans
              </a>
              <a
                href="#about-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-2 px-3 rounded-lg text-[#4A2411] hover:bg-[#FEF8EC] transition-colors"
              >
                About Us
              </a>
            </nav>

            <div className="pt-2 border-t border-[#DEC9B0]">
              <span className="text-xs text-[#7C401E] font-semibold block mb-1">
                Delivery Location in Ranchi:
              </span>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-white border border-[#DEC9B0] rounded-xl p-2 text-xs font-medium text-[#4A2411] focus:ring-1 focus:ring-[#7C401E] focus:outline-none"
              >
                <option value="Select Location">Select Location</option>
                {RANCHI_LOCATIONS.map((l) => (
                  <option key={l} value={l.split(",")[0]}>
                    📍 {l}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </header>

      {/* Login / Sign Up Popup Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-2xs">
          <div className="bg-[#FEF8EC] rounded-2xl sm:rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-[#E8DAC6] relative animate-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 p-2 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer text-xl touch-manipulation"
            >
              ✕
            </button>
            <div className="text-center mb-5">
              <span className="font-serif text-2xl font-bold text-[#4A2411]">GOURVEDA</span>
              <h3 className="text-base font-semibold text-[#4A2411] mt-1">Welcome</h3>
              <p className="text-xs text-[#6E5444] mt-0.5">Enter your phone number to start subscription</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscription system is active via WhatsApp.");
                setIsAuthModalOpen(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-[#4A2411] mb-1.5">Phone Number</label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-[#DEC9B0] bg-[#FAEFDD] text-xs font-semibold text-[#4A2411]">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="9876543210"
                    className="w-full p-2.5 border border-[#DEC9B0] rounded-r-xl text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#7C401E]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-[#7C401E] hover:bg-[#653114] text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer shadow-xs touch-manipulation"
              >
                Continue with WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
