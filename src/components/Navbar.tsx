"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ShoppingBag, User, Search, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();

  // Function to get cart count from localStorage
  const getCartCount = () => {
    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const totalItems = cart.reduce((total: number, item: any) => total + (item.quantity || 1), 0);
      return totalItems;
    } catch (error) {
      return 0;
    }
  };

  // Update cart count function
  const updateCartCount = () => {
    const count = getCartCount();
    setCartCount(count);
    console.log("Cart count updated:", count); // Debug log
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Initial load
    updateCartCount();

    // Listen for multiple events to ensure cart updates
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartChange', updateCartCount);
    
    // Also check every 1 second for changes (backup)
    const interval = setInterval(updateCartCount, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartChange', updateCartCount);
      clearInterval(interval);
    };
  }, []);

  // Check login status
  useEffect(() => {
    const checkLogin = () => {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true";
      setIsLoggedIn(loggedIn);
    };
    
    checkLogin();
    window.addEventListener('storage', checkLogin);
    
    return () => window.removeEventListener('storage', checkLogin);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    return path !== '/' && pathname.startsWith(path);
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.6 }} className="relative">
                <Sparkles className="w-8 h-8 text-pink-600" />
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-pink-400 rounded-full blur-xl opacity-30"
                />
              </motion.div>
              <span className="text-2xl font-black tracking-tighter bg-linear-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent">
                riffat<span className="text-gray-900">fusion</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="/" isActive={isActive('/')}>Home</NavLink>
              <NavLink href="/collections" isActive={isActive('/collections')}>Collections</NavLink>
              <NavLink href="/contact" isActive={isActive('/contact')}>Contact</NavLink>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </motion.button>

              <Link href="/cart">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
                  <ShoppingBag className="w-5 h-5" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        key="cart-badge"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1 -right-1 bg-linear-to-r from-pink-600 to-amber-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                      >
                        {cartCount > 99 ? '99+' : cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>

              {isLoggedIn ? (
                <Link href="/dashboard">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:flex items-center gap-2 bg-linear-to-r from-pink-600 to-amber-600 text-white px-4 py-2 rounded-full">
                    <User className="w-4 h-4" /> <span>Dashboard</span>
                  </motion.div>
                </Link>
              ) : (
                <Link href="/login">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block border-2 border-pink-600 text-pink-600 px-4 py-2 rounded-full hover:bg-pink-600 hover:text-white transition-all">
                    Login
                  </motion.button>
                </Link>
              )}

              <motion.button whileTap={{ scale: 0.95 }} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed top-18 left-0 right-0 bg-white shadow-lg z-40 md:hidden">
            <div className="flex flex-col p-4">
              <MobileNavLink href="/" onClick={() => setIsMobileMenuOpen(false)} isActive={isActive('/')}>Home</MobileNavLink>
              <MobileNavLink href="/collections" onClick={() => setIsMobileMenuOpen(false)} isActive={isActive('/collections')}>Collections</MobileNavLink>
              <MobileNavLink href="/contact" onClick={() => setIsMobileMenuOpen(false)} isActive={isActive('/contact')}>Contact</MobileNavLink>

              <div className="border-t border-gray-100 my-2" />

              {!isLoggedIn ? (
                <MobileNavLink href="/login" onClick={() => setIsMobileMenuOpen(false)} isActive={isActive('/login')}>
                  <span className="text-pink-600 font-bold">Login / Register</span>
                </MobileNavLink>
              ) : (
                <MobileNavLink href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} isActive={isActive('/dashboard')}>
                  <span className="text-pink-600 font-bold">Dashboard</span>
                </MobileNavLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const NavLink = ({ href, children, isActive }: { href: string; children: React.ReactNode; isActive: boolean }) => (
  <Link href={href}>
    <motion.span whileHover={{ scale: 1.05 }} className={`relative font-medium cursor-pointer group ${isActive ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'} transition-colors`}>
      {children}
      {isActive && <motion.span layoutId="activeNav" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-linear-to-r from-pink-600 to-amber-600" />}
    </motion.span>
  </Link>
);

const MobileNavLink = ({ href, onClick, children, isActive }: { href: string; onClick: () => void; children: React.ReactNode; isActive: boolean }) => (
  <Link href={href}>
    <motion.div whileTap={{ scale: 0.95 }} onClick={onClick} className={`py-3 px-4 rounded-lg transition-colors font-medium ${isActive ? 'bg-linear-to-r from-pink-50 to-amber-50 text-pink-600' : 'hover:bg-gray-50'}`}>
      {children}
    </motion.div>
  </Link>
);