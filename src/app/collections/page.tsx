"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string | null;
}

export default function CollectionsPage() {
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch database products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/all-products");
        if (res.ok) {
          const data = await res.json();
          setDbProducts(data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Hardcoded collections (existing wale - bilkul same)
  const collections = [
    {
      id: 1,
      title: "Luxury Pret",
      description: "Elegant lawn suits for every occasion",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?ixlib=rb-4.0.3&w=600&h=800&fit=crop",
      items: 42,
      color: "from-pink-500 to-rose-500",
      slug: "luxury-pret",
      category: "dresses"
    },
    {
      id: 2,
      title: "Bridal Edit",
      description: "Exquisite bridal wear",
      image: "/bri.jpg",
      items: 28,
      color: "from-red-500 to-pink-500",
      slug: "bridal-edit",
      category: "dresses"
    },
    {
      id: 3,
      title: "Khussa Collection",
      description: "Handcrafted traditional footwear",
      image: "/peshw2.jpg",
      items: 56,
      color: "from-amber-500 to-orange-500",
      slug: "khussa-collection",
      category: "shoes"
    },
    {
      id: 4,
      title: "Heritage Jewelry",
      description: "Timeless gold & kundan pieces",
      image: "/jew5.jpg",
      items: 89,
      color: "from-yellow-500 to-amber-500",
      slug: "heritage-jewelry",
      category: "jewelry"
    },
    {
      id: 5,
      title: "Festive Wear",
      description: "Perfect for Eid & celebrations",
      image: "/enb-shif1.jpg",
      items: 34,
      color: "from-purple-500 to-pink-500",
      slug: "festive-wear",
      category: "dresses"
    },
    {
      id: 6,
      title: "Makeup Masters",
      description: "Premium bridal makeup",
      image: "/br-make.jpg",
      items: 67,
      color: "from-pink-500 to-purple-500",
      slug: "makeup-masters",
      category: "makeup"
    }
  ];

  // Filter database products by category
  const getProductsByCategory = (category: string) => {
    return dbProducts.filter(p => p.category.toLowerCase() === category.toLowerCase());
  };

  // Get all database products for "All Products" section
  const allDbProducts = dbProducts;

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      {/* Header */}
      <div className="bg-linear-to-r from-pink-600 to-amber-600 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Our Collections</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Curated Pakistani fashion for the modern woman
          </p>
          {!loading && dbProducts.length > 0 && (
            <p className="text-white/80 text-sm mt-2">
              ✨ {dbProducts.length} new items added!
            </p>
          )}
        </div>
      </div>

      {/* Collections Grid - Existing wale bilkul same */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className={`absolute inset-0 bg-linear-to-t ${collection.color} opacity-10 group-hover:opacity-40 transition-opacity`} />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{collection.title}</h3>
                <p className="text-sm mb-2 text-white/90">{collection.description}</p>
                <p className="mb-3">{collection.items} Items</p>
                <Link href={`/collections/${collection.slug}`}>
                  <button className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
                    Explore <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Newly Added Products Section - Yahan database products show honge */}
      {!loading && allDbProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 mt-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black mb-2 bg-linear-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent">
              Newly Added Items
            </h2>
            <p className="text-gray-500">Fresh arrivals just for you</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allDbProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                category={product.category}
                image={product.image}
                isAdmin={false}
              />
            ))}
          </div>

          {allDbProducts.length > 8 && (
            <div className="text-center mt-8">
              <Link href="/all-products">
                <button className="text-pink-600 font-semibold hover:text-pink-700 transition-colors">
                  View All {allDbProducts.length} Products →
                </button>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="max-w-7xl mx-auto px-4 mt-20 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
          <p className="mt-2 text-gray-500">Loading new items...</p>
        </div>
      )}

    
    </div>
  );
}