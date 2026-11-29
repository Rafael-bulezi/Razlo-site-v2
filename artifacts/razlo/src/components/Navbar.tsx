import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { useCurtain } from './Curtain';
import { preloadRoute } from '../lib/routePrefetch';
import RazloLogo from './RazloLogo';
import { cn } from '../lib/utils';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',     path: '/' },
  { label: 'Works',    path: '/works' },
  { label: 'About',    path: '/about' },
  { label: 'Pricing',  path: '/pricing' },
  { label: 'Contact',  path: '/contact' },
];

export default function Navbar() {
  const { navigate } = useCurtain();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);
  const [overDark, setOverDark] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;
    let hideTimer: number | undefined;
    let darkSections: HTMLElement[] = [];

    const collectDarkSections = () => {
      darkSections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-dark]')).filter(
        (el) => !el.parentElement?.closest('[data-nav-dark]')
      );
    };

    const checkDarkSections = () => {
      raf = 0;
      if (darkSections.length === 0) collectDarkSections();
      let isDark = false;
      for (let i = 0; i < darkSections.length; i++) {
        const el = darkSections[i];
        if (!el.isConnected) {
          collectDarkSections();
          break;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= 36 && rect.bottom >= 36) {
          isDark = true;
          break;
        }
      }
      setOverDark((prev) => (prev === isDark ? prev : isDark));
    };

    const onScroll = () => {
      if (!expanded) {
        setVisible((v) => (v ? v : true));
        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => {
          if (window.scrollY > 180) setVisible(false);
        }, 2400);
      }
      if (!raf) raf = requestAnimationFrame(checkDarkSections);
    };

    const onResize = () => {
      collectDarkSections();
      if (!raf) raf = requestAnimationFrame(checkDarkSections);
    };

    collectDarkSections();
    const initialRaf = requestAnimationFrame(() => {
      collectDarkSections();
      checkDarkSections();
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.clearTimeout(hideTimer);
      cancelAnimationFrame(initialRaf);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [location.pathname, expanded]);

  useEffect(() => { setExpanded(false); }, [location.pathname]);

  const handleNav = (path: string) => {
    setExpanded(false);
    if (location.pathname !== path) navigate(path);
  };

  useEffect(() => {
    document.body.style.overflow = expanded ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [expanded]);

  return (
    <>
      {/* ── Global sticky brand lockup — top-left, hidden while menu is open ── */}
      <div className={cn(
        'fixed top-4 left-4 z-[1000] transition-all duration-500 md:top-6 md:left-8',
        (visible && !expanded)
          ? 'translate-y-0 opacity-100'
          : '-translate-y-3 opacity-0 pointer-events-none',
      )}>
        <a
          href="/"
          onPointerEnter={() => preloadRoute('/')}
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="group flex items-center gap-2 focus:outline-none"
          aria-label="Go to homepage"
        >
          <RazloLogo size={28} mode="interactive" framed />
          <span
            className={cn(
              'razlo-glass-pill font-serif italic font-medium text-[1.1rem] px-[.68em] py-[.1em] transition-transform group-hover:scale-[1.06] group-active:scale-95',
              overDark
                ? 'razlo-glass-pill--dark text-[#FFB692]'
                : 'text-[#B15D2E] dark:text-[#FFB692]',
            )}
          >
            <span>Razlo</span>
          </span>
          <span className={cn(
            'text-[10px] font-bold tracking-[.34em] uppercase transition-colors',
            overDark
              ? 'text-white/80 group-hover:text-white'
              : 'text-black/75 dark:text-white/75 group-hover:text-black dark:group-hover:text-white',
          )}>
            studio
          </span>
        </a>
      </div>

      {/* ── Menu trigger — top-right ── */}
      <div className={cn(
        'fixed top-4 right-4 z-[1000] transition-all duration-500 md:top-6 md:right-8',
        (visible || expanded) ? 'translate-y-0 opacity-100' : '-translate-y-20 scale-95 opacity-0',
      )}>
        <button
          type="button"
          onClick={() => setExpanded(v => !v)}
          className={cn(
            'razlo-glass-control flex h-11 w-11 items-center justify-center rounded-full transition-colors shadow-xl',
            overDark && !expanded
              ? 'razlo-glass-control--dark text-white/85 hover:text-[#FFB692]'
              : 'text-black/80 hover:text-[#B15D2E] dark:text-white/80 dark:hover:text-[#FFB692]',
          )}
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
        >
          <motion.div
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {expanded ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </motion.div>
        </button>
      </div>

      {/* ── Full-screen nav overlay (GPU opacity + transform only) ── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[999] bg-[#EAE6DE] dark:bg-[#0E0E0E] flex flex-col justify-between overflow-hidden"
          >
            {/* Static subtle icon pattern & bottom-right watermark */}
            <div className="nav-pat" aria-hidden="true" />
            <RazloLogo
              size={280}
              mode="static"
              className="pointer-events-none fixed bottom-4 right-4 z-0 opacity-[0.04]"
            />

            {/* Links and Side Content */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-12 md:px-20 max-w-[1400px] mx-auto w-full py-4">
              <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] items-center gap-10 lg:gap-16">
                
                {/* Navigation Links */}
                <nav
                  aria-label="Primary navigation"
                  className="flex flex-col gap-1.5 sm:gap-2.5"
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {NAV_LINKS.map((link, index) => {
                    const isActive = location.pathname === link.path;
                    const isPillVisible = hoveredIdx === index || (isActive && hoveredIdx === null);

                    return (
                      <div key={link.path} className="overflow-hidden">
                        <motion.a
                          href={link.path}
                          initial={{ y: '100%' }}
                          animate={{ y: 0 }}
                          exit={{ y: '100%' }}
                          transition={{ duration: 0.38, delay: index * 0.03 + 0.05, ease: [0.16, 1, 0.3, 1] }}
                          onPointerEnter={() => preloadRoute(link.path)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav(link.path);
                          }}
                          onMouseEnter={() => setHoveredIdx(index)}
                          className="group relative flex items-center text-left py-1 sm:py-1.5 focus:outline-none"
                        >
                          <span className="text-[10px] sm:text-xs font-bold tracking-[.3em] uppercase text-[#B15D2E] dark:text-[#FFB692] w-9 sm:w-14 shrink-0 select-none">
                            0{index + 1}
                          </span>

                          <span className="relative inline-block">
                            <AnimatePresence>
                              {isPillVisible && (
                                <motion.span
                                  layoutId="nav-pill"
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16 } }}
                                  className="razlo-glass-pill !absolute z-0 pointer-events-none"
                                  style={{ inset: '-0.16em -1.1em' }}
                                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                />
                              )}
                            </AnimatePresence>

                            <span className={cn(
                              'relative z-10 font-serif tracking-tight transition-all duration-200',
                              'text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.05]',
                              isActive
                                ? 'italic text-[#B15D2E] dark:text-[#FFB692]'
                                : 'text-black/80 dark:text-white/80 group-hover:text-black dark:group-hover:text-white',
                            )}>
                              {link.label}
                            </span>
                          </span>
                        </motion.a>
                      </div>
                    );
                  })}
                </nav>

                {/* Right Column — unified Liquid Glass surface with animated Razlo emblem */}
                <motion.div 
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.35, delay: 0.14 }}
                  className="nav-drawer-glass hidden lg:flex flex-col justify-between p-8 rounded-3xl max-w-[420px]"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <RazloLogo size={44} mode="shutter" framed />
                      <span className="text-[10px] font-bold tracking-[.25em] uppercase text-black/55 dark:text-white/55">
                        Razlo Digital Studio
                      </span>
                    </div>
                    <p className="font-serif italic text-2xl text-black dark:text-white mb-4">
                      Crafting digital identities, bespoke websites &amp; cinematic moving image.
                    </p>
                    <p className="text-xs leading-relaxed text-black/60 dark:text-white/60">
                      We partner with forward-thinking brands worldwide to create unforgettable online and visual experiences.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold tracking-[.2em] uppercase text-black/40 dark:text-white/40 block">Inquiries</span>
                      <a href="mailto:contact@razlo.digital" className="text-xs font-semibold text-[#B15D2E] dark:text-[#FFB692] hover:underline">contact@razlo.digital</a>
                    </div>
                    <a
                      href="/contact"
                      onPointerEnter={() => preloadRoute('/contact')}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav('/contact');
                      }}
                      className="razlo-glass-control px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[.18em] text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 whitespace-nowrap"
                    >
                      <span>Start a Project ↗</span>
                    </a>
                  </div>
                </motion.div>

              </div>
            </div>

            {/* Footer strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="relative z-10 px-6 sm:px-12 md:px-20 py-4 md:py-5 max-w-[1400px] mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-black/10 dark:border-white/10"
            >
              <div>
                <p className="text-[9px] font-bold tracking-[.22em] uppercase text-black/40 dark:text-white/40 mb-1">Studio Base</p>
                <p className="text-xs tracking-wider font-medium text-black dark:text-white">Luanda · Angola</p>
              </div>
              <div>
                <p className="text-[9px] font-bold tracking-[.22em] uppercase text-black/40 dark:text-white/40 mb-1">Connect</p>
                <div className="flex gap-4 text-[10px] uppercase font-bold tracking-[.2em] text-black/55 dark:text-white/55">
                  {[['Instagram','https://instagram.com'],['LinkedIn','https://linkedin.com'],['Behance','https://behance.net']].map(([label, href]) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer"
                      className="hover:text-[#B15D2E] dark:hover:text-[#FFB692] transition-colors">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
