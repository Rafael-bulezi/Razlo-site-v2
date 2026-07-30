import { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from './ui/Button';
import { useCurtain } from './Curtain';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  'AI SEO', '·', 'Web Development', '·', 'Video Production', '·',
  'Brand Identity', '·', 'Motion Design', '·', 'AI Media', '·',
];

const Hero = () => {
  const { navigate } = useCurtain();
  const heroBgRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroBgRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroBgRef.current,
        { yPercent: 0 },
        {
          yPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background */}
      <div ref={heroBgRef} className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto,f_auto,w_1920/v1773607961/lykon_for_razlos_c4abve.jpg"
          alt="Hero background"
          className="w-full h-full object-cover scale-110"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[#050505]/60" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-5 md:px-12 lg:px-20 pt-28 pb-16 max-w-[1400px] mx-auto w-full">
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#FFB692]/70 text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-6"
        >
          Creative Technology Studio · Luanda
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[2.8rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[7rem] leading-[0.92] tracking-tight text-white mb-8 max-w-[14ch]"
        >
          We make the{' '}
          <em className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFB692] to-[#B15D2E]">
            digital
          </em>{' '}
          world look good.
        </motion.h1>

        {/* Sub-copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/55 text-sm md:text-base max-w-md mb-10 leading-relaxed"
        >
          AI SEO, immersive web experiences and cinematic video production —
          all under one roof.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap gap-3"
        >
          <Button
            variant="copper"
            size="lg"
            onClick={() => navigate('/works')}
          >
            View Our Work <ArrowRight size={16} />
          </Button>
          {/* Bug fix: renamed "Protocol" → "Get in Touch" since this opens WhatsApp, not /protocol */}
          <Button
            variant="ghost"
            size="lg"
            href="https://wa.me/244926183068"
            className="text-white border border-white/20 hover:bg-white/10"
          >
            Get in Touch
          </Button>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden border-t border-white/10 py-4 bg-[#0E0E0E]/50 backdrop-blur-sm">
        <div className="marquee-track-v2">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className={
                item === '·'
                  ? 'text-[#B15D2E] text-lg'
                  : 'text-white/50 text-xs font-medium tracking-[0.15em] uppercase whitespace-nowrap'
              }
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
