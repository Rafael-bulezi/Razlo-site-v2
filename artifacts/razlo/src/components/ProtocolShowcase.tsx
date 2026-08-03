import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Button from './ui/razlo-button';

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
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [34, -34]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0E0E0E] px-5 py-24 text-white md:px-12 md:py-40 lg:px-20 dark:bg-noir-lowest"
    >
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#B15D2E]/20 blur-[100px]" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-20 grid gap-10 md:grid-cols-[1fr_.7fr] md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFB692]">How the work moves</p>
            <motion.h2 style={{ y: titleY }} className="max-w-3xl font-serif text-[clamp(4rem,8vw,8rem)] leading-[0.78] tracking-[-0.07em]">THE<br /><em className="text-[#FFB692]">PROTOCOL.</em></motion.h2>
          </div>
          <div className="md:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-white/55">No mystery handoffs or bloated process. Just a clear sequence that lets the idea get sharper at every stage.</p>
            <Button variant="outline" size="md" to="/protocol" className="mt-7 !border-white/35 !text-white hover:!bg-white/10">
              See all five phases <ArrowRight size={14} />
            </Button>
          </div>
        </div>

        <div className="grid border-y border-white/12 md:grid-cols-4">
          {STEPS.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative min-h-[290px] border-b border-white/12 p-6 last:border-b-0 md:border-b-0 md:border-r md:p-8 md:last:border-r-0"
            >
              <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[0.22em] text-white/35">{step.number}</span><ArrowUpRight size={15} className="text-[#FFB692] opacity-0 transition-opacity group-hover:opacity-100" /></div>
              <div className="mt-24"><h3 className="font-serif text-3xl leading-none text-white">{step.title}</h3><p className="mt-5 text-sm leading-relaxed text-white/45">{step.description}</p></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProtocolShowcase;
