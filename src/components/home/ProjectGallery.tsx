"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { X, ArrowDown } from 'lucide-react';
import { createPortal } from 'react-dom';

import BorderGlow from '@/components/animations/BorderGlow';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  { id: 1, title: 'Final View', category: 'Commercial Concept', src: '/projects/Final View_09-03-13 copy.jpg' },
  { id: 2, title: 'Sinag Dreams', category: 'Residential Display', src: '/projects/SINAG_DREMS_3d_17-05-14.jpg' },
  { id: 3, title: 'Birds Eye View', category: 'Urban Planning', src: '/projects/birds eye view.jpg' },
  { id: 4, title: 'Dev Smrit', category: 'Corporate Elevation', src: '/projects/dev_smrit_3d_26-06-15.jpg' },
  { id: 5, title: 'Front View', category: 'Modern Residence', src: '/projects/front_3d_view_26-08-11.jpg' },
  { id: 6, title: 'Penta Corner', category: 'Retail Structure', src: '/projects/penta_corner_view_8-7.jpg' },
  { id: 7, title: 'Front View ', category: 'Luxury Complex', src: '/projects/saroj_yadav_22-07-2016.jpg' },
];

export default function ProjectGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current) return;

    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.gsap-project-card') as HTMLElement[];

      cards.forEach((card, i) => {
        // 1. Entrance Fade & Slide
        gsap.fromTo(card,
          { y: 150, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
            }
          }
        );

        // 2. Sticky Depth Shrink: When the NEXT card slides over it, shrink into background
        if (i < cards.length - 1) {
          gsap.fromTo(card,
            { scale: 1, opacity: 1, filter: "blur(0px)" }, // Force explicit start values
            {
              scale: 0.9,
              opacity: 0.3,
              filter: "blur(5px)",
              transformOrigin: "top center",
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 15%", // Triggers when *this* card locks to the ceiling
                endTrigger: cards[i + 1],
                end: "top 30%", // Ends when the *next* card reaches the ceiling
                scrub: true,
              },
              immediateRender: false // Crucial! Keeps this tween mathematically separate from the entrance tween!
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedProject]);

  return (
    <>
      <section id="projects" className="relative z-10 w-full py-32 flex flex-col items-center" ref={containerRef}>

        {/* Title Flowing Natively */}
        <div className="w-full max-w-6xl px-4 md:px-8 mb-24 flex flex-col items-center md:items-start z-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-12 bg-blue-600 block shadow-[0_0_8px_rgba(37,99,235,0.8)]"></span>
            <span className="text-blue-400 uppercase tracking-widest text-sm font-medium">Our Portfolio</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-light text-white tracking-tight drop-shadow-md text-center md:text-left">
            Selected <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">Works</span>
          </h2>
        </div>

        {/* Vertical Sticky Stack Column */}
        <div className="w-full max-w-6xl px-4 flex flex-col items-center relative z-10 pb-32">

          {/* Project Cards (Native CSS Sticky logic with heavy scroll margins) */}
          {projects.map((project, i) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="gsap-project-card sticky group w-full h-[60vh] md:h-[75vh] mb-[50vh] md:mb-[70vh] cursor-pointer will-change-transform"
              style={{
                top: `calc(15vh + ${i * 1.5}rem)`, 
                zIndex: 10 + i
              }}
            >
              <BorderGlow
                borderRadius={64}
                glowRadius={50}
                glowColor="210 100 80"
                colors={['#38bdf8', '#60a5fa', '#1d4ed8']}
                className="w-full h-full"
              >
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105 origin-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 opacity-60 group-hover:opacity-80"></div>

                  <div className="absolute bottom-0 left-0 w-full p-10 md:p-14 translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col">
                    <span className="text-blue-400 text-sm tracking-widest uppercase mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-semibold drop-shadow-md">
                      {project.category}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-light text-white mb-2 group-hover:text-blue-100 transition-colors drop-shadow-lg">{project.title}</h3>
                    <div className="h-[1px] w-0 bg-white/50 group-hover:w-24 transition-all duration-700 ease-out mt-6"></div>
                  </div>
                </div>
              </BorderGlow>
            </div>
          ))}

          {/* 8th Final Concept: Contact Us Spatial Card */}
          <div
            className="gsap-project-card sticky group w-full h-[50vh] md:h-[60vh] rounded-[3.5rem] will-change-transform"
            style={{
              top: `calc(15vh + ${projects.length * 1.5}rem)`,
              zIndex: 10 + projects.length
            }}
          >
            <BorderGlow
                borderRadius={64}
                glowRadius={60}
                glowColor="210 100 90"
                colors={['#60a5fa', '#3b82f6', '#2563eb']}
                className="w-full h-full"
            >
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden bg-black/40 flex flex-col items-center justify-center text-center p-8 border border-white/5">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>

                <h3 className="text-4xl md:text-6xl font-light text-white mb-6 tracking-tight drop-shadow-xl z-10">
                  Ready to Build <br /><span className="font-semibold text-transparent bg-clip-text bg-gradient-to-br from-white to-blue-500">Your Vision?</span>
                </h3>
                <p className="text-neutral-300 max-w-lg mb-10 text-lg font-light leading-relaxed z-10">
                  Connect with our principal architects and transform your next conceptual space into a physical reality.
                </p>

                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="z-10 flex items-center gap-4 bg-white text-black hover:bg-neutral-200 hover:scale-105 active:scale-95 transition-all duration-300 px-8 py-4 rounded-full font-semibold uppercase tracking-widest text-xs"
                >
                  <span>Contact Us</span>
                  <ArrowDown size={16} />
                </button>
              </div>
            </BorderGlow>
          </div>

        </div>
      </section>

      {/* Fullscreen Interactive Glass Modal pushed globally above all headers via Portal */}
      {mounted && selectedProject && createPortal(
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-[50px] flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-8 right-6 md:top-10 md:right-10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 active:scale-95 transition-all bg-white/10 backdrop-blur-md border border-white/20 shadow-lg p-3 rounded-full z-[10000] cursor-pointer"
            aria-label="Close portfolio viewer"
          >
            <X size={24} strokeWidth={1.5} />
          </button>

          <div className="relative w-full max-w-7xl h-[85vh] bg-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] rounded-[3rem] overflow-hidden border border-white/10 flex flex-col mt-16 md:mt-0">
            <div className="relative flex-grow">
              <Image
                src={selectedProject.src}
                alt={selectedProject.title}
                fill
                className="object-contain p-4 md:p-8 drop-shadow-2xl"
                priority
              />
            </div>
            <div className="p-8 border-t border-white/10 bg-black/20 backdrop-blur-md flex flex-col pointer-events-none">
              <h3 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-2 drop-shadow-lg">{selectedProject.title}</h3>
              <p className="text-blue-400 tracking-widest uppercase text-sm font-semibold">{selectedProject.category}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
