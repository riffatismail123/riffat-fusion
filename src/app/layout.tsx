import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

// Vercel Deployment ke liye Base URL handle karna
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "riffatfusion | Luxury Ethnic Fusion",
    template: "%s | riffatfusion"
  },
  description: "Discover unique fusion wear that blends tradition with contemporary style. Premium designer wear by Riffat Ismail.",
  keywords: ["fusion wear", "ethnic wear", "contemporary fashion", "designer wear", "riffatfusion", "Pakistan fashion"],
  authors: [{ name: "Riffat Ismail", url: "https://riffat-fusion.vercel.app" }],
  creator: "Riffat Ismail",
  openGraph: {
    title: "riffatfusion | Elevate Your Style",
    description: "Discover the art of contemporary fusion wear. Add style to life.",
    url: baseUrl,
    siteName: "riffatfusion",
    images: [
      {
        url: "/og-image.jpg", // Make sure this image is in your /public folder
        width: 1200,
        height: 630,
        alt: "riffatfusion Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "riffatfusion | Luxury Ethnic Fusion",
    description: "Add style to life with our unique fusion collection.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased font-poppins bg-white text-black`}
      >
        <Navbar />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}