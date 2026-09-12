"use client";

import { useCart } from "../context/CartContext";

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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {PRODUCTS.map((product) => (
        <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-[var(--primary)]/10 flex flex-col">
          <div className="h-48 overflow-hidden bg-[var(--background)]">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
          </div>
          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-xl font-bold text-[var(--foreground)]">{product.name}</h3>
            <p className="text-sm text-[var(--foreground)]/70 mt-2 mb-4 flex-1">{product.description}</p>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-lg font-bold text-[var(--primary)]">₹{product.price}</span>
              <button
                onClick={() => addToCart(product)}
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
