import { useEffect, useRef } from 'react';
import { Activity, ArrowDown, Cpu, Layers } from 'lucide-react';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SmoothImage from '../components/SmoothImage';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const FOUNDER_IMAGE = 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775924519/keep_the_image_202604111713_jkcq2i.jpg';
const INSPIRATION_IMAGE = 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775924514/A_high-end_editorial_202604111718_rfhgga.jpg';
const STACK = ['React 19', 'GSAP / Motion', 'Stable Diffusion XL', 'Figma Arch', 'Three.js', 'Node / Supabase', 'Premiere Pro', 'After Effects'];

const PROCESS = [
  { title: 'Discovery & Planning', description: 'Before we touch a single design element, we study your brand goals. Every project starts with a thorough review of where you are now and where you want to go.', icon: Layers },
  { title: 'AI-Powered Design', description: 'We use AI tools and generative design to push your visuals further than traditional design can reach. We test and refine ideas quickly to find the best result.', icon: Cpu },
  { title: 'Development & Delivery', description: "Clean code, smooth animations, and a fast-loading website. We don't just make it look good — we make sure it performs well for every visitor.", icon: Activity },
];

function FounderSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="grid min-h-screen grid-cols-1 bg-[#F5F3EF] dark:bg-noir-surface md:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-20 md:px-14 lg:px-24">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-black/30 dark:text-white/30">[ The Founder ]</p>
          <h2 className="font-serif text-5xl leading-[0.9] tracking-tight text-[#B15D2E] md:text-7xl">Rafael<br />Bulezi</h2>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#B15D2E] dark:text-[#FFB692]">Web Developer & AI Creative Director</p>
          <p className="mt-8 max-w-md text-base leading-relaxed text-black/60 dark:text-white/50">
            Rafael Bulezi is a web developer and AI creative director based in Luanda, Angola, and the founder of Razlo.digital. He combines modern web development with AI-generated design to build digital experiences that are both functional and visually impressive.
          </p>
          <div className="mt-10 flex items-center gap-4 text-[10px] tracking-[0.2em] text-black/35 dark:text-white/25">
            <span className="h-px w-8 bg-black/15 dark:bg-white/15" /> EST. 2024
          </div>
        </motion.div>
      </div>
      <div className="relative min-h-[70vh] overflow-hidden bg-[#E8E5DD] dark:bg-noir-lowest md:min-h-screen">
        <motion.div style={{ y: imageY }} className="absolute inset-[-8%]">
          <SmoothImage src={FOUNDER_IMAGE} alt="Rafael Bulezi, founder of Razlo Digital Studio" className="h-full w-full object-cover object-top" containerClassName="h-full w-full" loading="eager" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <span className="absolute bottom-5 right-5 bg-white px-2 py-1 text-[9px] tracking-[0.15em] text-black">IMG_01.RAW</span>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="bg-[#0E0E0E] px-5 py-28 text-white md:px-10">
      <div className="mx-auto mb-20 max-w-7xl text-center">
        <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-white/35">[ How we work ]</p>
        <h2 className="font-serif text-4xl md:text-6xl">Our Process</h2>
      </div>
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        {PROCESS.map(({ title, description, icon: Icon }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, x: -65 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="sticky top-28 flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#181818] md:flex-row"
          >
            <div className="flex min-h-32 items-center justify-center border-b border-white/10 bg-white/5 p-8 md:w-1/3 md:border-b-0 md:border-r">
              <Icon className="h-12 w-12 text-[#FFB692]" strokeWidth={1} />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-8 p-8 md:p-12">
              <div>
                <span className="mb-4 block text-[10px] tracking-[0.2em] text-white/25">PROTOCOL_0{index + 1}</span>
                <h3 className="mb-4 font-serif text-2xl text-white/90 md:text-3xl">{title}</h3>
                <p className="text-sm leading-relaxed text-white/50 md:text-base">{description}</p>
              </div>
              <ArrowDown className="self-end text-[#FFB692]" size={18} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function StackSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <section className="bg-[#E8E5DD] px-5 py-28 text-black dark:bg-noir-lowest dark:text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between border-b border-black/10 pb-6 dark:border-white/10">
          <p className="text-[10px] uppercase tracking-[0.25em] text-black/40 dark:text-white/30">[ Our Tools ]</p>
          <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-emerald-600"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live Feed</span>
        </div>
        <div ref={ref} className="min-h-24 font-mono text-xl font-bold uppercase tracking-tight md:text-4xl">
          {inView && STACK.map((item, index) => <motion.span key={item} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} className="mr-3 inline-block">{`[${item}]`}</motion.span>)}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  useDocumentMeta('About Razlo.digital — Rafael Bulezi, Web Developer & AI Director, Luanda', 'Meet Rafael Bulezi, the founder of Razlo.digital. A web developer and AI creative director building world-class digital experiences from Luanda, Angola.');
  return (
    <div className="min-h-screen bg-[#F5F3EF] text-black dark:bg-noir-surface dark:text-white">
      <Navbar />
      <section className="flex h-[58vh] items-center justify-center px-5 pt-20">
        <motion.p initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1.4 }} className="text-center text-[10px] uppercase tracking-[0.6em] text-black/45 dark:text-white/35">Our Story / The Architect</motion.p>
      </section>
      <FounderSection />
      <ProcessSection />
      <section className="overflow-hidden bg-[#F5F3EF] px-5 py-28 dark:bg-noir-surface md:px-10">
        <motion.div initial={{ opacity: 0, x: -70 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="border-l-2 border-black/10 pl-6 dark:border-white/10"><p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-black/35 dark:text-white/30">What most agencies do</p><h2 className="text-3xl text-black/70 dark:text-white/70">Compete on<br /><strong>Output Volume.</strong></h2><p className="mt-4 max-w-sm text-sm leading-relaxed text-black/50 dark:text-white/40">More posts, more deliverables, faster turnaround. A race to produce as much content as possible.</p></div>
          <div><p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#B15D2E]">The Razlo Studio Approach</p><h2 className="font-serif text-4xl leading-tight text-[#B15D2E] md:text-6xl">We focus on:<br /><em>Visual Quality.</em></h2><p className="mt-6 max-w-md text-sm leading-relaxed text-black/55 dark:text-white/45">The brands that win in Africa over the next decade will not be the loudest — they will be the most visually consistent and professional.</p></div>
        </motion.div>
      </section>
      <StackSection />
      <Footer />
    </div>
  );
}