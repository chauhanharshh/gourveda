"use client";

import Image from "next/image";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-[var(--background)] border-b border-[var(--primary)]/20 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Image
            src="/gourvedlogo.png"
            alt="Gourveda Logo"
            width={50}
            height={50}
            className="object-contain cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />
          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--primary)]">
            GOURVEDA
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#story" className="hidden md:block text-[var(--foreground)] hover:text-[var(--primary)] font-medium transition-colors">Our Story</a>
          <a href="#process" className="hidden md:block text-[var(--foreground)] hover:text-[var(--primary)] font-medium transition-colors">Process</a>
          <a href="#products" className="hidden md:block text-[var(--foreground)] hover:text-[var(--primary)] font-medium transition-colors">Products</a>
          
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-[var(--foreground)] hover:text-[var(--primary)] transition-colors cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-[var(--primary)] rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
