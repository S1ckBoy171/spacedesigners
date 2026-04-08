"use client";
import Logo from '@/components/layout/Logo';

export default function Footer() {
  return (
    <footer className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 mb-10" id="contact">
      <div className="max-w-7xl mx-auto rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl p-12 md:p-20 relative overflow-hidden">
        {/* Glow effect inside footer */}
        <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-white/5 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative z-10">
          {/* Brand Section */}
          <div className="flex flex-col items-start">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-4 mb-8 text-left transition-colors duration-300"
            >
              <div className="text-white group-hover:text-blue-400 transition-colors duration-300">
                <Logo className="w-14 h-14 transition-transform duration-500 group-hover:scale-110 drop-shadow-md" />
              </div>
              <h3 className="text-2xl font-light tracking-wide uppercase text-white group-hover:text-blue-100 transition-colors duration-300">
                Space <span className="font-semibold text-blue-500">Designers</span>
              </h3>
            </button>
            <p className="text-neutral-300 font-light leading-relaxed max-w-sm">
              Visionary architectural design, crafting the spaces of tomorrow with elegance and precision. Let's sculpt your future environment.
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-6 text-neutral-300 font-light text-sm tracking-wide">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white mb-2 opacity-60">Connect With Us</h4>
            <div>
              <strong className="text-white block mb-2 font-medium">Office Address</strong>
              <p className="leading-relaxed mb-3">Flat G-1, Gopala Kriti 122/281<br />Swaroop Nagar Near Madhuraj Hospital<br />Kanpur</p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Flat+G-1,+Gopala+Kriti+122%2F281,+Swaroop+Nagar+Near+Madhuraj+Hospital,+Kanpur" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-400 hover:text-white transition-colors text-xs uppercase tracking-wider font-semibold border-b border-blue-400/30 hover:border-white pb-1"
              >
                Get Directions ↗
              </a>
            </div>
            <div>
              <strong className="text-white block mb-2 font-medium">Direct Lines</strong>
              <p><a href="tel:9839800686" className="hover:text-blue-400 transition-colors">+91 9839800686</a>, <br/><a href="tel:9839800685" className="hover:text-blue-400 transition-colors">+91 9839800685</a></p>
            </div>
            <div>
              <strong className="text-white block mb-2 font-medium">Electronic Mail</strong>
              <p className="flex flex-col gap-2">
                <a href="mailto:aksachan17@gmail.com" className="hover:text-blue-400 transition-colors">aksachan17@gmail.com</a>
                <a href="mailto:spacedesigners001@gmail.com" className="hover:text-blue-400 transition-colors">spacedesigners001@gmail.com</a>
              </p>
            </div>
          </div>

          {/* Architect Info */}
          <div className="flex flex-col text-neutral-300 font-light text-sm tracking-wide">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white mb-6 opacity-60">Principal Architect</h4>
            <p className="text-3xl font-light text-white mb-2 tracking-tight drop-shadow-sm">Arun Kr. Sachan</p>
            <div className="flex items-center gap-3 text-blue-400 font-medium">
              <span className="w-8 h-[1px] bg-blue-400/50"></span>
              <span>B.Arch. & M.Arch</span>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs uppercase tracking-widest font-medium">
            © {new Date().getFullYear()} Space Designers.
          </p>
          <p className="text-white/40 text-xs uppercase tracking-widest font-medium">
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
