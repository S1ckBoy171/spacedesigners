"use client";
import Link from 'next/link';
import Logo from '@/components/layout/Logo';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              onClick={(e) => {
                if (window.location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="group flex items-center gap-3 text-2xl font-bold tracking-tight text-white transition-colors duration-300"
            >
              {/* Logo text color changes to rose-600 on hover, causing the bottom SVG part to match the top part */}
              <div className="text-white group-hover:text-rose-600 transition-colors duration-300">
                <Logo className="w-12 h-12 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <span className="font-light tracking-wide uppercase text-xl group-hover:text-rose-100 transition-colors duration-300">
                Space <span className="font-semibold text-rose-600">Designers</span>
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-10">
              <Link href="/" className="text-neutral-400 hover:text-white px-3 py-2 text-sm uppercase tracking-widest font-light transition-colors duration-300">
                Home
              </Link>
              <Link href="#projects" className="text-neutral-400 hover:text-white px-3 py-2 text-sm uppercase tracking-widest font-light transition-colors duration-300">
                Projects
              </Link>
              <Link href="#contact" className="text-neutral-400 hover:text-white px-3 py-2 text-sm uppercase tracking-widest font-light transition-colors duration-300">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
