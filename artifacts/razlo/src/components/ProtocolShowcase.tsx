import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Button from './ui/razlo-button';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We start with a deep-dive into your brand, goals, and competitive landscape. No templates — every engagement begins from first principles.',
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'A bespoke roadmap that connects your business objectives to creative and technical execution. We define success metrics before we write a single line of code.',
  },
  {
    number: '03',
    title: 'Execution',
    description:
      'Our team builds with precision — iterative delivery, regular check-ins, and a relentless focus on craft at every layer of the stack.',
  },
  {
    number: '04',
    title: 'Launch & Growth',
    description:
      'We ship, monitor, and optimize. Our work doesn\'t end at launch — we\'re partners in long-term digital growth.',
  },
];

const ProtocolShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.protocol-step', {
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 px-5 md:px-12 lg:px-20 bg-[#0E0E0E] dark:bg-noir-lowest"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="text-[#FFB692]/60 text-xs font-medium tracking-[0.2em] uppercase mb-3">
              How We Work
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              The protocol
            </h2>
          </div>
          <Button variant="outline" size="md" to="/protocol">
            Full Details <ArrowRight size={14} />
          </Button>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {STEPS.map((step) => (
            <div key={step.number} className="protocol-step bg-[#0E0E0E] dark:bg-noir-lowest p-8 md:p-10">
              <span className="text-[#FFB692]/30 text-xs font-medium tracking-widest mb-5 block">
                {step.number}
              </span>
              <h3 className="font-serif text-xl md:text-2xl text-white mb-4">{step.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProtocolShowcase;
