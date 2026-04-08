"use client";
import { useEffect } from 'react';
import gsap from 'gsap';
import Iridescence from '@/components/backgrounds/Iridescence';

export default function Hero() {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo('.hero-text', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.5, stagger: 0.3, ease: 'power4.out' });
  }, []);

  return (
    <section
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Iridescence WebGL Background */}
      <div className="absolute inset-0 z-0">
        <Iridescence
          color={[0.15, 0.3, 0.8]}
          speed={0.8}
          amplitude={0.1}
          mouseReact={true}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl px-6 text-center">
        <p className="hero-text text-blue-400 uppercase tracking-[0.3em] text-xs md:text-sm font-semibold mb-8">
          Architectural Experience
        </p>

        <h1 className="hero-text text-5xl md:text-8xl font-light tracking-tight text-white mb-8 leading-[1.1]">
          Redefining the <br />
          <span className="font-medium text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-blue-500">
            Geometry of Living.
          </span>
        </h1>

        <p className="hero-text text-neutral-300 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-12">
          We craft spaces that transcend utility, creating environments <br className="hidden md:block" />
          where structure meets emotion.
        </p>

        <div className="hero-text flex flex-col md:flex-row items-center justify-center gap-6">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-white text-black rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10 uppercase tracking-widest text-xs">Explore Works</span>
            <div className="absolute inset-0 bg-blue-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all uppercase tracking-widest text-xs font-semibold"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce opacity-40">
        <span className="text-[10px] text-white/50 uppercase tracking-[0.3em]">scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
}
