import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function StudioStatement() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  
  return (
    <section ref={containerRef} className="relative overflow-hidden bg-[#EAE6DE] dark:bg-[#111111] py-32 md:py-48 px-6 lg:px-20 text-[#131313] dark:text-white">
      {/* Noise / Grain */}
      <div className="absolute inset-0 opacity-[0.35] mix-blend-overlay pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      
      {/* Editorial subtle layout lines */}
      <div className="absolute top-0 bottom-0 left-[10%] w-[1px] bg-[#131313]/[0.03] dark:bg-white/[0.03] pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-[10%] w-[1px] bg-[#131313]/[0.03] dark:bg-white/[0.03] pointer-events-none" />

      {/* Drifting Glass Forms */}
      <motion.div style={{ y: y1 }} className="absolute top-[15%] right-[12%] w-[35vw] max-w-[350px] h-[40vw] max-h-[400px] rounded-[2.5rem] border border-white/60 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-xl shadow-[0_30px_60px_rgba(80,60,30,.06)] dark:shadow-[0_30px_60px_rgba(0,0,0,.3)] pointer-events-none -rotate-3 -z-10 flex flex-col justify-end p-6">
        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#131313]/40 dark:text-white/30 text-right">01 / Aesthetics</span>
      </motion.div>
      
      <motion.div style={{ y: y2 }} className="absolute bottom-[10%] left-[8%] w-[22vw] max-w-[220px] h-[22vw] max-h-[220px] rounded-[50%] border border-white/60 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md shadow-[0_24px_50px_rgba(80,60,30,.08)] dark:shadow-[0_30px_60px_rgba(0,0,0,.3)] pointer-events-none rotate-6 -z-10 flex items-center justify-center">
        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#131313]/40 dark:text-white/30 text-center">Engineered<br/>Impact</span>
      </motion.div>

      {/* Tiny Shards */}
      <motion.div style={{ y: y3 }} className="absolute top-[40%] left-[25%] w-16 h-8 -rotate-12 rounded-full border border-white/70 dark:border-white/20 bg-white/50 dark:bg-white/10 backdrop-blur-md shadow-sm -z-10"></motion.div>
      <motion.div style={{ y: y1 }} className="absolute bottom-[35%] right-[28%] w-10 h-10 rotate-45 rounded-lg border border-white/70 dark:border-white/20 bg-white/50 dark:bg-white/10 backdrop-blur-md shadow-sm -z-10"></motion.div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 rounded-full border border-[#131313]/10 dark:border-white/10 bg-white/20 dark:bg-white/5 backdrop-blur-sm px-5 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#B15D2E] dark:text-[#FFB692]"
          >
            The Razlo Standard
          </motion.div>
          
          <h2 className="font-serif text-[clamp(3.5rem,9vw,9.5rem)] leading-[0.85] tracking-[-0.04em] flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              FORM
              <span className="absolute -left-12 top-4 hidden md:block text-[9px] font-sans font-bold uppercase tracking-[0.1em] text-[#131313]/30 dark:text-white/20 rotate-[-90deg] origin-right">Structure</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[#B15D2E] dark:text-[#FFB692] italic px-6 md:px-12 my-2 md:my-0 relative z-10"
            >
              FOLLOWS
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              FEELING.
              <span className="absolute -right-12 bottom-4 hidden md:block text-[9px] font-sans font-bold uppercase tracking-[0.1em] text-[#131313]/30 dark:text-white/20 rotate-[90deg] origin-left">Emotion</span>
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 max-w-[28rem] text-sm md:text-base leading-[1.6] text-[#131313]/60 dark:text-white/60 font-medium"
          >
            We build digital spaces that command attention. 
            Strategy and aesthetics, united by a relentless focus on how every interaction feels.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
