"use client";
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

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
  const containerRef = useRef(null);
  const itemsRef = useRef<Array<HTMLDivElement | null>>([]);
  const titleRef = useRef(null);

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    // Title animation
    gsap.fromTo(titleRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: "power2.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
        }
      }
    );

    // Staggered grid animation
    itemsRef.current.forEach((el) => {
      if (el) {
        gsap.fromTo(el,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "circ.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            }
          }
        );
      }
    });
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
      <section id="projects" className="py-32 bg-[#0a0a0a]" ref={containerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-24 flex flex-col items-center md:items-start" ref={titleRef}>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-[2px] w-8 bg-rose-600 block"></span>
              <span className="text-rose-500 uppercase tracking-widest text-sm font-semibold">Our Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-light text-white tracking-tight">
              Selected <span className="font-medium">Works</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, i) => (
              <div
                key={project.id}
                ref={el => { itemsRef.current[i] = el; }}
                onClick={() => setSelectedProject(project)}
                className="group relative h-[450px] rounded-sm overflow-hidden bg-neutral-900 cursor-pointer"
              >
                <Image
                  src={project.src}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                />
                {/* Elegant gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent transition-opacity duration-500 opacity-60 group-hover:opacity-80"></div>

                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col">
                  <span className="text-rose-400 text-xs tracking-widest uppercase mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-medium text-white mb-1 group-hover:text-rose-100 transition-colors">{project.title}</h3>
                  <div className="h-[2px] w-0 bg-rose-600 group-hover:w-12 transition-all duration-500 ease-out mt-4"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Interactive Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] bg-[#0a0a0a]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-3 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-all bg-neutral-900/50 backdrop-blur-sm px-6 py-3 rounded-full z-10 border border-neutral-700/50 cursor-pointer"
          >
            <ArrowLeft size={20} />
            <span className="uppercase tracking-widest text-sm font-medium">Back to Gallery</span>
          </button>

          <div className="relative w-full max-w-7xl h-[85vh] bg-[#050505] shadow-2xl rounded-lg overflow-hidden border border-neutral-800/80">
            <Image
              src={selectedProject.src}
              alt={selectedProject.title}
              fill
              className="object-contain"
              priority
            />
            {/* Modal Image Label */}
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col pointer-events-none">
              <h3 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-2">{selectedProject.title}</h3>
              <p className="text-rose-500 tracking-widest uppercase text-sm font-semibold">{selectedProject.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
