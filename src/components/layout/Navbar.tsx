"use client";
import Link from 'next/link';
import Logo from '@/components/layout/Logo';

export default function Navbar() {
  return (
    <div className="fixed top-8 left-0 w-full z-50 flex justify-center px-4 pointer-events-none">
      <nav className="w-full max-w-5xl bg-black/20 backdrop-blur-[30px] border border-white/10 rounded-full px-6 py-4 shadow-2xl pointer-events-auto transition-transform duration-500">
        <div className="flex items-center justify-between">
          <Link 
            href="/" 
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-4"
          >
            <div className="text-white group-hover:text-blue-500 transition-colors duration-300">
              <Logo className="w-10 h-10 transition-transform duration-500 group-hover:scale-110" />
            </div>
            <span className="font-light tracking-wide uppercase text-white group-hover:text-blue-100 transition-colors duration-300">
              Space <span className="font-medium text-blue-500">Designers</span>
            </span>
          </Link>
          <div className="hidden md:flex flex-1 justify-end items-center gap-10">
            <Link href="/" className="text-neutral-300 hover:text-white text-xs uppercase tracking-widest font-medium transition-colors">Home</Link>
            <Link href="#projects" className="text-neutral-300 hover:text-white text-xs uppercase tracking-widest font-medium transition-colors">Projects</Link>
            <Link href="#contact" className="text-neutral-300 hover:text-white text-xs uppercase tracking-widest font-medium transition-colors">Contact</Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
