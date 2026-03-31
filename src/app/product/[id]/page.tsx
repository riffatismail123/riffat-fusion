"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string | null;
}

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (!id) return;
    
    async function fetchProduct() {
      try {
        console.log("Fetching product with ID:", id);
        const res = await fetch(`/api/products/${id}`);
        
        if (!res.ok) {
          console.error("API response not OK:", res.status);
          if (res.status === 404) {
            setProduct(null);
            return;
          }
          throw new Error(`HTTP ${res.status}`);
        }
        
        const data = await res.json();
        console.log("Product data:", data);
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }
    
    fetchProduct();
  }, [id]);

  const addToCart = () => {
    if (!product) return;
    setIsAdding(true);
    
    try {
      // Get existing cart
      const cartString = localStorage.getItem("cart");
      let cart = cartString ? JSON.parse(cartString) : [];
      
      // Check if product already exists
      const existingIndex = cart.findIndex((item: any) => item.id === product.id);
      
      if (existingIndex !== -1) {
        // Update quantity if exists
        cart[existingIndex].quantity = (cart[existingIndex].quantity || 1) + quantity;
      } else {
        // Add new item
        cart.push({ 
          id: product.id, 
          title: product.title, 
          price: product.price, 
          image: product.image || "https://placehold.co/400",
          quantity: quantity 
        });
      }
      
      // Save to localStorage
      localStorage.setItem("cart", JSON.stringify(cart));
      
      // Dispatch events to update navbar
      window.dispatchEvent(new Event('cartUpdated'));
      window.dispatchEvent(new Event('storage'));
      
      alert(`✓ ${quantity} x ${product.title} added to cart! 🛒`);
    } catch (error) {
      console.error("Add to cart error:", error);
      alert("Failed to add to cart. Please try again.");
    } finally {
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
        </div>
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="text-center py-32">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Product Not Found</h1>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link href="/collections" className="inline-flex items-center gap-2 text-pink-600 font-semibold hover:text-pink-700 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Browse Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/collections" className="inline-flex items-center gap-2 text-gray-500 hover:text-pink-600 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Collections
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="bg-gray-50 rounded-3xl overflow-hidden p-8">
              <img 
                src={product.image || "https://placehold.co/600"} 
                alt={product.title}
                className="w-full h-auto object-contain rounded-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://placehold.co/600";
                }}
              />
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-pink-100 text-pink-600 font-semibold uppercase text-xs rounded-full">
                  {product.category}
                </span>
                <h1 className="text-4xl font-black mt-4">{product.title}</h1>
              </div>

              <p className="text-3xl font-black text-pink-600 mb-6">
                Rs. {product.price.toLocaleString()}
              </p>

              <div className="mb-8">
                <h3 className="font-semibold mb-2 text-gray-700">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || "No description available for this product."}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-semibold text-gray-700">Quantity:</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 font-bold text-xl transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-semibold text-xl">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 font-bold text-xl transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button 
                onClick={addToCart}
                disabled={isAdding}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                  isAdding 
                    ? 'bg-green-500 text-white cursor-wait' 
                    : 'bg-black text-white hover:bg-pink-600 active:scale-95'
                }`}
              >
                {isAdding ? '✓ ADDED TO CART!' : `Add to Cart 🛒`}
              </button>

              {/* WhatsApp Help */}
              <div className="mt-6 p-4 bg-green-50 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-green-700 uppercase">Need Help?</p>
                  <p className="font-semibold text-green-900">Chat with us on WhatsApp</p>
                </div>
                <a 
                  href={`https://wa.me/923XXXXXXXXX?text=Hi! I'm interested in ${product.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-semibold"
                >
                  📱 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}