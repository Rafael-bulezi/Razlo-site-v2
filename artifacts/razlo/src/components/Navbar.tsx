import { useEffect, useId, useState } from 'react';
import { ArrowUpRight, MapPin, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { useCurtain } from './Curtain';
import { preloadRoute } from '../lib/routePrefetch';
import RazloLogo from './RazloLogo';
import { cn } from '../lib/utils';
import './Navbar.css';

const NAV_LINKS = [
  { num: '01', label: 'Home', path: '/', note: 'Studio flagship' },
  { num: '02', label: 'Works', path: '/works', note: 'Selected films & sites' },
  { num: '03', label: 'About', path: '/about', note: 'Founder & philosophy' },
  { num: '04', label: 'Pricing', path: '/pricing', note: 'Transparent plans' },
  { num: '05', label: 'Contact', path: '/contact', note: 'Start a conversation' },
];

export default function Navbar() {
  const { navigate } = useCurtain();
  const location = useLocation();
  const uid = useId().replace(/:/g, '');
  const [expanded, setExpanded] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;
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
      cancelAnimationFrame(initialRaf);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [location.pathname, expanded]);

  useEffect(() => {
    setExpanded(false);
  }, [location.pathname]);

  const handleNav = (path: string) => {
    setExpanded(false);
    navigate(path);
  };

  useEffect(() => {
    document.body.style.overflow = expanded ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && expanded) setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  const idOrbLg = `nv-olg-${uid}`;
  const idOrbBd = `nv-obd-${uid}`;
  const idRimWarm = `nv-rw-${uid}`;
  const idRimBr = `nv-rbr-${uid}`;

  return (
    <>
      {/* Global sticky brand lockup — top-left, hidden while full-screen menu renders its own top bar */}
      <div
        className={cn(
          'fixed top-4 left-4 z-[1000] transition-all duration-500 md:top-6 md:left-8',
          !expanded
            ? 'translate-y-0 opacity-100'
            : '-translate-y-3 opacity-0 pointer-events-none'
        )}
      >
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
                : 'text-[#B15D2E] dark:text-[#FFB692]'
            )}
          >
            <span>Razlo</span>
          </span>
          <span
            className={cn(
              'text-[10px] font-bold tracking-[.34em] uppercase transition-colors',
              overDark
                ? 'text-white/80 group-hover:text-white'
                : 'text-black/75 dark:text-white/75 group-hover:text-black dark:group-hover:text-white'
            )}
          >
            studio
          </span>
        </a>
      </div>

      {/* Menu trigger — top-right */}
      <div className="fixed top-4 right-4 z-[1000] transition-all duration-500 md:top-6 md:right-8 translate-y-0 opacity-100">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className={cn(
            'razlo-glass-control flex h-11 w-11 items-center justify-center rounded-full transition-colors shadow-xl',
            overDark && !expanded
              ? 'razlo-glass-control--dark text-white/85 hover:text-[#FFB692]'
              : 'text-black/80 hover:text-[#B15D2E] dark:text-white/80 dark:hover:text-[#FFB692]'
          )}
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          aria-expanded={expanded}
        >
          <motion.div
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            {expanded ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </motion.div>
        </button>
      </div>

      {/* Full-screen simplified porcelain liquid-glass navigation overlay */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <svg className="nav-svg-defs" aria-hidden="true">
              <defs>
                <radialGradient id={idOrbLg} cx="35%" cy="30%" r="72%">
                  <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.64" />
                  <stop offset="56%" stopColor="#F6DBC4" stopOpacity="0.36" />
                  <stop offset="86%" stopColor="#ECA978" stopOpacity="0.46" />
                  <stop offset="100%" stopColor="#D47634" stopOpacity="0.62" />
                </radialGradient>
                <radialGradient id={idOrbBd} cx="32%" cy="28%" r="74%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="30%" stopColor="#FCECE0" stopOpacity="0.48" />
                  <stop offset="70%" stopColor="#EFA976" stopOpacity="0.54" />
                  <stop offset="92%" stopColor="#DA7E3E" stopOpacity="0.70" />
                  <stop offset="100%" stopColor="#FFF2E2" stopOpacity="0.88" />
                </radialGradient>
                <linearGradient id={idRimWarm} x1="12%" y1="12%" x2="88%" y2="88%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                  <stop offset="52%" stopColor="#F0A874" stopOpacity="0.76" />
                  <stop offset="100%" stopColor="#C86322" stopOpacity="0.90" />
                </linearGradient>
                <linearGradient id={idRimBr} x1="12%" y1="12%" x2="88%" y2="88%">
                  <stop offset="0%" stopColor="#C86322" stopOpacity="0.90" />
                  <stop offset="48%" stopColor="#F0A874" stopOpacity="0.74" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
                </linearGradient>
              </defs>
            </svg>

            {/* Ambient Waves */}
            <svg className="nav-waves" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
              <path d="M 880 0 C 1020 120, 1260 155, 1600 135" fill="none" stroke="rgba(214, 126, 68, 0.40)" strokeWidth="1.25" />
              <path d="M 120 885 C 420 845, 820 875, 1480 825" fill="none" stroke="rgba(218, 138, 82, 0.34)" strokeWidth="1.2" />
            </svg>

            {/* Peripheral Translucent Glass Orbs */}
            <div className="nav-orbs" aria-hidden="true">
              <div className="nav-orb nav-orb--tr">
                <svg viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimWarm})`} strokeWidth="2.1" />
                  <path d="M 28 242 A 178 178 0 0 0 245 376" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
                </svg>
              </div>
              <div className="nav-orb nav-orb--tr-bead">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
                  <ellipse cx="33" cy="27" rx="14" ry="8" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.94" />
                </svg>
              </div>
              <div className="nav-orb nav-orb--mr-bead">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimWarm})`} strokeWidth="1.5" />
                  <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
                </svg>
              </div>
              <div className="nav-orb nav-orb--bl">
                <svg viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimWarm})`} strokeWidth="2.1" />
                  <path d="M 245 376 A 178 178 0 0 0 376 245" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.92" />
                </svg>
              </div>
              <div className="nav-orb nav-orb--br">
                <svg viewBox="0 0 400 400">
                  <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimBr})`} strokeWidth="2.2" />
                  <path d="M 24 155 A 178 178 0 0 1 155 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.95" />
                </svg>
              </div>
            </div>

            {/* Overlay Header Bar with our Razlo Logo */}
            <header className="nav-topbar">
              <a
                href="/"
                className="nav-brand-lockup"
                onPointerEnter={() => preloadRoute('/')}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/');
                }}
              >
                <RazloLogo size={32} mode="shutter" framed />
                <span className="nav-brand-name">Razlo</span>
                <span className="nav-brand-sep" aria-hidden="true" />
                <span className="nav-brand-sub">Studio</span>
              </a>
            </header>

            {/* Main Horizontal Architectural Directory (distinct from Contact's 2-column form card) */}
            <div className="nav-stage">
              <div className="nav-directory">
                <div className="nav-summary-bar">
                  <p className="nav-summary-copy">
                    Crafting <em>websites, films &amp; brands</em> from Luanda for ambitious teams.
                  </p>

                  <a
                    href="/contact"
                    onPointerEnter={() => preloadRoute('/contact')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/contact');
                    }}
                    className="nav-cta-pill"
                  >
                    <span>Start a Project</span>
                    <span className="nav-cta-orb" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={1.9} />
                    </span>
                  </a>
                </div>

                <nav
                  aria-label="Primary navigation"
                  className="nav-list"
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {NAV_LINKS.map((link, index) => {
                    const isActive = location.pathname === link.path;
                    const isHighlighted = hoveredIdx === index || (isActive && hoveredIdx === null);

                    return (
                      <div key={link.path} className="nav-link-wrap">
                        <motion.a
                          href={link.path}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.32, delay: index * 0.03 + 0.04, ease: [0.16, 1, 0.3, 1] }}
                          onPointerEnter={() => preloadRoute(link.path)}
                          onMouseEnter={() => setHoveredIdx(index)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNav(link.path);
                          }}
                          className={cn('nav-link', isHighlighted && 'is-highlighted')}
                        >
                          <AnimatePresence>
                            {isHighlighted && (
                              <motion.span
                                layoutId="nav-pill"
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.14 } }}
                                className="nav-pill-bg"
                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              />
                            )}
                          </AnimatePresence>

                          <span className="nav-link-index">{link.num}</span>
                          <span className="nav-link-label">{link.label}</span>
                          <span className="nav-link-note">{link.note}</span>
                          <span className="nav-link-orb" aria-hidden="true">
                            <ArrowUpRight className="nav-link-arrow" size={18} strokeWidth={1.8} />
                          </span>
                        </motion.a>
                      </div>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Bottom Strip: Copyright + Location + Social Icons (Facebook, Instagram, YouTube) */}
            <footer className="nav-bottom">
              <p className="nav-copyright">
                &copy; {new Date().getFullYear()} Razlo Digital. All rights reserved.
              </p>

              <div className="nav-bottom-right">
                <span className="nav-loc">
                  <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                  <span>Luanda, Angola</span>
                </span>

                <span className="nav-loc-rule" aria-hidden="true" />

                <div className="nav-social-row" aria-label="Social media">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-social-orb"
                    aria-label="Facebook"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-social-orb"
                    aria-label="Instagram"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-social-orb"
                    aria-label="YouTube"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                    </svg>
                  </a>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
