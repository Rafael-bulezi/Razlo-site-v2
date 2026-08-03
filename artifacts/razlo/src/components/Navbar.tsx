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
    let timeout: ReturnType<typeof setTimeout>;
    const showOnActivity = () => {
      setVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (!expanded && window.scrollY > 80) setVisible(false);
      }, 1800);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', showOnActivity, { passive: true });
    window.addEventListener('mousemove', showOnActivity, { passive: true });
    window.addEventListener('touchstart', showOnActivity, { passive: true });
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', showOnActivity);
      window.removeEventListener('mousemove', showOnActivity);
      window.removeEventListener('touchstart', showOnActivity);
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
          'overflow-hidden rounded-full border border-black/10 px-1 py-1 shadow-2xl transition-[transform,opacity,background-color] duration-300 dark:border-white/10',
          expanded && 'rounded-2xl md:rounded-full',
          !expanded && isScrolled && 'scale-[0.86] opacity-70 hover:scale-100 hover:opacity-100',
        )}
        style={{
          backgroundColor: theme === 'dark'
            ? `rgba(18,18,18,${expanded || isScrolled ? 0.94 : 0.38})`
            : `rgba(255,255,255,${expanded || isScrolled ? 0.94 : 0.5})`,
          backdropFilter: isScrolled ? 'blur(10px)' : 'blur(24px)',
        }}
      >
        <div className="flex items-center gap-2 px-2">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2 pr-1 text-xs font-bold uppercase tracking-[0.16em] text-[#0E0E0E] dark:text-white"
            aria-label="Razlo home"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B15D2E] text-[8px] text-white">R</span>
            <span className="text-[10px]">RAZLO</span>
          </button>
          <span className="h-4 w-px bg-black/10 dark:bg-white/10" />
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="rounded-full p-1 text-black/50 transition-colors hover:text-[#B15D2E] dark:text-white/50 dark:hover:text-[#FFB692]"
            aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          >
            {expanded ? <X size={13} /> : <Menu size={13} />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={isMobile ? { opacity: 0, height: 0 } : { opacity: 0, width: 0 }}
              animate={isMobile ? { opacity: 1, height: 'auto' } : { opacity: 1, width: 'auto' }}
              exit={isMobile ? { opacity: 0, height: 0 } : { opacity: 0, width: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center overflow-hidden pt-3 md:w-auto md:flex-row md:py-0 md:pr-1"
            >
              <div className="flex w-full flex-col gap-1 md:w-auto md:flex-row">
                {NAV_LINKS.map((link, index) => (
                  <motion.button
                    key={link.path}
                    type="button"
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045, duration: 0.45 }}
                    onClick={() => handleNav(link.path)}
                    className={cn(
                      'w-full rounded-full px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] transition-colors md:w-auto',
                      location.pathname === link.path
                        ? 'bg-[#0E0E0E] text-white dark:bg-white dark:text-[#0E0E0E]'
                        : 'text-black/55 hover:bg-black/5 hover:text-black dark:text-white/55 dark:hover:bg-white/5 dark:hover:text-white',
                    )}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
              <span className="my-2 h-px w-full bg-black/10 md:mx-2 md:my-0 md:h-4 md:w-px dark:bg-white/10" />
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-full p-1.5 text-black/45 hover:text-[#B15D2E] dark:text-white/45 dark:hover:text-[#FFB692]"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}