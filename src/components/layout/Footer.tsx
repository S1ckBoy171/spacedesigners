"use client";
import Logo from '@/components/layout/Logo';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] py-20 relative overflow-hidden" id="contact">
      {/* Decorative gradient blur in background */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
        {/* Brand Section */}
        <div className="flex flex-col items-start">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-4 mb-8 text-left transition-colors duration-300"
          >
            <div className="text-white group-hover:text-rose-600 transition-colors duration-300">
              <Logo className="w-14 h-14 transition-transform duration-300 group-hover:scale-105" />
            </div>
            <h3 className="text-2xl font-light tracking-wide uppercase text-white group-hover:text-rose-100 transition-colors duration-300">
              Space <span className="font-semibold text-rose-600">Designers</span>
            </h3>
          </button>
          <p className="text-neutral-500 font-light leading-relaxed max-w-sm">
            Visionary architectural design, crafting the spaces of tomorrow with elegance and precision. Let's sculpt your future environment.
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-6 text-neutral-400 font-light text-sm tracking-wide">
          <h4 className="text-sm font-semibold tracking-widest uppercase text-white mb-2">Connect With Us</h4>
          <div>
            <strong className="text-neutral-200 block mb-1">Office Address</strong>
            <p className="leading-relaxed mb-3">Flat G-1, Gopala Kriti 122/281<br />Swaroop Nagar Near Madhuraj Hospital<br />Kanpur</p>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Flat+G-1,+Gopala+Kriti+122%2F281,+Swaroop+Nagar+Near+Madhuraj+Hospital,+Kanpur" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-rose-500 hover:text-white transition-colors text-xs uppercase tracking-wider font-semibold border-b border-rose-500/30 hover:border-white pb-0.5"
            >
              Get Directions ↗
            </a>
          </div>
          <div>
            <strong className="text-neutral-200 block mb-1">Direct Lines</strong>
            <p><a href="tel:9839800686" className="hover:text-rose-400 transition-colors">+91 9839800686</a>, <a href="tel:9839800685" className="hover:text-rose-400 transition-colors">+91 9839800685</a></p>
          </div>
          <div>
            <strong className="text-neutral-200 block mb-1">Electronic Mail</strong>
            <p className="flex flex-col gap-1">
              <a href="mailto:aksachan17@gmail.com" className="hover:text-rose-400 transition-colors">aksachan17@gmail.com</a>
              <a href="mailto:spacedesigners001@gmail.com" className="hover:text-rose-400 transition-colors">spacedesigners001@gmail.com</a>
            </p>
          </div>
        </div>

        {/* Architect Info */}
        <div className="flex flex-col text-neutral-400 font-light text-sm tracking-wide">
          <h4 className="text-sm font-semibold tracking-widest uppercase text-white mb-6">Principal Architect</h4>
          <p className="text-2xl font-medium text-rose-500 mb-2 tracking-normal">Arun Kr. Sachan</p>
          <div className="flex items-center gap-2 text-neutral-500">
            <span className="w-6 h-[1px] bg-neutral-700"></span>
            <span>B.Arch. & M.Arch</span>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-neutral-900/50 text-center flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-neutral-600 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} Space Designers.
        </p>
        <p className="text-neutral-600 text-xs uppercase tracking-widest">
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
