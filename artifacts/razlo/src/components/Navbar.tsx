import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useCurtain } from './Curtain';
import { cn } from '../lib/utils';

const NAV_LINKS = [
  { label: 'Projects', path: '/works' },
  { label: 'Protocol', path: '/protocol' },
  { label: 'About', path: '/about' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const { theme, toggleTheme } = useTheme();
  const { navigate } = useCurtain();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useMotionValueEvent(scrollY, 'change', (value) => setIsScrolled(value > 40));

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    const onScroll = () => {
      if (expanded) return;
      setVisible(true);
      window.clearTimeout((window as typeof window & { __razloNavTimer?: number }).__razloNavTimer);
      (window as typeof window & { __razloNavTimer?: number }).__razloNavTimer = window.setTimeout(() => {
        if (window.scrollY > 180) setVisible(false);
      }, 2400);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [expanded]);

  useEffect(() => {
    setExpanded(false);
  }, [location.pathname]);

  const handleNav = (path: string) => {
    setExpanded(false);
    if (location.pathname !== path) navigate(path);
  };

  return (
    <div className={cn(
      'fixed top-4 right-4 z-[1000] flex justify-end transition-all duration-500 md:top-6 md:right-8',
      visible ? 'translate-y-0 opacity-100' : '-translate-y-20 scale-95 opacity-0',
    )}>
      <motion.nav
        layout
        className={cn(
          'razlo-glass-control overflow-hidden rounded-full p-1.5 shadow-2xl transition-[transform,opacity,background-color] duration-300',
          expanded && 'rounded-2xl',
          !expanded && isScrolled && 'scale-[0.92] opacity-85 hover:scale-100 hover:opacity-100',
        )}
        style={{
          backgroundColor: theme === 'dark'
              ? `rgba(18,18,18,${expanded || isScrolled ? 0.88 : 0.42})`
              : `rgba(255,255,255,${expanded || isScrolled ? 0.82 : 0.38})`,
          backdropFilter: isScrolled ? 'blur(18px)' : 'blur(24px)',
        }}
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-black/60 transition-colors hover:text-[#B15D2E] dark:text-white/60 dark:hover:text-[#FFB692]"
            aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          >
            {expanded ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-[min(20rem,calc(100vw-2rem))] flex-col overflow-hidden px-3 pb-3 pt-1 sm:w-80"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
                <button type="button" onClick={() => handleNav('/')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0E0E0E] dark:text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B15D2E] text-[9px] text-white">R</span> Razlo
                </button>
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-black/35 dark:text-white/35">Index</span>
              </div>
              <div className="mt-2 flex w-full flex-col gap-1">
                {NAV_LINKS.map((link, index) => (
                  <motion.button
                    key={link.path}
                    type="button"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045, duration: 0.45 }}
                    onClick={() => handleNav(link.path)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-[10px] font-medium uppercase tracking-[0.18em] transition-colors',
                      location.pathname === link.path
                        ? 'bg-[#0E0E0E] text-white dark:bg-white dark:text-[#0E0E0E]'
                        : 'text-black/55 hover:bg-black/5 hover:text-black dark:text-white/55 dark:hover:bg-white/5 dark:hover:text-white',
                    )}
                  >
                    {link.label}<span className="text-[9px] opacity-40">0{index + 1}</span>
                  </motion.button>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-black/10 pt-3 dark:border-white/10">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-black/35 dark:text-white/35">Luanda · Angola</span>
                <button type="button" onClick={toggleTheme} className="flex items-center gap-2 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-black/50 hover:text-[#B15D2E] dark:text-white/50 dark:hover:text-[#FFB692]" aria-label="Toggle theme">
                  {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />} {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}