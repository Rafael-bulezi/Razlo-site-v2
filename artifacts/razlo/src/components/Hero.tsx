import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { Project } from '../types/project';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadRoute } from '../lib/routePrefetch';
import { isScrollLocked } from '../lib/scrollLock';
import './Hero.css';

const loadProjectDetail = () => import('./Works/ProjectDetail');
const loadProjectsData = () => import('../data/projects');
const LazyProjectDetail = lazy(loadProjectDetail);

const FEATURED_MODAL_IDS = ['27', '29', '23', '18', '24', '05', '19', '17'];

const HERO_CURVES_SVG = (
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
);

interface ModalState {
  projects: Project[];
  index: number;
}

export default function Hero() {
  const { navigate } = useCurtain();
  const { lang, t } = useLanguage();
  const location = useLocation();
  const isPtRoute = location.pathname === '/pt' || location.pathname.startsWith('/pt/');
  const videosPath = isPtRoute ? '/pt/videos' : '/videos';
  const [modalState, setModalState] = useState<ModalState | null>(null);
  const [modalMounted, setModalMounted] = useState(false);
  const heroSecRef = useRef<HTMLElement | null>(null);
  const leftVideoRef = useRef<HTMLVideoElement | null>(null);
  const rightVideoRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef(true);
  const modalOpenRef = useRef(false);
  const bootDoneRef = useRef(false);
  const mountedRef = useRef(true);
  const projectsCacheRef = useRef<Project[] | null>(null);
  const syncPlaybackRef = useRef<() => void>(() => {});
  modalOpenRef.current = Boolean(modalState);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isBootActive = () => {
      if (bootDoneRef.current) return false;
      const active =
        document.documentElement.classList.contains('rz-boot-active') ||
        document.getElementById('rz-boot') !== null;
      if (!active) bootDoneRef.current = true;
      return active;
    };

    const syncPlayback = () => {
      const shouldPlay =
        inViewRef.current &&
        !isScrollLocked() &&
        !modalOpenRef.current &&
        !isBootActive() &&
        document.visibilityState !== 'hidden';
      const vids = [leftVideoRef.current, rightVideoRef.current];
      for (let i = 0; i < vids.length; i++) {
        const vid = vids[i];
        if (!vid) continue;
        if (shouldPlay) {
          if (vid.paused) vid.play().catch(() => {});
        } else if (!vid.paused) {
          vid.pause();
        }
      }
    };

    syncPlaybackRef.current = syncPlayback;

    const onBootDone = () => {
      bootDoneRef.current = true;
      syncPlayback();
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
    window.addEventListener('razlo:boot-done', onBootDone);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      syncPlaybackRef.current = () => {};
      observer?.disconnect();
      window.removeEventListener('razlo:modal-lock', syncPlayback);
      window.removeEventListener('razlo:boot-done', onBootDone);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    syncPlaybackRef.current();
  }, [modalState]);

  const warmProjectModal = useCallback(() => {
    void loadProjectDetail();
    if (!projectsCacheRef.current) {
      void loadProjectsData().then(({ PROJECTS }) => {
        projectsCacheRef.current = FEATURED_MODAL_IDS
          .map((id) => PROJECTS.find((p) => p.id === id))
          .filter(Boolean) as Project[];
      });
    }
  }, []);

  const openProjectById = useCallback(async (id: string) => {
    setModalMounted(true);
    let list = projectsCacheRef.current;
    if (!list) {
      void loadProjectDetail();
      const { PROJECTS } = await loadProjectsData();
      list = FEATURED_MODAL_IDS
        .map((fid) => PROJECTS.find((p) => p.id === fid))
        .filter(Boolean) as Project[];
      projectsCacheRef.current = list;
    }
    if (!mountedRef.current) return;
    const idx = list.findIndex((p) => p.id === id);
    if (idx >= 0) {
      setModalState({ projects: list, index: idx });
    }
  }, []);

  const handleCloseModal = useCallback(() => setModalState(null), []);
  const handleNextModal = useCallback(() => {
    setModalState((prev) =>
      prev && prev.projects.length > 1
        ? { ...prev, index: (prev.index + 1) % prev.projects.length }
        : prev
    );
  }, []);
  const handlePrevModal = useCallback(() => {
    setModalState((prev) =>
      prev && prev.projects.length > 1
        ? { ...prev, index: (prev.index - 1 + prev.projects.length) % prev.projects.length }
        : prev
    );
  }, []);

  return (
    <>
      <section ref={heroSecRef} className="hero-bento-sec">
        {/* Subtle Decorative Curves & Terracotta Orbit Behind Hero Triptych */}
        {HERO_CURVES_SVG}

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
                  onPointerEnter={warmProjectModal}
                  onFocus={warmProjectModal}
                  onClick={() => void openProjectById('27')}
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
                  onPointerEnter={warmProjectModal}
                  onFocus={warmProjectModal}
                  onClick={() => void openProjectById('29')}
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

      {modalMounted && (
        <Suspense fallback={null}>
          <LazyProjectDetail
            project={modalState ? modalState.projects[modalState.index] : null}
            onClose={handleCloseModal}
            hasPrev={Boolean(modalState && modalState.projects.length > 1)}
            hasNext={Boolean(modalState && modalState.projects.length > 1)}
            onNext={handleNextModal}
            onPrev={handlePrevModal}
          />
        </Suspense>
      )}
    </>
  );
}
