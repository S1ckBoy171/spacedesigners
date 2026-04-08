import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Space Designers | Architectural Displays",
  description: "Modern architectural project displays and concepts.",
  openGraph: {
    title: "Space Designers",
    description: "Modern architectural project displays",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-black text-slate-50 min-h-screen flex flex-col antialiased font-sans font-feature-settings-default selection:bg-blue-600 selection:text-white">
        {/* Spatial background gradients */}
        <div className="glass-bg">
          <div className="glass-blob blob-1"></div>
          <div className="glass-blob blob-2"></div>
          <div className="glass-blob blob-3"></div>
        </div>

        <Navbar />
        <div className="flex-grow z-10 relative">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
