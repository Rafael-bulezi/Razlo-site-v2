import { ArrowUpRight, MoveUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import Button from './ui/razlo-button';

const SERVICES = [
  { number: '01', title: 'Digital worlds', description: 'Websites and products with a clear point of view — fast, responsive, and built to hold attention.', tags: ['Web design', 'Development', 'Motion'] },
  { number: '02', title: 'Visual authority', description: 'Identity systems that make a brand feel considered wherever it appears, from the first frame to the final detail.', tags: ['Identity', 'Art direction', 'Systems'] },
  { number: '03', title: 'Moving image', description: 'Films, campaign visuals, and AI-assisted media that give an idea atmosphere, rhythm, and a reason to be remembered.', tags: ['Film', 'AI media', 'Post'] },
];

export default function Expertise() {
  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-12 md:py-44 lg:px-20">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-20 grid gap-10 md:grid-cols-[.95fr_.7fr] md:items-end">
          <motion.div initial={{ opacity: 0, x: -55 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <p className="razlo-kicker mb-5">What we make</p>
            <h2 className="max-w-3xl font-serif text-[clamp(4rem,8vw,8rem)] leading-[0.78] tracking-[-0.07em]">FORM<br /><em className="text-[#B15D2E]">FOLLOWS</em><br />FEELING.</h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 45 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }} className="md:pb-2">
            <p className="max-w-md text-sm leading-relaxed text-black/58 dark:text-white/55">A focused studio for brands that need more than output. We connect strategy, design, technology, and moving image into one memorable language.</p>
            <Button variant="secondary" size="md" to="/protocol" className="mt-7">Explore our approach <ArrowUpRight size={14} /></Button>
          </motion.div>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, delay: index * 0.11, ease: [0.16, 1, 0.3, 1] }}
              className="group relative min-h-[390px] overflow-hidden rounded-[1.5rem] border border-black/10 bg-[#EAE6DE] p-7 transition-colors duration-500 hover:bg-[#B15D2E] dark:border-white/10 dark:bg-noir-lowest dark:hover:bg-[#B15D2E] sm:p-9"
            >
              <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[0.22em] text-black/35 transition-colors group-hover:text-white/55 dark:text-white/35">{service.number}</span><MoveUpRight size={17} className="text-[#B15D2E] transition-colors group-hover:text-white dark:text-[#FFB692]" /></div>
              <div className="absolute inset-x-7 bottom-7 sm:inset-x-9 sm:bottom-9"><h3 className="font-serif text-4xl leading-[0.88] tracking-tight text-black transition-colors group-hover:text-white dark:text-white">{service.title}</h3><p className="mt-5 max-w-sm text-sm leading-relaxed text-black/55 transition-colors group-hover:text-white/78 dark:text-white/50">{service.description}</p><div className="mt-7 flex flex-wrap gap-2">{service.tags.map((tag) => <span key={tag} className="rounded-full border border-black/12 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-black/48 transition-colors group-hover:border-white/35 group-hover:text-white/75 dark:border-white/15 dark:text-white/45">{tag}</span>)}</div></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}