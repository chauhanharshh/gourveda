"use client";

import { useState } from "react";

const PRODUCTS = [
  { id: "cow_milk", name: "Fresh Cow Milk (1L)" },
  { id: "buffalo_milk", name: "Fresh Buffalo Milk (1L)" },
  { id: "paneer", name: "Fresh Paneer (250g)" },
  { id: "ghee", name: "Pure Desi Ghee (500ml)" },
  { id: "curd", name: "Fresh Curd / Dahi (500g)" },
];

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [selectedProducts, setSelectedProducts] = useState<{ [key: string]: number }>({});

  const handleProductChange = (id: string, qty: number) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [id]: qty,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const orderItems = PRODUCTS.map((p) => {
      const qty = selectedProducts[p.id] || 0;
      return qty > 0 ? `${p.name} - Qty: ${qty}` : null;
    }).filter(Boolean);

    if (orderItems.length === 0) {
      alert("Please select at least one product.");
      return;
    }

    const message = `Hello Gourveda! I would like to place an order:
    
*Customer Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Address: ${formData.address}

*Order:*
${orderItems.join("\n")}

Please confirm my order. Thank you!`;

    const whatsappNumber = "919999999999"; // Placeholder number
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl max-w-2xl mx-auto border-t-4 border-[var(--primary)]">
      <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6 text-center">Place Your Order</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-[var(--primary)]">1. Select Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-[var(--secondary)] transition-colors">
                <span className="text-[var(--foreground)] font-medium text-sm">{product.name}</span>
                <input
                  type="number"
                  min="0"
                  max="20"
                  placeholder="0"
                  className="w-16 p-1 text-center border border-gray-300 rounded focus:ring-2 focus:ring-[var(--secondary)] focus:outline-none"
                  value={selectedProducts[product.id] || ""}
                  onChange={(e) => handleProductChange(product.id, parseInt(e.target.value) || 0)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-lg font-semibold text-[var(--primary)]">2. Delivery Details</h3>
          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Full Name</label>
            <input
              required
              type="text"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:outline-none"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Phone Number</label>
            <input
              required
              type="tel"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:outline-none"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter your phone number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--foreground)] mb-1">Delivery Address</label>
            <textarea
              required
              rows={3}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:outline-none resize-none"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Enter your complete delivery address in Ranchi"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--primary)] hover:bg-[var(--foreground)] text-white font-bold py-3.5 px-4 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
             <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Order via WhatsApp
        </button>
      </form>
    </div>
  );
}
