"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold mb-2">Stay in Style</h3>
            <p className="text-gray-400 mb-6">Subscribe to get updates on new collections and exclusive offers</p>
            <div className="flex max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 rounded-l-full focus:outline-none focus:ring-2 focus:ring-purple-600"
                aria-label="Email for newsletter"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-r-full font-semibold"
                aria-label="Subscribe to newsletter"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <span className="text-xl font-bold">riffatfusion</span>
            </Link>
            <p className="text-gray-400 mb-4">
              Discover unique fusion wear that blends tradition with contemporary style. 
              Elevate your wardrobe with our exclusive collections.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Facebook className="w-5 h-5" />} href="#" label="Facebook" />
              <SocialIcon icon={<Instagram className="w-5 h-5" />} href="#" label="Instagram" />
              <SocialIcon icon={<Twitter className="w-5 h-5" />} href="#" label="Twitter" />
              <SocialIcon icon={<Youtube className="w-5 h-5" />} href="#" label="Youtube" />
            </div>
          </motion.div>

          {/* Quick Links - Whitespace removed between tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <FooterLink href="/about" label="About Us" />
              <FooterLink href="/collections" label="Collections" />
              <FooterLink href="/new-arrivals" label="New Arrivals" />
              <FooterLink href="/sale" label="Sale" />
              <FooterLink href="/blog" label="Blog" />
            </ul>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <FooterLink href="/contact" label="Contact Us" />
              <FooterLink href="/shipping" label="Shipping Info" />
              <FooterLink href="/returns" label="Returns & Exchanges" />
              <FooterLink href="/faq" label="FAQ" />
              <FooterLink href="/size-guide" label="Size Guide" />
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <address className="not-italic">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                  <span className="text-gray-400">123 Fashion Street,Chiniot District, Punjab</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-purple-500 shrink-0" />
                  <a href="tel:92-123456789" className="text-gray-400 hover:text-purple-500 transition-colors">
                    +92 (234) 567-890
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-purple-500 shrink-0" />
                  <a href="mailto:info@riffatfusion.com" className="text-gray-400 hover:text-purple-500 transition-colors">
                    info@riffatfusion.com
                  </a>
                </li>
              </ul>
            </address>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} riffatfusion. All rights reserved.
            </p>
            <ul className="flex gap-6 text-sm">
              <FooterLink href="/privacy" label="Privacy Policy" />
              <FooterLink href="/terms" label="Terms of Service" />
              <FooterLink href="/cookies" label="Cookie Policy" />
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Cleaned FooterLink to ensure the DOM structure is:
 * <li> -> <a> -> <span>
 */
const FooterLink = ({ href, label }: { href: string; label: string }) => (
  <li>
    <Link href={href} className="group block">
      <motion.span
        whileHover={{ x: 5 }}
        className="text-gray-400 group-hover:text-purple-500 transition-colors cursor-pointer inline-block"
      >
        {label}
      </motion.span>
    </Link>
  </li>
);

const SocialIcon = ({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) => (
  <motion.a
    href={href}
    whileHover={{ y: -3 }}
    whileTap={{ scale: 0.95 }}
    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors"
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
  >
    {icon}
  </motion.a>
);