"use client";

import { useCart } from "../context/CartContext";
import gsap from "gsap";

const PRODUCTS = [
  {
    id: "cow_milk",
    name: "Fresh Cow Milk (1L)",
    price: 80,
    image: "/milk_bottle_1789213382242.jpg",
    description: "Pure A2 cow milk, delivered fresh every morning from local Ranchi farms."
  },
  {
    id: "buffalo_milk",
    name: "Fresh Buffalo Milk (1L)",
    price: 90,
    image: "/milk_bottle_1789213382242.jpg",
    description: "Rich, creamy buffalo milk perfect for making tea and homemade sweets."
  },
  {
    id: "ghee",
    name: "Pure Desi Ghee (500ml)",
    price: 650,
    image: "/ghee_jar_1789213403933.jpg",
    description: "Golden, aromatic desi ghee made using traditional Bilona method."
  },
  {
    id: "paneer",
    name: "Fresh Paneer (250g)",
    price: 120,
    image: "/paneer_block_1789213421810.jpg",
    description: "Soft, malai paneer made from fresh milk. Perfect for all your recipes."
  },
];

export default function ProductGrid() {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>, product: any) => {
    addToCart(product);

    const button = e.currentTarget;
    const card = button.closest('.product-card');
    const img = card?.querySelector('img');
    const cartIcon = document.getElementById('cart-icon');

    if (img && cartIcon) {
      const imgRect = img.getBoundingClientRect();
      const cartRect = cartIcon.getBoundingClientRect();

      const clone = img.cloneNode(true) as HTMLImageElement;
      clone.style.position = 'fixed';
      clone.style.top = `${imgRect.top}px`;
      clone.style.left = `${imgRect.left}px`;
      clone.style.width = `${imgRect.width}px`;
      clone.style.height = `${imgRect.height}px`;
      clone.style.zIndex = '9999';
      clone.style.borderRadius = '0.5rem';
      clone.style.objectFit = 'cover';
      clone.style.pointerEvents = 'none';

      document.body.appendChild(clone);

      gsap.to(clone, {
        top: cartRect.top + cartRect.height / 2,
        left: cartRect.left + cartRect.width / 2,
        width: 20,
        height: 20,
        opacity: 0.2,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          clone.remove();
          gsap.fromTo(cartIcon, 
            { scale: 1 }, 
            { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1, ease: "power1.inOut" }
          );
        }
      });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {PRODUCTS.map((product) => (
        <div key={product.id} className="product-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-[var(--primary)]/10 flex flex-col">
          <div className="h-48 overflow-hidden bg-[var(--background)]">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
          </div>
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-xl font-bold text-[var(--foreground)]">{product.name}</h3>
            <p className="text-sm text-[var(--foreground)]/70 mt-2 mb-4 flex-1">{product.description}</p>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-lg font-bold text-[var(--primary)]">₹{product.price}</span>
              <button
                onClick={(e) => handleAddToCart(e, product)}
                className="bg-[var(--secondary)] hover:bg-[var(--primary)] text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
