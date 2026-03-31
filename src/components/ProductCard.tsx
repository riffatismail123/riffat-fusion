"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

interface ProductProps {
  id: number;
  title: string;
  price: number;
  category: string;
  image?: string | null;
  isAdmin?: boolean;
}

export default function ProductCard({ id, title, price, category, image, isAdmin = false }: ProductProps) {
  const [isAdding, setIsAdding] = useState(false);

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    
    try {
      // Get existing cart
      const cartString = localStorage.getItem("cart");
      let cart = cartString ? JSON.parse(cartString) : [];
      
      // Check if product already exists
      const existingIndex = cart.findIndex((item: any) => item.id === id);
      
      if (existingIndex !== -1) {
        // Increase quantity if already exists
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + 1;
        alert(`✓ ${title} quantity increased to ${cart[existingIndex].quantity}! 🛒`);
      } else {
        // Add new item
        const newItem = { 
          id, 
          title, 
          price, 
          image: image || "https://placehold.co/400",
          quantity: 1 
        };
        cart.push(newItem);
        alert(`✓ ${title} added to cart! 🛒`);
      }
      
      // Save to localStorage
      localStorage.setItem("cart", JSON.stringify(cart));
      
      // Dispatch events to update navbar
      window.dispatchEvent(new Event('cartUpdated'));
      window.dispatchEvent(new Event('storage'));
      
      // Force re-render of navbar cart count
      const cartEvent = new CustomEvent('cartChange', { detail: { cart } });
      window.dispatchEvent(cartEvent);
      
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart. Please try again.");
    } finally {
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  return (
    <div className="group relative bg-white rounded-[2.5rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
      <Link href={`/product/${id}`}>
        <div className="relative h-60 w-full rounded-4xl overflow-hidden bg-gray-50 cursor-pointer">
          <img 
            src={image || "https://placehold.co/400"} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://placehold.co/400";
            }}
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
            {category}
          </div>
        </div>

        <div className="mt-6 px-2">
          <h3 className="text-lg font-bold text-gray-800 truncate">{title}</h3>
          <p className="text-2xl font-black mt-1 text-blue-600">Rs. {price.toLocaleString()}</p>
        </div>
      </Link>
      
      {!isAdmin && (
        <div className="mt-4 flex gap-2 px-2">
          <Link href={`/product/${id}`} className="flex-1">
            <button className="w-full py-3 bg-gray-100 rounded-xl text-[10px] font-black uppercase hover:bg-gray-200 transition-all">
              Details
            </button>
          </Link>
          <button 
            onClick={addToCart}
            disabled={isAdding}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase transition-all active:scale-95 ${
              isAdding 
                ? 'bg-green-500 text-white cursor-wait' 
                : 'bg-black text-white hover:bg-blue-600 shadow-lg'
            }`}
          >
            {isAdding ? '✓ ADDED!' : 'Add to Cart 🛒'}
          </button>
        </div>
      )}
    </div>
  );
}