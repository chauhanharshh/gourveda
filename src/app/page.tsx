import Image from "next/image";
import ProductGrid from "./components/ProductGrid";

export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-[var(--secondary)] selection:text-white pb-20 bg-[var(--background)]">
      <main className="space-y-24">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero_milk_delivery_1789213370530.jpg"
              alt="Fresh Milk Delivery"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
            <h2 className="text-5xl md:text-7xl font-black text-white leading-tight drop-shadow-lg">
              Farm Fresh Goodness,<br/> Delivered to Your Door.
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
              Experience the purity of organic milk and authentic dairy products in Ranchi. Start your morning right with Gourveda.
            </p>
            <div className="pt-4">
              <a href="#products" className="inline-block bg-[var(--secondary)] hover:bg-white text-white hover:text-[var(--primary)] text-lg font-bold py-4 px-10 rounded-full transition-colors shadow-xl">
                Shop Our Products
              </a>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section id="story" className="max-w-5xl mx-auto px-4 scroll-mt-24">
          <div className="bg-white rounded-3xl p-10 md:p-16 shadow-sm border border-[var(--primary)]/10 text-center space-y-6">
            <h2 className="text-3xl font-bold text-[var(--primary)]">Our Story</h2>
            <div className="w-16 h-1 bg-[var(--secondary)] mx-auto rounded-full"></div>
            <p className="text-lg text-[var(--foreground)]/80 leading-relaxed max-w-3xl mx-auto">
              At Gourveda, we believe that pure, unadulterated milk is a right, not a luxury. Born out of a passion for traditional farming practices and animal welfare, our journey began in the lush green outskirts of Ranchi. We partner directly with local farmers to bring you dairy products made with love, care, and absolute purity. No middle-men, no preservatives—just honest milk from our family to yours.
            </p>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="max-w-6xl mx-auto px-4 scroll-mt-24">
          <h2 className="text-3xl font-bold text-center text-[var(--primary)] mb-12">The Gourveda Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-[var(--primary)]/20 z-0"></div>
            
            <div className="space-y-4 relative z-10">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto text-[var(--primary)] border-4 border-[var(--background)] shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">1. Ethical Farming</h3>
              <p className="text-[var(--foreground)]/70">Grass-fed cows raised with care in open pastures, ensuring the highest quality milk.</p>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto text-[var(--primary)] border-4 border-[var(--background)] shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">2. Purity Testing</h3>
              <p className="text-[var(--foreground)]/70">Stringent quality checks at every step to ensure absolutely no adulteration.</p>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto text-[var(--primary)] border-4 border-[var(--background)] shadow-lg">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">3. Fresh Delivery</h3>
              <p className="text-[var(--foreground)]/70">Chilled and delivered straight to your doorstep in Ranchi before you wake up.</p>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="max-w-6xl mx-auto px-4 scroll-mt-24">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--primary)]">Our Products</h2>
            <div className="w-16 h-1 bg-[var(--secondary)] mt-4 rounded-full"></div>
            <p className="text-[var(--foreground)]/70 mt-4 text-center max-w-2xl">
              From fresh morning milk to pure desi ghee, explore our range of authentic dairy products made using traditional methods.
            </p>
          </div>
          
          <ProductGrid />
        </section>
      </main>

      <footer className="mt-24 border-t border-[var(--primary)]/20 pt-12 pb-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <Image
              src="/gourvedlogo.png"
              alt="Gourveda Logo"
              width={40}
              height={40}
              className="object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all"
            />
            <span className="text-xl font-bold text-[var(--primary)]/50 tracking-wide">GOURVEDA</span>
          </div>
          <p className="text-[var(--foreground)]/50 text-sm">
            &copy; {new Date().getFullYear()} Gourveda Dairy. Serving Ranchi with pure love.
          </p>
        </div>
      </footer>
    </div>
  );
}
