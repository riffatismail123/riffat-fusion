"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Truck, RefreshCw, Gem, HandHeart, Palette, Footprints } from "lucide-react";
import { useRef } from "react";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  const collections = [
    {
      id: 1,
      title: "Luxury Pret",
      image: "/lux2.jpg",
      items: 42,
      gradient: "from-pink-500 to-rose-500",
      category: "dresses"
    },
    {
      id: 2,
      title: "Bridal Collection",
      image: "/brd1.jpg",
      items: 28,
      gradient: "from-red-500 to-pink-500",
      category: "dresses"
    },
    {
      id: 3,
      title: "Traditional Khussa",
      image: "/khus1.jpg",
      items: 56,
      gradient: "from-amber-500 to-orange-500",
      category: "shoes"
    },
    {
      id: 4,
      title: "Heritage Jewelry",
      image: "/jew4.jpg",
      items: 89,
      gradient: "from-yellow-500 to-amber-500",
      category: "jewelry"
    }
  ];

  // Pakistani Dress Collection (using ProductCard format)
  const dressCollection = [
    {
      id: 101,
      title: "Luxury Lawn Suit",
      price: 12999,
      category: "dresses",
      image: "/lawndr1.jpg",
    },
    {
      id: 102,
      title: "Embroidered Chiffon",
      price: 24999,
      category: "dresses",
      image: "/emb-sh2.jpg",
    },
    {
      id: 103,
      title: "Festive Velvet Gown",
      price: 34999,
      category: "dresses",
      image: "/vel1.jpg",
    },
    {
      id: 104,
      title: "Traditional Sharara",
      price: 29999,
      category: "dresses",
      image: "/shar1.jpg",
    }
  ];

  // Pakistani Jewelry Collection
  const jewelryCollection = [
    {
      id: 105,
      title: "Gold Plated Jhumkas",
      price: 4999,
      category: "jewelry",
      image: "/jhumk1.jpg",
    },
    {
      id: 106,
      title: "Kundan Bridal Set",
      price: 18999,
      category: "jewelry",
      image: "/kundn.jpg",
    },
    {
      id: 107,
      title: "Polki Earrings",
      price: 8999,
      category: "jewelry",
      image: "/polki.jpg",
    },
    {
      id: 108,
      title: "Mathematical Necklace",
      price: 12999,
      category: "jewelry",
      image: "/math.jpg",
    }
  ];

  // Pakistani Footwear Collection
  const footwearCollection = [
    {
      id: 109,
      title: "Handmade Khussa",
      price: 3999,
      category: "shoes",
      image: "/khus1.jpg",
    },
    {
      id: 110,
      title: "Embroidered Peshawari",
      price: 4499,
      category: "shoes",
      image: "/peshw1.jpg",
    },
    {
      id: 111,
      title: "Golden Khussa",
      price: 5999,
      category: "shoes",
      image: "/gold-khus.jpg",
    },
    {
      id: 112,
      title: "Bridal Khussa",
      price: 7999,
      category: "shoes",
      image: "/khus3.jpg",
    }
  ];

  // Makeup Collection
  const makeupCollection = [
    {
      id: 113,
      title: "Bridal Makeup Kit",
      price: 8999,
      category: "makeup",
      image: "/brid-kit.jpg",
    },
    {
      id: 114,
      title: "Lipstick Set",
      price: 2499,
      category: "makeup",
      image: "/lipst.jpg",
    },
    {
      id: 115,
      title: "Eyeshadow Palette",
      price: 3999,
      category: "makeup",
      image: "/eye-sh.jpg",
    },
    {
      id: 116,
      title: "Foundation Set",
      price: 4499,
      category: "makeup",
      image: "/found1.jpg",
    }
  ];

  const categories = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Luxury Pret",
      items: "124+ Designs",
      color: "from-pink-500 to-rose-500",
      link: "/collections/dresses"
    },
    {
      icon: <Gem className="w-8 h-8" />,
      title: "Bridal Wear",
      items: "56+ Designs",
      color: "from-red-500 to-pink-500",
      link: "/collections/dresses"
    },
    {
      icon: <HandHeart className="w-8 h-8" />,
      title: "Jewelry",
      items: "89+ Pieces",
      color: "from-yellow-500 to-amber-500",
      link: "/collections/jewelry"
    },
    {
      icon: <Footprints className="w-8 h-8" />,
      title: "Khussa",
      items: "78+ Designs",
      color: "from-amber-500 to-orange-500",
      link: "/collections/shoes"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Makeup",
      items: "112+ Products",
      color: "from-purple-500 to-pink-500",
      link: "/collections/makeup"
    }
  ];

  const features = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Free Shipping",
      description: "On orders over ₹5,000"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Payment",
      description: "100% secure transactions"
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Easy Returns",
      description: "7-day return policy"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Premium Quality",
      description: "Handcrafted excellence"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Pakistani Theme */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?ixlib=rb-4.0.3&w=1920&h=1080&fit=crop"
            alt="Pakistani Fashion Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-rrom-black/80 via-black/60 to-transparent" />
        </motion.div>

        <div className="relative z-10 text-white max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-semibold tracking-wider mb-4">
              ✨ PAKISTAN'S FINEST FUSION WEAR
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Where Tradition Meets
            <span className="block bg-linear-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent">
              Modern Elegance
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl"
          >
            Discover exquisite Pakistani dresses, traditional khussa, heritage jewelry, and premium makeup
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/collections">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-linear-to-r from-pink-600 to-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-2"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link href="/collections">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all"
              >
                Explore Collections
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-linear-to-b from-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our diverse range of Pakistani fashion and lifestyle products
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <Link href={category.link} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="text-center group cursor-pointer"
                >
                  <div className={`w-24 h-24 mx-auto mb-4 rounded-full bg-linear-to-r ${category.color} p-0.5 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-gray-800 group-hover:text-pink-600 transition-colors">
                      {category.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold mb-1">{category.title}</h3>
                  <p className="text-sm text-gray-500">{category.items}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-linear-to-r from-pink-600 to-amber-600 rounded-full flex items-center justify-center text-white mx-auto mb-4"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Featured Collections</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Handpicked pieces that showcase the beauty of Pakistani craftsmanship
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-linear-to-t ${collection.gradient} opacity-60 group-hover:opacity-70 transition-opacity`} />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                  <p className="mb-4">{collection.items} Items</p>
                  <Link href={`/collections/${collection.category}`}>
                    <motion.button
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-2 font-semibold"
                    >
                      Explore Collection
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pakistani Dresses Section - Using ProductCard */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">Premium Pakistani Dresses</h2>
              <p className="text-gray-600">Elegant designs for every occasion</p>
            </div>
            <Link href="/collections/dresses">
              <motion.button
                whileHover={{ x: 5 }}
                className="text-pink-600 font-semibold flex items-center gap-2"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dressCollection.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                category={item.category}
                image={item.image}
                isAdmin={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Jewelry Section - Using ProductCard */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">Heritage Jewelry</h2>
              <p className="text-gray-600">Timeless pieces for the modern woman</p>
            </div>
            <Link href="/collections/jewelry">
              <motion.button
                whileHover={{ x: 5 }}
                className="text-pink-600 font-semibold flex items-center gap-2"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {jewelryCollection.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                category={item.category}
                image={item.image}
                isAdmin={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Footwear Section - Using ProductCard */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">Traditional Khussa</h2>
              <p className="text-gray-600">Handcrafted footwear with modern comfort</p>
            </div>
            <Link href="/collections/shoes">
              <motion.button
                whileHover={{ x: 5 }}
                className="text-pink-600 font-semibold flex items-center gap-2"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {footwearCollection.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                category={item.category}
                image={item.image}
                isAdmin={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Makeup Collection Section - Using ProductCard */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-between items-center mb-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">Premium Makeup</h2>
              <p className="text-gray-600">Complete your look with our makeup collection</p>
            </div>
            <Link href="/collections/makeup">
              <motion.button
                whileHover={{ x: 5 }}
                className="text-pink-600 font-semibold flex items-center gap-2"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {makeupCollection.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                category={item.category}
                image={item.image}
                isAdmin={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Pakistani Theme */}
      <section className="py-20 bg-linear-to-r from-pink-600 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?ixlib=rb-4.0.3&w=1920&h=1080&fit=crop"
            alt="Pattern"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Embrace Elegance?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join our community and get 15% off on your first Pakistani outfit
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-4 rounded-full flex-1 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-pink-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Subscribe Now
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}