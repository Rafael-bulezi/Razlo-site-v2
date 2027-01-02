import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadRoute } from '../lib/routePrefetch';
import { isScrollLocked } from '../lib/scrollLock';
import ProjectDetail from './Works/ProjectDetail';
import './Hero.css';

const FEATURED_MODAL_IDS = ['27', '29', '23', '18', '24', '05', '19', '17'];

export default function Hero() {
  const { navigate } = useCurtain();
  const { lang, t } = useLanguage();
  const location = useLocation();
  const isPtRoute = location.pathname === '/pt' || location.pathname.startsWith('/pt/');
  const videosPath = isPtRoute ? '/pt/videos' : '/videos';
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const heroSecRef = useRef<HTMLElement | null>(null);
  const leftVideoRef = useRef<HTMLVideoElement | null>(null);
  const rightVideoRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const syncPlayback = () => {
      const bootActive =
        document.documentElement.classList.contains('rz-boot-active') ||
        document.getElementById('rz-boot') !== null;
      const shouldPlay =
        inViewRef.current &&
        !isScrollLocked() &&
        !selectedProject &&
        !bootActive &&
        document.visibilityState !== 'hidden';
      [leftVideoRef.current, rightVideoRef.current].forEach((vid) => {
        if (!vid) return;
        if (shouldPlay) {
          vid.play().catch(() => {});
        } else if (!vid.paused) {
          vid.pause();
        }
      });
    };

    const el = heroSecRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          inViewRef.current = entry.isIntersecting;
          syncPlayback();
        },
        { threshold: 0.05, rootMargin: '80px 0px' }
      );
      observer.observe(el);
    }

    window.addEventListener('razlo:modal-lock', syncPlayback);
    window.addEventListener('razlo:boot-done', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      window.removeEventListener('razlo:modal-lock', syncPlayback);
      window.removeEventListener('razlo:boot-done', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [prefersReducedMotion, selectedProject]);

  const modalProjects = FEATURED_MODAL_IDS
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean) as Project[];
  const selectedIndex = selectedProject
    ? modalProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const openProjectById = (id: string) => {
    const proj = PROJECTS.find((p) => p.id === id);
    if (proj) setSelectedProject(proj);
  };

  return (
    <>
      <section ref={heroSecRef} className="hero-bento-sec">
        {/* Subtle Decorative Curves & Terracotta Orbit Behind Hero Triptych */}
        <svg
          className="hero-curves"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M520 -40 C690 120, 990 185, 1320 40"
            stroke="#E8CEB8"
            strokeWidth="1.2"
            opacity="0.65"
          />
          <path
            d="M290 0 C430 220, 390 420, 270 610"
            stroke="#ECD7C5"
            strokeWidth="1.1"
            opacity="0.5"
          />
          <ellipse
            cx="955"
            cy="705"
            rx="345"
            ry="128"
            transform="rotate(-17 955 705)"
            stroke="#DF7D4C"
            strokeWidth="1.35"
            opacity="0.72"
          />
          <path
            d="M520 890 C680 790, 940 740, 1420 510"
            stroke="#E5B997"
            strokeWidth="1"
            opacity="0.55"
          />
        </svg>

        <div className="hero-bento-inner">
          {/* Left Editorial Copy Column — Split into Top/Bottom for Mobile Sandwich Layout */}
          <div className="hero-copy">
            <div className="hero-copy-top">
              <p className="hero-kicker">
                {lang === 'pt' ? (
                  <>Com base em <b>Luanda</b></>
                ) : (
                  <>Based in <b>Luanda</b></>
                )}
              </p>

              <h1 className="hero-title">
                {lang === 'pt' ? (
                  <>
                    <span className="hero-title-line">Experiências</span>{' '}
                    <span className="hero-title-line">digitais</span>{' '}
                    <span className="hero-title-line">
                      que{' '}
                      <span className="razlo-hero-bubble">
                        <em className="hero-move-accent">movem</em>
                      </span>
                    </span>{' '}
                    <span className="hero-title-line">pessoas.</span>
                  </>
                ) : (
                  <>
                    <span className="hero-title-line">Digital</span>{' '}
                    <span className="hero-title-line">experiences</span>{' '}
                    <span className="hero-title-line">
                      that{' '}
                      <span className="razlo-hero-bubble">
                        <em className="hero-move-accent">move</em>
                      </span>
                    </span>{' '}
                    <span className="hero-title-line">people.</span>
                  </>
                )}
              </h1>
            </div>

            <div className="hero-copy-bottom">
              <p className="hero-lede">
                {t(
                  'Website, branding, filming, video editing that amazes people.',
                  'Websites, branding, filmagem e edição de vídeo que surpreendem pessoas.'
                )}
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="hero-reel-btn"
                  onPointerEnter={() => preloadRoute('/videos')}
                  onFocus={() => preloadRoute('/videos')}
                  onClick={() => navigate(videosPath)}
                >
                  <span className="hero-reel-orb" aria-hidden="true">
                    <Play size={13} fill="#FFFFFF" strokeWidth={0} />
                  </span>
                  <span>{t('See All Videos', 'Ver todos os vídeos')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Slanted 3-Panel Triptych: Rule of Thumb · Founder Center · Leila Hormozi */}
          <div className="hero-triptych-stage">
            <div className="hero-floating-orb" aria-hidden="true" />

            <div className="hero-triptych">
              {/* Panel 1 — Joseph Green / Rule of Thumb: Emerald Edit (Live Autoplay Video) */}
              <div className="ht-wrap ht-wrap--left">
                <button
                  type="button"
                  className="ht-card ht-card--left ht-card--video"
                  onClick={() => openProjectById('27')}
                  aria-label="Rule of Thumb — Joseph Green: Emerald Edit"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/three-things-sage-blur.webp"
                      alt="Rule of Thumb emerald short-form edit by Joseph Green"
                      width={540}
                      height={720}
                      loading="eager"
                      decoding="async"
                    />
                    {!prefersReducedMotion && (
                      <video
                        ref={leftVideoRef}
                        src="/videos/three-things-sage.mp4"
                        poster="/projects/covers/three-things-sage.webp"
                        muted
                        loop
                        playsInline
                        preload="none"
                        className="ht-reel-video"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="ht-hover-pill">
                    <span>{t('Rule of Thumb', 'Regra de Ouro')}</span>
                    <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Panel 2 — Founder Portrait Centered (Static Photo) */}
              <div className="ht-wrap ht-wrap--center">
                <button
                  type="button"
                  className="ht-card ht-card--center ht-card--founder"
                  onPointerEnter={() => preloadRoute('/about')}
                  onClick={() => navigate(isPtRoute ? '/pt/about' : '/about')}
                  aria-label="Rafael Bulezi — Razlo Digital Studio"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/rafael-founder.webp"
                      alt="Rafael Bulezi — Founder of Razlo Digital Studio"
                      width={540}
                      height={720}
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                  <div className="ht-hover-pill">
                    <span>{t('The Studio', 'O Estúdio')}</span>
                    <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Panel 3 — Leila Hormozi: 10 to 30 Systems (Live Autoplay Video) */}
              <div className="ht-wrap ht-wrap--right">
                <button
                  type="button"
                  className="ht-card ht-card--right ht-card--shortform ht-card--video"
                  onClick={() => openProjectById('29')}
                  aria-label="Leila Hormozi: 10 to 30 Systems — short-form edit"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/leila-hormozi-blur.webp"
                      alt="Leila Hormozi 10 to 30 systems editorial short-form edit"
                      width={540}
                      height={720}
                      loading="eager"
                      decoding="async"
                    />
                    {!prefersReducedMotion && (
                      <video
                        ref={rightVideoRef}
                        src="/videos/leila-hormozi-systems.mp4"
                        poster="/projects/covers/leila-hormozi.webp"
                        muted
                        loop
                        playsInline
                        preload="none"
                        className="ht-reel-video"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="ht-hover-pill">
                    <Play size={10} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    <span>Leila Hormozi</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            hasPrev={modalProjects.length > 1}
            hasNext={modalProjects.length > 1}
            onNext={() => {
              const base = selectedIndex >= 0 ? selectedIndex : 0;
              setSelectedProject(modalProjects[(base + 1) % modalProjects.length]);
            }}
            onPrev={() => {
              const base = selectedIndex >= 0 ? selectedIndex : 0;
              setSelectedProject(
                modalProjects[(base - 1 + modalProjects.length) % modalProjects.length]
              );
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
