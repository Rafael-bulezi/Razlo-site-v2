import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Button from './ui/razlo-button';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    number: '01',
    title: 'AI SEO',
    description:
      'We deploy AI-powered search optimization strategies that compound over time — technical SEO, content clusters, and entity-based authority building for lasting visibility.',
    tags: ['Technical SEO', 'AI Content', 'Entity Authority', 'Analytics'],
  },
  {
    number: '02',
    title: 'Web Development',
    description:
      'Immersive React experiences with silky-smooth animations, micro-interactions and pixel-perfect attention to detail. Fast, accessible, and built to convert.',
    tags: ['React', 'GSAP', 'Framer Motion', 'Tailwind'],
  },
  {
    number: '03',
    title: 'Video Production',
    description:
      'Cinematic storytelling from concept to final edit. We handle everything — shooting, color grading, motion graphics, and AI-assisted post-production.',
    tags: ['Cinematography', 'Color Grading', 'Motion Graphics', 'AI Post'],
  },
  {
    number: '04',
    title: 'Brand Identity',
    description:
      'Strategic visual identities that communicate authority and elegance. Logos, typography systems, color palettes, and comprehensive brand guidelines.',
    tags: ['Logo Design', 'Typography', 'Brand Guidelines', 'Art Direction'],
  },
];

const Expertise = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.expertise-item', {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-36 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-3">
            What We Do
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#0E0E0E] dark:text-white leading-tight">
            Our expertise
          </h2>
        </div>
        {/* Bug fix: use `to` (router Link) instead of `href` to avoid full-page reload */}
        <Button variant="secondary" size="md" to="/protocol">
          Our Process <ArrowUpRight size={14} />
        </Button>
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#0E0E0E]/10 dark:bg-white/10 rounded-2xl overflow-hidden">
        {SERVICES.map((service) => (
          <motion.div
            key={service.number}
            className="expertise-item bg-[#F5F3EF] dark:bg-noir-surface p-8 md:p-10 group cursor-default"
            whileHover={{ backgroundColor: 'var(--color-noir-copper)' }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-xs font-medium text-[#0E0E0E]/30 dark:text-white/30 tracking-widest mb-4 block group-hover:text-white/50 transition-colors">
              {service.number}
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-[#0E0E0E] dark:text-white mb-4 group-hover:text-white transition-colors">
              {service.title}
            </h3>
            <p className="text-[#0E0E0E]/60 dark:text-white/60 text-sm leading-relaxed mb-6 group-hover:text-white/80 transition-colors">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[0.65rem] font-medium tracking-widest uppercase px-3 py-1 rounded-full border border-[#0E0E0E]/15 dark:border-white/15 text-[#0E0E0E]/50 dark:text-white/50 group-hover:border-white/30 group-hover:text-white/60 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Expertise;
