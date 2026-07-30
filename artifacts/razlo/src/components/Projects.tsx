import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Button from './ui/razlo-button';
import SmoothImage from './SmoothImage';
import { PROJECTS } from '../data/projects';
import { useCurtain } from './Curtain';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const { navigate } = useCurtain();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.project-card-home', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const featured = PROJECTS.slice(0, 4);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
        <div>
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-3">
            Selected Work
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#0E0E0E] dark:text-white leading-tight">
            Recent projects
          </h2>
        </div>
        <Button variant="secondary" size="md" onClick={() => navigate('/works')}>
          All Projects <ArrowRight size={14} />
        </Button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {featured.map((project, i) => (
          <button
            key={project.id}
            className="project-card-home group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B15D2E]"
            onClick={() => navigate('/works')}
          >
            <SmoothImage
              src={project.image}
              alt={project.title}
              className="w-full h-full transition-transform duration-700 group-hover:scale-105"
              containerClassName="w-full h-full"
              loading={i < 2 ? 'eager' : 'lazy'}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <span className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-[#FFB692]/80 mb-2 block">
                {project.category}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-white capitalize">
                {project.title}
              </h3>
            </div>
            {/* Arrow */}
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
              <ArrowRight size={14} className="text-white" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Projects;
