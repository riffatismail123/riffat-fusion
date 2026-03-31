"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple hardcoded credentials - jo aapne .env mein diye hain
    if (email === "riffat.ismailhm@gmail.com" && password === "neonpro1") {
      localStorage.setItem("isLoggedIn", "true");
      router.push("/dashboard");
    } else {
      setError("Invalid credentials! Use: riffat.ismailhm@gmail.com / neonpro1");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 to-amber-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black mb-2 bg-linear-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent">
            Admin Login
          </h1>
          <p className="text-gray-600">Access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
              placeholder="riffat.ismailhm@gmail.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-50 text-red-600 p-3 rounded-xl text-sm"
            >
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full bg-linear-to-r from-pink-600 to-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all active:scale-95"
          >
            Login to Dashboard
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Demo Credentials:</p>
          <p className="font-mono text-xs">riffat.ismailhm@gmail.com / neonpro1</p>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="text-pink-600 hover:text-pink-700 text-sm font-semibold">
            ← Back to Store
          </Link>
        </div>
      </motion.div>
    </div>
  );
}