"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const textRef3 = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Elegant, slow scale of the background image
    gsap.fromTo(bgRef.current, 
      { scale: 1.1 }, 
      { scale: 1.05, duration: 15, ease: "power1.out" }
    );
    
    // Slow cinematic fade up for text
    const tl = gsap.timeline();
    tl.delay(0.5).fromTo([textRef1.current, textRef2.current, textRef3.current], 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.3, ease: "power2.out" }
    );
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#0a0a0a]">
      {/* Background with softer multiply overlay */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/projects/night final copy-op-01.jpg')" }}
      >
        {/* Softening overlays to make text readable but keep colors beautiful */}
        <div className="absolute inset-0 bg-[#0a0a0a]/50 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/10"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <p ref={textRef1} className="text-rose-500 uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-6">
          Architectural Experience
        </p>
        <h1 ref={textRef2} className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white mb-8">
          Visions Into <span className="font-semibold text-rose-600 block sm:inline">Reality.</span>
        </h1>
        <p ref={textRef3} className="text-lg md:text-xl text-neutral-400 max-w-2xl text-center font-light leading-relaxed">
          We construct more than buildings; we choreograph space, light, and geometry to breathe life into modern environments defining tomorrow.
        </p>
      </div>

      <div className="absolute bottom-12 z-10 flex flex-col items-center gap-4">
        <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">Discover</span>
        <a href="#projects" className="text-neutral-400 hover:text-white transition-colors duration-500 w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center hover:bg-rose-600 hover:border-transparent group">
          <ArrowDown size={18} className="group-hover:animate-bounce" />
        </a>
      </div>
    </section>
  );
}
