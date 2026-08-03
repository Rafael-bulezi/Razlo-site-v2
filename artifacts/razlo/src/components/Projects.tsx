import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import Button from './ui/razlo-button';
import SmoothImage from './SmoothImage';
import { PROJECTS } from '../data/projects';
import { useCurtain } from './Curtain';

export default function Projects() {
  const { navigate } = useCurtain();
  const featured = PROJECTS.slice(0, 4);

  return (
    <section className="bg-[#EAE6DE] px-5 py-28 md:px-12 md:py-44 lg:px-20">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="razlo-kicker mb-5">Selected work / 2024—26</p><h2 className="font-serif text-[clamp(4rem,8vw,8rem)] leading-[0.78] tracking-[-0.07em]">THE<br /><em className="text-[#B15D2E]">ARCHIVE.</em></h2></div>
          <div className="md:pb-2"><p className="mb-6 max-w-sm text-sm leading-relaxed text-black/55">A small selection of identities, digital spaces, and moving images made for brands ready to be taken seriously.</p><Button variant="secondary" size="md" onClick={() => navigate('/works')}>Open full archive <ArrowRight size={14} /></Button></div>
        </div>
        <div className="grid gap-4 md:grid-cols-12">
          {featured.map((project, index) => (
            <motion.button key={project.id} initial={{ opacity: 0, y: 55 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.75, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }} onClick={() => navigate('/works')} className={`group relative aspect-[4/3] overflow-hidden rounded-[1.35rem] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B15D2E] ${index === 0 ? 'md:col-span-7' : index === 1 ? 'md:col-span-5' : 'md:col-span-5'}`}>
              <SmoothImage src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" containerClassName="h-full w-full" loading={index < 2 ? 'eager' : 'lazy'} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7"><div><span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.22em] text-[#FFB692]">{project.category}</span><h3 className="font-serif text-3xl capitalize leading-none text-white sm:text-4xl">{project.title}</h3></div><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"><ArrowUpRight size={16} /></span></div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}