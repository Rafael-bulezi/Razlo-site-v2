import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import Button from './ui/razlo-button';
import { useCurtain } from './Curtain';

const HERO_VIDEO = 'https://res.cloudinary.com/dv9jpkgrs/video/upload/q_auto:eco,f_auto,vc_auto,w_1280,br_900k/v1773607961/lykon_for_razlos_c4abve.mp4';
const HERO_POSTER = 'https://res.cloudinary.com/dv9jpkgrs/video/upload/so_0/q_auto:good,f_auto,w_1600/lykon_for_razlos_c4abve.jpg';
const WA_LINK = `https://wa.me/244952584360?text=${encodeURIComponent("Hello Razlo, I'm interested in your services.")}`;

const RAIL_PHRASES = [
  'RAZLO DIGITAL STUDIO',
  'BUILDING DIGITAL BRANDS',
  'LUANDA, ANGOLA',
  'AI-POWERED SALES TOOLS',
  'PREMIUM WEB DESIGN',
];

export default function Hero() {
  const { navigate } = useCurtain();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [railIndex, setRailIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    const timer = window.setInterval(() => setRailIndex((index) => (index + 1) % RAIL_PHRASES.length), 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    // Keep the poster as the first-paint hero. The motion layer is loaded after
    // the browser has painted the page so a large video cannot block the opening view.
    const timer = window.setTimeout(() => setVideoSrc(HERO_VIDEO), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  return (
    <section ref={sectionRef} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-[#050505] text-white">
      <motion.div style={{ scale: mediaScale }} className="absolute inset-0">
        <img src={HERO_POSTER} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
        {videoSrc && (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            onCanPlay={() => setVideoLoaded(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${videoLoaded ? 'opacity-70' : 'opacity-0'}`}
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_12%,rgba(0,0,0,0.28)_60%,rgba(0,0,0,0.9)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
      </motion.div>

      <div className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 origin-left items-center gap-4 xl:flex">
        <span className="h-px w-10 bg-[#FFB692]/60" />
        <motion.span
          key={railIndex}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[10px] font-bold uppercase tracking-[0.45em] text-[#FFB692]"
        >
          {RAIL_PHRASES[railIndex]}
        </motion.span>
      </div>

      <motion.div style={{ opacity: contentOpacity }} className="absolute inset-x-5 bottom-8 z-20 md:inset-x-10 md:bottom-10 lg:inset-x-16">
        <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-8">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, x: -45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#FFB692]"
            >
              Creative technology studio · Luanda
            </motion.p>
            <div className="overflow-hidden">
              <motion.h1
                style={{ y: titleY }}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.15, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-[clamp(2.5rem,7vw,6.8rem)] leading-[0.86] tracking-[-0.055em]"
              >
                DIGITAL <em className="text-[#FFB692]">CRAFTS.</em>
              </motion.h1>
            </div>
            <motion.p
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-sm text-xs leading-relaxed text-white/60 md:text-sm"
            >
              Web design, AI media, visual identity, and cinematic production for brands ready to be remembered.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex shrink-0 flex-col items-end gap-3"
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSound}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-[#FFB692] hover:text-[#FFB692]"
                aria-label={muted ? 'Unmute hero video' : 'Mute hero video'}
              >
                {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/40">Motion archive / 01</span>
            </div>
            <div className="flex gap-2">
              <Button href={WA_LINK} variant="outline" size="sm" className="border-white/25 px-4 py-2 text-[10px] text-white hover:bg-white/10">
                Start a project <ArrowUpRight size={12} />
              </Button>
              <Button onClick={() => navigate('/works')} variant="primary" size="sm" className="px-4 py-2 text-[10px]">
                Archive <ArrowUpRight size={12} />
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 z-20 h-px bg-white/15">
        <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-[#FFB692]" />
      </div>
    </section>
  );
}