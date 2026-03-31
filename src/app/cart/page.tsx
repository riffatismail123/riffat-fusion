"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const loadCart = () => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCart(savedCart);
      
      // Calculate totals
      const items = savedCart.reduce((total: number, item: CartItem) => total + (item.quantity || 1), 0);
      const total = savedCart.reduce((sum: number, item: CartItem) => sum + (item.price * (item.quantity || 1)), 0);
      
      setTotalItems(items);
      setTotalPrice(total);
    } catch (error) {
      console.error("Error loading cart:", error);
      setCart([]);
      setTotalItems(0);
      setTotalPrice(0);
    }
  };

  useEffect(() => {
    loadCart();
    
    // Listen for cart updates
    const handleCartUpdate = () => loadCart();
    window.addEventListener('cartUpdated', handleCartUpdate);
    window.addEventListener('storage', handleCartUpdate);
    window.addEventListener('cartChange', handleCartUpdate);
    
    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('storage', handleCartUpdate);
      window.removeEventListener('cartChange', handleCartUpdate);
    };
  }, []);

  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(index);
      return;
    }
    
    const newCart = [...cart];
    newCart[index].quantity = newQuantity;
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    
    // Recalculate totals
    const items = newCart.reduce((total, item) => total + (item.quantity || 1), 0);
    const total = newCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setTotalItems(items);
    setTotalPrice(total);
    
    // Dispatch events
    window.dispatchEvent(new Event('cartUpdated'));
    window.dispatchEvent(new Event('storage'));
  };

  const removeFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    
    // Recalculate totals
    const items = newCart.reduce((total, item) => total + (item.quantity || 1), 0);
    const total = newCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    setTotalItems(items);
    setTotalPrice(total);
    
    window.dispatchEvent(new Event('cartUpdated'));
    window.dispatchEvent(new Event('storage'));
  };

  const clearCart = () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      setCart([]);
      setTotalItems(0);
      setTotalPrice(0);
      localStorage.setItem("cart", "[]");
      window.dispatchEvent(new Event('cartUpdated'));
      window.dispatchEvent(new Event('storage'));
    }
  };

  const sendToWhatsApp = () => {
    const phoneNumber = "923XXXXXXXXX"; 
    let message = "Hi! I want to place an order:%0A%0A";
    
    cart.forEach((item, index) => {
      const qty = item.quantity || 1;
      message += `${index + 1}. *${item.title}* x${qty} - Rs. ${(item.price * qty).toLocaleString()}%0A`;
    });

    message += `%0A*Total Items: ${totalItems}*`;
    message += `%0A*Total Amount: Rs. ${totalPrice.toLocaleString()}*`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto pt-32 px-8 pb-20">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-black italic tracking-tighter">YOUR CART</h1>
            <p className="text-gray-500 mt-2">{totalItems} items</p>
          </div>
          {cart.length > 0 && (
            <button 
              onClick={clearCart}
              className="text-red-500 font-bold text-sm underline hover:text-red-700"
            >
              Clear All
            </button>
          )}
        </div>
        
        {cart.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-400 font-bold text-2xl mb-4">Your cart is empty.</p>
            <Link href="/collections" className="text-pink-600 font-bold underline hover:text-pink-700">
              Continue Shopping →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-4xl flex justify-between items-center shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-16 h-16 rounded-xl object-cover" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://placehold.co/400";
                    }}
                  />
                  <div>
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-blue-600 font-black">Rs. {item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button 
                        onClick={() => updateQuantity(idx, (item.quantity || 1) - 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 font-bold"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity || 1}</span>
                      <button 
                        onClick={() => updateQuantity(idx, (item.quantity || 1) + 1)}
                        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-lg">Rs. {((item.price * (item.quantity || 1))).toLocaleString()}</p>
                  <button 
                    onClick={() => removeFromCart(idx)} 
                    className="text-red-500 text-sm hover:text-red-700 transition-colors mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-10 p-8 bg-black rounded-[2.5rem] text-white">
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-400 text-sm font-bold uppercase">Total Items</p>
                <p className="text-2xl font-black">{totalItems}</p>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-400 text-xs font-bold uppercase">Total Amount</p>
                  <h2 className="text-3xl font-black">Rs. {totalPrice.toLocaleString()}</h2>
                </div>
                <button 
                  onClick={sendToWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-black uppercase transition-all active:scale-95"
                >
                  Order on WhatsApp 📱
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}