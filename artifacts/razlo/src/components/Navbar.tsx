import { memo, useEffect, useId, useState } from 'react';
import { ArrowUpRight, MapPin, Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadRoute } from '../lib/routePrefetch';
import { lockBodyScroll } from '../lib/scrollLock';
import RazloLogo from './RazloLogo';
import { cn } from '../lib/utils';
import './Navbar.css';

const NavOverlayDecor = memo(function NavOverlayDecor({ uid }: { uid: string }) {
  const idOrbLg = `nv-olg-${uid}`;
  const idOrbBd = `nv-obd-${uid}`;
  const idRimWarm = `nv-rw-${uid}`;
  const idRimBr = `nv-rbr-${uid}`;

  return (
    <>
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
    </>
  );
});

const NAV_LINKS = [
  { num: '01', label: 'Home', labelPt: 'Início', path: '/', note: 'Studio flagship', notePt: 'Página principal' },
  { num: '02', label: 'Works', labelPt: 'Trabalhos', path: '/works', note: 'Websites, apps & design', notePt: 'Websites, apps e design' },
  { num: '03', label: 'Videos', labelPt: 'Vídeos', path: '/videos', note: 'Reels, edits & films', notePt: 'Reels, edições e filmes' },
  { num: '04', label: 'About', labelPt: 'Sobre', path: '/about', note: 'Founder & philosophy', notePt: 'Fundador e filosofia' },
  { num: '05', label: 'Pricing', labelPt: 'Preços', path: '/pricing', note: 'Transparent plans', notePt: 'Planos transparentes' },
  { num: '06', label: 'Contact', labelPt: 'Contacto', path: '/contact', note: 'Start a conversation', notePt: 'Iniciar conversa' },
];

export default function Navbar() {
  const { navigate } = useCurtain();
  const { lang, toggleLang, t } = useLanguage();
  const location = useLocation();
  const uid = useId().replace(/:/g, '');
  const [expanded, setExpanded] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showLangHint, setShowLangHint] = useState(false);

  const dismissLangHint = () => {
    setShowLangHint(false);
    try {
      window.localStorage.setItem('razlo_lang_hint_seen', '1');
    } catch {
      /* ignore storage errors */
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (window.localStorage.getItem('razlo_lang_hint_seen') === '1') return;
    } catch {
      /* show once in memory if storage blocked */
    }
    const showTimer = window.setTimeout(() => setShowLangHint(true), 900);
    const hideTimer = window.setTimeout(() => {
      dismissLangHint();
    }, 9900);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (expanded) return;
    let scrollRaf = 0;
    let measureRaf = 0;
    let darkRanges: Array<{ el: HTMLElement; top: number; bottom: number }> = [];

    const checkCachedRanges = () => {
      scrollRaf = 0;
      const probeY = window.scrollY + 36;
      let isDark = false;
      for (let i = 0; i < darkRanges.length; i++) {
        const range = darkRanges[i];
        if (!range.el.isConnected) {
          scheduleMeasure();
          return;
        }
        if (probeY >= range.top && probeY <= range.bottom) {
          isDark = true;
          break;
        }
      }
      setOverDark((prev) => (prev === isDark ? prev : isDark));
    };

    const measureDarkSections = () => {
      measureRaf = 0;
      const scrollY = window.scrollY;
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-dark]')).filter(
        (el) => !el.parentElement?.closest('[data-nav-dark]')
      );
      darkRanges = els.map((el) => {
        const rect = el.getBoundingClientRect();
        return { el, top: rect.top + scrollY, bottom: rect.bottom + scrollY };
      });
      checkCachedRanges();
    };

    const scheduleMeasure = () => {
      if (!measureRaf) measureRaf = requestAnimationFrame(measureDarkSections);
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(checkCachedRanges);
    };

    measureDarkSections();
    const initialRaf = requestAnimationFrame(measureDarkSections);
    const settleTimer = window.setTimeout(measureDarkSections, 120);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      const observeTarget = document.querySelector('main') ?? document.body;
      if (observeTarget) resizeObserver.observe(observeTarget);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
      cancelAnimationFrame(initialRaf);
      window.clearTimeout(settleTimer);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      if (measureRaf) cancelAnimationFrame(measureRaf);
    };
  }, [location.pathname, expanded]);

  useEffect(() => {
    setExpanded(false);
    setHoveredIdx(null);
  }, [location.pathname]);

  const handleNav = (path: string) => {
    setExpanded(false);
    setHoveredIdx(null);
    navigate(path);
  };

  useEffect(() => {
    if (!expanded) return;
    const releaseScrollLock = lockBodyScroll('navbar');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      releaseScrollLock();
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  const isDarkSurface = overDark && !expanded;
  const isPtRoute = location.pathname === '/pt' || location.pathname.startsWith('/pt/');
  const cleanPathname = location.pathname.replace(/^\/pt(?=\/|$)/, '') || '/';
  const resolvePath = (p: string) => (isPtRoute ? (p === '/' ? '/pt' : `/pt${p}`) : p);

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
          href={resolvePath('/')}
          onPointerEnter={() => preloadRoute('/')}
          onFocus={() => preloadRoute('/')}
          onClick={(e) => {
            e.preventDefault();
            handleNav(resolvePath('/'));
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

      {/* Language switcher + menu trigger — top-right, nudged cleanly inward */}
      <div className="fixed top-4 right-5 z-[1000] flex items-center gap-2.5 transition-all duration-500 md:top-6 md:right-12 translate-y-0 opacity-100">
        <div className="nav-lang-anchor">
          <button
            type="button"
            onClick={() => {
              dismissLangHint();
              toggleLang();
            }}
            className={cn('nav-lang-pill', isDarkSurface && 'nav-lang-pill--dark')}
            aria-label={lang === 'en' ? 'Mudar idioma para Português' : 'Switch language to English'}
            title={lang === 'en' ? 'Traduzir para Português' : 'Translate to English'}
          >
            <span className={cn('nav-lang-opt', lang === 'en' && 'is-active')}>EN</span>
            <span className="nav-lang-sep" aria-hidden="true" />
            <span className={cn('nav-lang-opt', lang === 'pt' && 'is-active')}>PT</span>
          </button>

          {showLangHint && !expanded && (
            <div
              className={cn('nav-lang-hint', isDarkSurface && 'nav-lang-hint--dark')}
              role="status"
              aria-live="polite"
            >
              <span className="nav-lang-hint-dot" aria-hidden="true" />
              <span className="nav-lang-hint-text">
                {t('Switch EN / PT here', 'Mude PT / EN aqui')}
              </span>
              <button
                type="button"
                className="nav-lang-hint-close"
                aria-label={t('Dismiss language tip', 'Fechar aviso de idioma')}
                onClick={dismissLangHint}
              >
                <X size={12} strokeWidth={2.2} />
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (showLangHint) dismissLangHint();
            setExpanded((v) => !v);
          }}
          className={cn(
            'razlo-glass-control flex h-11 w-11 items-center justify-center rounded-full transition-colors shadow-xl',
            isDarkSurface
              ? 'razlo-glass-control--dark text-white/85 hover:text-[#FFB692]'
              : 'text-black/80 hover:text-[#B15D2E] dark:text-white/80 dark:hover:text-[#FFB692]'
          )}
          aria-label={expanded ? t('Close navigation', 'Fechar navegação') : t('Open navigation', 'Abrir navegação')}
          aria-expanded={expanded}
        >
          <span className={cn('nav-toggle-icon', expanded && 'is-open')}>
            {expanded ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </span>
        </button>
      </div>

      {/* Pre-mounted full-screen porcelain liquid-glass overlay for zero-lag open */}
      <div
        className={cn('nav-overlay', expanded && 'is-open')}
        role="dialog"
        aria-modal={expanded}
        aria-hidden={!expanded}
        aria-label="Site navigation"
      >
          <NavOverlayDecor uid={uid} />

          {/* Overlay Header Bar with our Razlo Logo */}
          <header className="nav-topbar">
            <a
              href={resolvePath('/')}
              className="nav-brand-lockup"
              onPointerEnter={() => preloadRoute('/')}
              onFocus={() => preloadRoute('/')}
              onClick={(e) => {
                e.preventDefault();
                handleNav(resolvePath('/'));
              }}
            >
              <RazloLogo size={32} mode="shutter" framed />
              <span className="nav-brand-name">Razlo</span>
              <span className="nav-brand-sep" aria-hidden="true" />
              <span className="nav-brand-sub">Studio</span>
            </a>
          </header>

          {/* Main Horizontal Architectural Directory */}
          <div className="nav-stage">
            <div className="nav-directory">
              <div className="nav-summary-bar">
                <p className="nav-summary-copy">
                  {lang === 'pt' ? (
                    <>
                      A criar <em>websites, filmes &amp; marcas</em> em Luanda para equipas ambiciosas.
                    </>
                  ) : (
                    <>
                      Crafting <em>websites, films &amp; brands</em> from Luanda for ambitious teams.
                    </>
                  )}
                </p>

                <a
                  href={resolvePath('/contact')}
                  onPointerEnter={() => preloadRoute('/contact')}
                  onFocus={() => preloadRoute('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(resolvePath('/contact'));
                  }}
                  className="nav-cta-pill"
                >
                  <span>{t('Start a Project', 'Iniciar Projeto')}</span>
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
                  const targetPath = resolvePath(link.path);
                  const isActive = cleanPathname === link.path;
                  const isHighlighted = hoveredIdx === index || (isActive && hoveredIdx === null);

                  return (
                    <div
                      key={link.path}
                      className="nav-link-wrap"
                      style={{ transitionDelay: expanded ? `${160 + index * 68}ms` : '0ms' }}
                    >
                      <a
                        href={targetPath}
                        onPointerEnter={() => preloadRoute(link.path)}
                        onFocus={() => preloadRoute(link.path)}
                        onMouseEnter={() => setHoveredIdx(index)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav(targetPath);
                        }}
                        className={cn('nav-link', isHighlighted && 'is-highlighted')}
                      >
                        <span className="nav-pill-bg" aria-hidden="true" />
                        <span className="nav-link-index">{link.num}</span>
                        <span className="nav-link-label">{lang === 'pt' ? link.labelPt : link.label}</span>
                        <span className="nav-link-note">{lang === 'pt' ? link.notePt : link.note}</span>
                        <span className="nav-link-orb" aria-hidden="true">
                          <ArrowUpRight className="nav-link-arrow" size={18} strokeWidth={1.8} />
                        </span>
                      </a>
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Bottom Strip: Copyright + Location + Social Icons */}
          <footer className="nav-bottom">
            <p className="nav-copyright">
              &copy; {new Date().getFullYear()} Razlo Digital. {t('All rights reserved.', 'Todos os direitos reservados.')}
            </p>

            <div className="nav-bottom-right">
              <span className="nav-loc">
                <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                <span>Luanda, Angola</span>
              </span>

              <span className="nav-loc-rule" aria-hidden="true" />

              <div className="nav-social-row" aria-label="Social media">
                <a
                  href="https://web.facebook.com/profile.php?id=61586714334907"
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
                  href="https://www.instagram.com/razlo.digital/"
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
                  href="https://wa.me/244974446093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-social-orb"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.86L2 22l5.3-1.39A9.92 9.92 0 1 0 12.04 2zm0 18.14a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.26 8.26 0 1 1 7 3.88zm4.53-6.18c-.25-.12-1.47-.73-1.7-.81s-.4-.12-.56.12-.64.81-.79.98-.29.19-.54.06a6.77 6.77 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5s.25-.29.37-.43.17-.25.25-.41.04-.31-.02-.43-.56-1.36-.77-1.86c-.2-.49-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.79 2.79 0 0 0-.87 2.08 4.86 4.86 0 0 0 1.02 2.58 11.12 11.12 0 0 0 4.26 3.77c.6.26 1.06.41 1.42.53a3.43 3.43 0 0 0 1.57.1 2.57 2.57 0 0 0 1.68-1.18 2.08 2.08 0 0 0 .14-1.18c-.06-.11-.23-.17-.48-.3z" />
                  </svg>
                </a>
              </div>
            </div>
          </footer>
      </div>
    </>
  );
}
