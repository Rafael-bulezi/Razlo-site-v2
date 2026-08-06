import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import Button from './ui/razlo-button';
import { useCurtain } from './Curtain';

const HERO_IMAGE = 'https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto:good,f_auto,w_2200/v1786033628/file_00000000dab8820cb346cfd3509f85be_lemilc.png';
const WA_LINK = `https://wa.me/244952584360?text=${encodeURIComponent("Hello Razlo, I'm interested in your services.")}`;

export default function Hero() {
  const { navigate } = useCurtain();

  return (
    <section className="relative bg-[#0E0E0E] px-3 pb-3 pt-3 sm:px-4 sm:pb-4 sm:pt-4 text-white">
      <div className="relative h-[calc(100svh-1.5rem)] sm:h-[calc(100svh-2rem)] min-h-[500px] overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-[#131313]">
        <motion.img
          src={HERO_IMAGE}
          alt="Razlo digital work"
          initial={{ scale: 1.05, filter: 'blur(10px)', opacity: 0 }}
          animate={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-[#060606]/90 via-[#060606]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606]/95 via-[#060606]/20 to-transparent" />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6 sm:p-8 lg:p-12">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[9px] font-bold uppercase leading-[1.6] tracking-[0.25em] text-white/60"
          >
            Creative technology studio<br />Luanda · Angola
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="razlo-glass-control flex items-center gap-2 rounded-full px-3 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-white/80"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFB692] shadow-[0_0_12px_#FFB692]" />
            Available / 2026
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-12">
          <div className="max-w-[1200px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-6 inline-block text-[10px] font-bold uppercase tracking-[0.3em] text-[#FFB692]"
            >
              01 — Digital presence
            </motion.div>
            
            <div className="overflow-hidden pb-1 mb-6">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-[clamp(3.5rem,8.5vw,9rem)] leading-[0.85] tracking-[-0.04em]"
              >
                BUILT TO<br /><em className="text-[#FFB692]">BE FELT.</em>
              </motion.h1>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mt-8">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="max-w-[22rem] text-sm leading-[1.6] text-white/70"
              >
                We shape identities, digital products, and moving image for brands that refuse to blend in.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-wrap gap-3"
              >
                <Button href={WA_LINK} variant="copper" size="sm" className="px-5 py-2.5 text-[10px]">
                  Start a conversation <ArrowUpRight size={13} />
                </Button>
                <Button onClick={() => navigate('/works')} variant="outline" size="sm" className="border-white/20 px-5 py-2.5 text-[10px] text-white hover:bg-white/10">
                  View archive <ArrowDownRight size={13} />
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
