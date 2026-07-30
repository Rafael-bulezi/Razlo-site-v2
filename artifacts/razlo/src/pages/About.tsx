import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useDocumentMeta } from '../lib/useDocumentMeta';

gsap.registerPlugin(ScrollTrigger);

const STACK = [
  'React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js',
  'Framer Motion', 'Next.js', 'Vite', 'Lenis', 'Cloudinary',
  'Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Midjourney',
  'Stable Diffusion', 'Gemini API', 'GPT-4', 'Blender',
];

const HEADLINE = "We don't make websites. We build digital experiences.";

function TypingHeadline({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && <span className="animate-blink ml-0.5 border-r-2 border-[#B15D2E] dark:border-[#FFB692]">&nbsp;</span>}
    </span>
  );
}

const About = () => {
  useDocumentMeta(
    'About — Razlo Digital Studio',
    'Learn about Razlo Digital Studio, a creative technology agency based in Luanda, Angola.'
  );
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.stack-tag', {
        opacity: 0,
        scale: 0.85,
        duration: 0.4,
        stagger: 0.04,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.stack-section', start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />
      <main ref={sectionRef}>
        {/* Hero */}
        <section className="min-h-[70vh] flex items-center px-5 md:px-12 lg:px-20 pt-28 pb-16 max-w-[1400px] mx-auto">
          <div className="max-w-4xl">
            <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-6">
              About
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#0E0E0E] dark:text-white leading-tight">
              <TypingHeadline text={HEADLINE} />
            </h1>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 px-5 md:px-12 lg:px-20 bg-[#0E0E0E] dark:bg-noir-lowest">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">Who we are</h2>
              <p className="text-white/55 text-sm md:text-base leading-relaxed">
                Razlo Digital Studio is a creative technology agency born in Luanda, Angola.
                We sit at the intersection of design thinking, engineering precision, and
                cinematic storytelling — building products that earn attention in a
                distracted world.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">Our mission</h2>
              <p className="text-white/55 text-sm md:text-base leading-relaxed">
                To elevate African brands onto the global stage through world-class digital
                craftsmanship. We believe the future of creativity is here — and we're
                building it.
              </p>
            </div>
          </div>
        </section>

        {/* Stack */}
        <section className="stack-section py-24 px-5 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
          <p className="text-[#B15D2E] dark:text-[#FFB692] text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Tools & Technologies
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#0E0E0E] dark:text-white mb-10">
            Our stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {STACK.map((item) => (
              <span
                key={item}
                className="stack-tag px-4 py-2 rounded-full border border-[#0E0E0E]/12 dark:border-white/12 text-sm text-[#0E0E0E]/65 dark:text-white/65 hover:border-[#B15D2E] dark:hover:border-[#FFB692] hover:text-[#B15D2E] dark:hover:text-[#FFB692] transition-colors cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;
