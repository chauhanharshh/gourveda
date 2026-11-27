"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleSubscribeWhatsApp = (plan: string, price: string) => {
    const msg = `Hello Gourveda! I would like to subscribe to the *${plan}* (${price}) in Ranchi. Please share the details!`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FEF8EC] text-[#4A2411] overflow-x-hidden w-full">
      <main className="space-y-10 sm:space-y-16 pb-8 sm:pb-12">

        {/* ========================================================
            1. HERO SECTION (Mobile-Optimized & Edge-to-Edge)
           ======================================================== */}
        <section className="relative w-full overflow-hidden bg-[#FEF8EC]">
          
          {/* Full Screen Width Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero_clean_bg.jpg"
              alt="Gourveda Fresh Cow Milk Farm Background"
              fill
              priority
              className="object-cover object-[78%_center] sm:object-right lg:object-[80%_center]"
            />
            {/* Gradient Overlay: ensures 100% crisp text readability across mobile & desktop */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FEF8EC] via-[#FEF8EC]/90 to-[#FEF8EC]/40 sm:via-[#FEF8EC]/85 sm:to-transparent md:via-[#FEF8EC]/40 md:to-transparent z-[1]" />
          </div>

          {/* Responsive Content Container */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 md:py-20 lg:py-24 flex items-center min-h-[460px] sm:min-h-[540px] lg:min-h-[600px]">
            <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6">
              
              {/* Badge: — Pure • Fresh • Natural 🍃 */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7C401E]">
                <span className="w-4 sm:w-5 h-[1.5px] bg-[#7C401E]"></span>
                <span>Pure • Fresh • Natural 🍃</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-bold text-[#4A2411] leading-[1.15] tracking-tight">
                Fresh <br />
                Cow Milk <br />
                Delivered Daily <br />
                at Your Doorstep
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-base text-[#6E5444] max-w-md leading-relaxed font-normal">
                100% pure, unadulterated cow milk from our own farms, delivered fresh every morning.
              </p>

              {/* Action Buttons: Stack nicely on small mobile, row on tablet/desktop */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="#plans"
                  className="bg-[#7C401E] hover:bg-[#653114] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer touch-manipulation min-h-[44px]"
                >
                  <span>Start Milk Delivery</span>
                  <span>→</span>
                </a>

                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="border border-[#D5C2AE] bg-[#FAF4E8]/90 hover:bg-white text-[#4A2411] text-xs sm:text-sm font-semibold px-4 py-3 rounded-xl shadow-2xs transition-colors flex items-center justify-center gap-2 cursor-pointer touch-manipulation min-h-[44px]"
                >
                  <span className="w-4 h-4 rounded-full border border-[#7C401E] flex items-center justify-center text-[8px] text-[#7C401E]">
                    ▶
                  </span>
                  <span>Watch Our Story</span>
                </button>
              </div>

              {/* 3 Feature Badges: Balanced 3-column grid on mobile */}
              <div className="pt-2 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-7">
                {/* Badge 1: Pure A2 Cow Milk */}
                <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 p-2 sm:p-0 rounded-xl bg-white/40 sm:bg-transparent backdrop-blur-2xs sm:backdrop-blur-none border border-[#E8DAC6]/40 sm:border-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D5C2AE] bg-[#FAF3E6] flex items-center justify-center text-sm shadow-2xs">
                    🐄
                  </div>
                  <div className="text-[11px] sm:text-xs leading-tight">
                    <span className="font-bold text-[#4A2411] block">Pure</span>
                    <span className="text-[#6E5444] text-[10px] sm:text-xs">A2 Cow Milk</span>
                  </div>
                </div>

                {/* Badge 2: No Preservatives */}
                <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 p-2 sm:p-0 rounded-xl bg-white/40 sm:bg-transparent backdrop-blur-2xs sm:backdrop-blur-none border border-[#E8DAC6]/40 sm:border-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D5C2AE] bg-[#FAF3E6] flex items-center justify-center text-sm shadow-2xs">
                    🧪
                  </div>
                  <div className="text-[11px] sm:text-xs leading-tight">
                    <span className="font-bold text-[#4A2411] block">No</span>
                    <span className="text-[#6E5444] text-[10px] sm:text-xs">Preservatives</span>
                  </div>
                </div>

                {/* Badge 3: Farm Fresh Daily */}
                <div className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1.5 sm:gap-2.5 p-2 sm:p-0 rounded-xl bg-white/40 sm:bg-transparent backdrop-blur-2xs sm:backdrop-blur-none border border-[#E8DAC6]/40 sm:border-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D5C2AE] bg-[#FAF3E6] flex items-center justify-center text-sm shadow-2xs">
                    🍃
                  </div>
                  <div className="text-[11px] sm:text-xs leading-tight">
                    <span className="font-bold text-[#4A2411] block">Farm</span>
                    <span className="text-[#6E5444] text-[10px] sm:text-xs">Fresh Daily</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* ========================================================
            2. HOW GOURVEDA WORKS SECTION (Mobile-Friendly 2x2 Grid)
           ======================================================== */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20 py-2 sm:py-4">
          {/* Header: — How Gourveda Works — */}
          <div className="flex items-center justify-center gap-3 text-center mb-6 sm:mb-10">
            <span className="w-8 sm:w-20 h-[1px] bg-[#CBB59E]"></span>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#4A2411]">
              How Gourveda Works
            </h2>
            <span className="w-8 sm:w-20 h-[1px] bg-[#CBB59E]"></span>
          </div>

          {/* 4 Clean Steps: 2x2 on mobile, 4-col on desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 text-center">
            
            {/* Step 1 */}
            <div className="space-y-1 p-2 sm:p-0">
              <h3 className="font-serif text-sm sm:text-lg font-bold text-[#4A2411]">
                Choose Your Plan
              </h3>
              <p className="text-[11px] sm:text-sm text-[#6E5444] max-w-[200px] mx-auto leading-relaxed">
                Select a milk plan as per your need
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-1 p-2 sm:p-0">
              <h3 className="font-serif text-sm sm:text-lg font-bold text-[#4A2411]">
                We Deliver Daily
              </h3>
              <p className="text-[11px] sm:text-sm text-[#6E5444] max-w-[200px] mx-auto leading-relaxed">
                Fresh cow milk at your doorstep every morning
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-1 p-2 sm:p-0">
              <h3 className="font-serif text-sm sm:text-lg font-bold text-[#4A2411]">
                Enjoy Pure Milk
              </h3>
              <p className="text-[11px] sm:text-sm text-[#6E5444] max-w-[200px] mx-auto leading-relaxed">
                Consume farm-fresh, healthy & natural milk
              </p>
            </div>

            {/* Step 4 */}
            <div className="space-y-1 p-2 sm:p-0">
              <h3 className="font-serif text-sm sm:text-lg font-bold text-[#4A2411]">
                Pause or Modify Anytime
              </h3>
              <p className="text-[11px] sm:text-sm text-[#6E5444] max-w-[200px] mx-auto leading-relaxed">
                Full flexibility as per your routine
              </p>
            </div>

          </div>
        </section>


        {/* ========================================================
            3. OUR MILK SECTION (Edge-to-Edge Responsive Flush Right)
           ======================================================== */}
        <section id="our-milk" className="relative w-full overflow-hidden bg-[#FEF8EC] py-4 sm:py-10 scroll-mt-20">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 w-full max-w-xl mx-auto lg:ml-auto lg:mr-10 px-4 sm:px-6 lg:px-0 space-y-3 sm:space-y-4 z-10">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#7C401E]">
                <span className="w-4 sm:w-5 h-[1.5px] bg-[#7C401E]"></span>
                <span>Our Milk</span>
                <span className="w-4 sm:w-5 h-[1.5px] bg-[#7C401E]"></span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#4A2411] leading-[1.18]">
                Pure Cow Milk <br />
                You Can Trust
              </h2>

              <p className="text-xs sm:text-sm text-[#6E5444] leading-relaxed max-w-lg">
                Sourced from healthy, well-cared cows, Gourveda milk is rich in nutrients, natural taste and complete purity.
              </p>

              {/* 4 Brown Checkmarks */}
              <div className="space-y-2 pt-1">
                {[
                  "Naturally Nutritious",
                  "Rich in Calcium & Protein",
                  "No Adulteration",
                  "From Our Own Trusted Farms",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 sm:gap-3">
                    <span className="w-4 h-4 rounded-full bg-[#7C401E] text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#4A2411]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arched Image (100% Flush to Right Edge on all devices) */}
            <div className="lg:col-span-6 w-full flex justify-end pl-4 sm:pl-6 lg:pl-0 mt-2 lg:mt-0">
              <div className="relative w-full h-[220px] sm:h-[300px] md:h-[360px] lg:h-[400px] rounded-l-[100px] sm:rounded-l-[200px] lg:rounded-l-[260px] overflow-hidden shadow-xs">
                <Image
                  src="/our_milk_edge_clean.png"
                  alt="Pure Milk Pouring into Can on Farm"
                  fill
                  priority
                  className="object-cover object-left"
                />
              </div>
            </div>

          </div>
        </section>


        {/* ========================================================
            4. CHOOSE YOUR DAILY PLAN (Mobile Touch-Optimized Cards)
           ======================================================== */}
        <section id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20 pt-2 sm:pt-4">
          <div className="text-center space-y-1 mb-8 sm:mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A2411]">
              Choose Your Daily Plan
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5444]">
              Flexible & affordable milk plans for your family
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 max-w-5xl mx-auto items-stretch">
            
            {/* Plan 1: 500 ml / Day */}
            <div className="bg-white/70 backdrop-blur-xs rounded-2xl p-5 sm:p-7 border border-[#EBDCCB] flex flex-col items-center text-center space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
              <svg className="w-6 h-8 text-[#7C401E]" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2h8v3H8z" />
                <path d="M8 5l-2 5v18a2 2 0 002 2h8a2 2 0 002-2V10l-2-5" />
                <path d="M6 18h12" />
              </svg>

              <h3 className="font-serif text-lg font-bold text-[#4A2411]">
                500 ml / Day
              </h3>
              <p className="text-xs text-[#7A6050]">
                Perfect for individuals
              </p>
              <div className="pt-0.5 pb-0.5">
                <span className="font-serif text-3xl font-bold text-[#4A2411]">₹30</span>
                <span className="text-xs text-[#7A6050] font-medium"> / day</span>
              </div>
              <button
                onClick={() => handleSubscribeWhatsApp("500 ml / Day Plan", "₹30/day")}
                className="w-full mt-auto border border-[#7C401E]/60 text-[#7C401E] hover:bg-[#7C401E] hover:text-white font-semibold py-3 px-4 rounded-xl transition-colors cursor-pointer text-xs sm:text-sm touch-manipulation min-h-[44px]"
              >
                Subscribe Now
              </button>
            </div>

            {/* Plan 2: 1 Litre / Day (Most Popular Highlighted) */}
            <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-5 sm:p-7 border-2 border-[#7C401E] relative flex flex-col items-center text-center space-y-3 shadow-sm mt-3 md:mt-0">
              {/* Most Popular Badge */}
              <div className="absolute -top-3.5 bg-[#4A2411] text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-2xs">
                Most Popular
              </div>

              <svg className="w-6 h-8 text-[#7C401E]" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2h8v3H8z" />
                <path d="M8 5l-2 5v18a2 2 0 002 2h8a2 2 0 002-2V10l-2-5" />
                <path d="M6 18h12" />
              </svg>

              <h3 className="font-serif text-lg font-bold text-[#4A2411]">
                1 Litre / Day
              </h3>
              <p className="text-xs text-[#7A6050]">
                Ideal for small families
              </p>
              <div className="pt-0.5 pb-0.5">
                <span className="font-serif text-3xl font-bold text-[#4A2411]">₹58</span>
                <span className="text-xs text-[#7A6050] font-medium"> / day</span>
              </div>
              <button
                onClick={() => handleSubscribeWhatsApp("1 Litre / Day Plan", "₹58/day")}
                className="w-full mt-auto bg-[#7C401E] hover:bg-[#653114] text-white font-semibold py-3 px-4 rounded-xl transition-colors cursor-pointer text-xs sm:text-sm shadow-2xs touch-manipulation min-h-[44px]"
              >
                Subscribe Now
              </button>
            </div>

            {/* Plan 3: 2 Litre / Day */}
            <div className="bg-white/70 backdrop-blur-xs rounded-2xl p-5 sm:p-7 border border-[#EBDCCB] flex flex-col items-center text-center space-y-3 shadow-2xs hover:shadow-xs transition-shadow">
              <div className="flex items-center -space-x-1">
                <svg className="w-5 h-7 text-[#7C401E]" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 2h8v3H8z" />
                  <path d="M8 5l-2 5v18a2 2 0 002 2h8a2 2 0 002-2V10l-2-5" />
                  <path d="M6 18h12" />
                </svg>
                <svg className="w-5 h-7 text-[#7C401E]" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 2h8v3H8z" />
                  <path d="M8 5l-2 5v18a2 2 0 002 2h8a2 2 0 002-2V10l-2-5" />
                  <path d="M6 18h12" />
                </svg>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#4A2411]">
                2 Litre / Day
              </h3>
              <p className="text-xs text-[#7A6050]">
                Great for larger families
              </p>
              <div className="pt-0.5 pb-0.5">
                <span className="font-serif text-3xl font-bold text-[#4A2411]">₹115</span>
                <span className="text-xs text-[#7A6050] font-medium"> / day</span>
              </div>
              <button
                onClick={() => handleSubscribeWhatsApp("2 Litre / Day Plan", "₹115/day")}
                className="w-full mt-auto border border-[#7C401E]/60 text-[#7C401E] hover:bg-[#7C401E] hover:text-white font-semibold py-3 px-4 rounded-xl transition-colors cursor-pointer text-xs sm:text-sm touch-manipulation min-h-[44px]"
              >
                Subscribe Now
              </button>
            </div>

          </div>
        </section>


        {/* ========================================================
            5. TRUST GUARANTEE BAR (Mobile-Optimized 2-Col Grid)
           ======================================================== */}
        <section className="w-full border-y border-[#E8DAC6] bg-[#FEF8EC] py-5 sm:py-7">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-left">
              
              {/* Item 1: 100% Pure & Safe */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#7C401E] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#4A2411] leading-tight">100% Pure & Safe</h4>
                  <p className="text-[10px] sm:text-xs text-[#6E5444] mt-0.5">No mixing, no dilution</p>
                </div>
              </div>

              {/* Item 2: Farm to Home */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#7C401E] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z"/>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6"/>
                </svg>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#4A2411] leading-tight">Farm to Home</h4>
                  <p className="text-[10px] sm:text-xs text-[#6E5444] mt-0.5">Direct from our farms</p>
                </div>
              </div>

              {/* Item 3: Delivered Fresh */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#7C401E] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                  <path d="M12 9v5"/>
                </svg>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#4A2411] leading-tight">Delivered Fresh</h4>
                  <p className="text-[10px] sm:text-xs text-[#6E5444] mt-0.5">Every morning, chilled</p>
                </div>
              </div>

              {/* Item 4: Healthier Choice */}
              <div className="flex items-center gap-2.5 sm:gap-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#7C401E] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#4A2411] leading-tight">Healthier Choice</h4>
                  <p className="text-[10px] sm:text-xs text-[#6E5444] mt-0.5">Rich natural nutrients</p>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* ========================================================
            6. BOTTOM BANNER (Full-Bleed Responsive Landscape)
           ======================================================== */}
        <section id="about-us" className="relative w-full overflow-hidden min-h-[320px] sm:min-h-[360px] md:min-h-[380px] lg:min-h-[420px] flex items-center">
          {/* Full Screen Width Landscape Background */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/bottom_landscape_bg.jpg"
              alt="Gourveda Farm Sunset with Grazing Cow"
              fill
              priority
              className="object-cover object-[70%_center] sm:object-right lg:object-center"
            />
            {/* Subtle overlay on mobile for extra contrast */}
            <div className="absolute inset-0 bg-black/10 sm:bg-transparent z-1" />
          </div>

          {/* Left Floating Card */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex items-center">
            <div className="bg-[#FAF3E6]/95 backdrop-blur-sm p-5 sm:p-8 md:p-9 rounded-2xl sm:rounded-[28px] border border-[#E8DAC6] shadow-sm space-y-3 max-w-sm sm:max-w-md w-full">
              <h3 className="font-serif text-xl sm:text-3xl font-bold text-[#4A2411] leading-tight">
                Start Your <br />
                Gourveda Journey Today
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5444] leading-relaxed">
                Switch to pure, farm-fresh cow milk and experience the difference in taste and health.
              </p>
              <div className="pt-1">
                <a
                  href="#plans"
                  className="inline-flex items-center justify-center gap-2 bg-[#7C401E] hover:bg-[#653114] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl shadow-xs transition-colors cursor-pointer w-full sm:w-auto touch-manipulation min-h-[44px]"
                >
                  <span>Get Started</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Video / Story Modal (Mobile-Friendly) */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-2xs">
          <div className="bg-[#FEF8EC] rounded-2xl sm:rounded-3xl max-w-lg w-full p-5 sm:p-7 shadow-2xl border border-[#E8DAC6] relative animate-in zoom-in-95 duration-150">
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 p-2 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer text-xl touch-manipulation"
            >
              ✕
            </button>
            <h3 className="font-serif text-xl font-bold text-[#4A2411] mb-2">Our Farm Story</h3>
            <p className="text-xs text-[#6E5444] mb-4">
              At Gourveda, our cows roam free in green pastures on the outskirts of Ranchi. We practice non-violent, ethical milking with zero hormonal injections or preservatives.
            </p>
            <div className="rounded-xl overflow-hidden aspect-video bg-black/10 relative flex items-center justify-center border border-[#DEC9B0]">
              <Image
                src="/hero_clean_bg.jpg"
                alt="Gourveda Farm"
                fill
                className="object-cover opacity-80"
              />
              <div className="relative z-10 text-center text-white p-3 bg-black/40 rounded-lg">
                <span className="text-2xl block mb-1">▶</span>
                <span className="text-xs font-medium tracking-wide uppercase">Farm Tour Video</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
