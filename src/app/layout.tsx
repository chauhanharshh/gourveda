import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Preloader from "./components/Preloader";

export const metadata: Metadata = {
  title: "Gourveda - Fresh Cow Milk Delivered Daily at Your Doorstep in Ranchi",
  description: "100% pure, unadulterated cow milk from our own farms, delivered fresh every morning in Ranchi.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#FEF8EC] text-[#4A2411] antialiased overflow-x-hidden w-full selection:bg-[#7C401E] selection:text-white">
        <Preloader />
        <CartProvider>
          <Navbar />
          {children}
          <Cart />
        </CartProvider>
      </body>
    </html>
  );
}
