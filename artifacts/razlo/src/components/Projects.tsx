import { lazy, memo, Suspense, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import CrystalBubble from './CrystalBubble';
import { optimizeCloudinaryUrl } from '../lib/utils';
import { isScrollLocked } from '../lib/scrollLock';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import './Projects.css';

const loadProjectDetail = () => import('./Works/ProjectDetail');
const LazyProjectDetail = lazy(loadProjectDetail);

const ProjectsBackdrop = memo(function ProjectsBackdrop({ uid }: { uid: string }) {
  const torusBandId = `sp-torus-band-${uid}`;
  const torusInnerId = `sp-torus-inner-${uid}`;
  const leftArcId = `sp-left-arc-${uid}`;
  const orbFillId = `sp-orb-fill-${uid}`;
  const orbHiId = `sp-orb-hi-${uid}`;
  const shoulderArcId = `sp-shoulder-${uid}`;

  return (
    <>
      <div className="sp-backdrop" aria-hidden="true">
        <svg
          className="sp-decor sp-decor--top-right-ring"
          viewBox="0 0 520 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={torusBandId} x1="90" y1="0" x2="490" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8C6AC" stopOpacity="0.46" />
              <stop offset="48%" stopColor="#E8C6AC" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#E8C6AC" stopOpacity="0.16" />
            </linearGradient>
            <radialGradient id={torusInnerId} cx="520" cy="10" r="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8F0E8" />
              <stop offset="100%" stopColor="#F6ECE3" />
            </radialGradient>
          </defs>
          <circle cx="565" cy="-35" r="480" fill={`url(#${torusBandId})`} />
          <circle cx="565" cy="-35" r="240" fill={`url(#${torusInnerId})`} />
        </svg>

        <svg
          className="sp-decor sp-decor--left-arc"
          viewBox="0 0 420 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={leftArcId} x1="0" y1="96" x2="340" y2="316" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C66122" stopOpacity="0.58" />
              <stop offset="45%" stopColor="#E28A4C" stopOpacity="0.42" />
              <stop offset="85%" stopColor="#E28A4C" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#E28A4C" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -2 96 C 122 132, 236 204, 345 318"
            stroke={`url(#${leftArcId})`}
            strokeWidth="1.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <svg
          className="sp-decor sp-decor--bottom-left-orb"
          viewBox="0 0 700 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id={orbFillId} cx="265" cy="140" r="355" fx="285" fy="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E28A4C" />
              <stop offset="44%" stopColor="#C66122" />
              <stop offset="82%" stopColor="#9A3D0E" />
              <stop offset="100%" stopColor="#843109" />
            </radialGradient>
            <radialGradient id={orbHiId} cx="282" cy="152" r="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7C299" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#E28A4C" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#E28A4C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={shoulderArcId} x1="230" y1="158" x2="625" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E28A4C" stopOpacity="0" />
              <stop offset="28%" stopColor="#E28A4C" stopOpacity="0.28" />
              <stop offset="72%" stopColor="#C66122" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#C66122" stopOpacity="0.38" />
            </linearGradient>
          </defs>
          <path
            d="M 220 158 C 375 168, 515 202, 625 260"
            stroke={`url(#${shoulderArcId})`}
            strokeWidth="1.15"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="0" cy="610" r="502" fill={`url(#${orbFillId})`} />
          <circle cx="0" cy="610" r="502" fill={`url(#${orbHiId})`} />
        </svg>
      </div>

      <div className="sp-bubbles-layer" aria-hidden="true">
        <CrystalBubble variant="light" highlightSide="left" className="sp-bubble sp-bubble--top" />
        <CrystalBubble variant="light" highlightSide="right" className="sp-bubble sp-bubble--mid" />
      </div>
    </>
  );
});

/* Split into two unmixed 4-up flagship sets on Home: Films & Reels (left), Web & Apps (right) */
const FEATURED_SETS = [
  {
    key: 'videos',
    ids: ['29', '27', '05', '19'] as const,
    labelEn: 'Films & Reels',
    labelPt: 'Vídeos e Reels',
    ctaEn: 'View all videos',
    ctaPt: 'Ver todos os vídeos',
    href: '/videos',
  },
  {
    key: 'works',
    ids: ['23', '18', '24', '17'] as const,
    labelEn: 'Web & Apps',
    labelPt: 'Web e Apps',
    ctaEn: 'View all works',
    ctaPt: 'Ver todos os trabalhos',
    href: '/works',
  },
] as const;

export default function Projects() {
  const { navigate } = useCurtain();
  const { t, shortCatLabel, localizeProject } = useLanguage();
  const location = useLocation();
  const isPtRoute = location.pathname === '/pt' || location.pathname.startsWith('/pt/');
  const resolvePath = (p: string) => (isPtRoute ? `/pt${p}` : p);
  const uid = useId().replace(/:/g, '');

  const byId = useMemo(() => new Map(PROJECTS.map((p) => [p.id, p])), []);

  const sectionRef = useRef<HTMLElement | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [modalMounted, setModalMounted] = useState(false);
  const [sectionInView, setSectionInView] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const dragRef = useRef({ active: false, startX: 0, startY: 0, moved: false });
  const suppressClickRef = useRef(false);
  const clickTimerRef = useRef<number>(0);

  const pageCount = FEATURED_SETS.length;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) window.clearTimeout(clickTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Gentle 10-second demo toggle while visible so visitors notice both sets; stops once they interact */
  useEffect(() => {
    if (!sectionInView || modalIndex !== null || userInteracted || pageCount <= 1 || prefersReducedMotion) {
      return;
    }
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'hidden' && !isScrollLocked()) {
        setPageIndex((prev) => (prev + 1) % pageCount);
      }
    }, 10000);
    return () => window.clearInterval(id);
  }, [sectionInView, modalIndex, userInteracted, pageCount, prefersReducedMotion]);

  const activeSet = FEATURED_SETS[pageIndex];
  const visibleItems = useMemo<Project[]>(
    () => activeSet.ids.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p)),
    [activeSet, byId]
  );
  const count = visibleItems.length;
  const step = (delta: number) => {
    if (pageCount <= 1) return;
    setUserInteracted(true);
    setPageIndex((prev) => (prev + delta + pageCount) % pageCount);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.sp-nav')) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, moved: false };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      d.moved = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const wasMoved = d.moved;
    d.active = false;
    if (wasMoved && Math.abs(dx) >= 42) {
      suppressClickRef.current = true;
      step(dx < 0 ? 1 : -1);
      if (clickTimerRef.current) window.clearTimeout(clickTimerRef.current);
      clickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
        clickTimerRef.current = 0;
      }, 80);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (modalIndex !== null) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    }
  };

  const scrollToProcess = () => {
    const next = document.querySelector('[data-section="process"]');
    next?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeModalProject = modalIndex !== null ? visibleItems[modalIndex] : null;
  const warmModal = useCallback(() => {
    void loadProjectDetail();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="sp-showcase"
        role="region"
        aria-roledescription="carousel"
        aria-labelledby="sp-heading"
        onKeyDown={handleKeyDown}
      >
        <ProjectsBackdrop uid={uid} />

        <div className="sp-content">
          <header className="sp-header">
            <div className="sp-badge">
              <span className="sp-badge__dot" aria-hidden="true" />
              <span className="sp-badge__label">{t('Selected Projects', 'Projetos Selecionados')}</span>
            </div>

            <h2 id="sp-heading" className="sp-title">
              <span className="sp-title__primary">{t('Our best', 'O nosso melhor')}</span>
              <span className="sp-title__accent">{t('work.', 'trabalho.')}</span>
            </h2>

            <p className="sp-sub">
              {t('A glimpse into some of our most impactful projects.', 'Um olhar sobre alguns dos nossos projetos de maior impacto.')}<br />
              {t('Built with creativity, precision and purpose.', 'Construídos com criatividade, precisão e propósito.')}
            </p>

            <span className="sp-connector" aria-hidden="true" />
          </header>

          <div
            className="sp-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <button
              type="button"
              className="sp-nav sp-nav--prev"
              aria-label="Previous project"
              onClick={() => step(-1)}
            >
              <ArrowLeft size={16} strokeWidth={1.85} />
            </button>

            <div className="sp-deck">
              {visibleItems.map((rawProject, idx) => {
                const project = localizeProject(rawProject);
                const catShort = shortCatLabel(rawProject.category);

                return (
                  <button
                    key={project.id}
                    type="button"
                    className="sp-card"
                    aria-label={`Open ${project.title} details`}
                    onPointerEnter={warmModal}
                    onFocus={warmModal}
                    onClick={() => {
                      if (suppressClickRef.current) return;
                      setUserInteracted(true);
                      setModalMounted(true);
                      setModalIndex(idx);
                    }}
                  >
                    <div className="sp-card__core">
                      <div className="sp-card__media">
                        <img
                          src={optimizeCloudinaryUrl(project.image, 900)}
                          alt=""
                          aria-hidden="true"
                          className="sp-card__bg"
                          loading="lazy"
                          decoding="async"
                        />
                        <img
                          src={optimizeCloudinaryUrl(project.image, 900)}
                          alt={`${project.title} — ${project.category}`}
                          className="sp-card__fg"
                          width={540}
                          height={720}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>

                      <div className="sp-card__top">
                        <span className="sp-card__kicker">{catShort}</span>
                      </div>

                      <footer className="sp-card__footer">
                        <h3 className="sp-card__title">{project.title}</h3>
                        <span className="sp-card__arrow" aria-hidden="true">
                          <ArrowRight size={13} strokeWidth={2} />
                        </span>
                      </footer>
                    </div>
                    <span className="sp-card__glass-rim" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="sp-nav sp-nav--next"
              aria-label="Next projects"
              onClick={() => step(1)}
            >
              <ArrowRight size={16} strokeWidth={1.85} />
            </button>
          </div>

          <div className="sp-bottom">
            <div className="sp-set-tabs" role="tablist" aria-label={t('Featured showcase collections', 'Coleções em destaque')}>
              {FEATURED_SETS.map((set, i) => (
                <button
                  key={set.key}
                  type="button"
                  role="tab"
                  aria-selected={i === pageIndex}
                  className={`sp-set-tab${i === pageIndex ? ' is-active' : ''}`}
                  onClick={() => {
                    setUserInteracted(true);
                    setModalIndex(null);
                    setPageIndex(i);
                  }}
                >
                  <span className="sp-set-tab__dot" aria-hidden="true" />
                  <span>{t(set.labelEn, set.labelPt)}</span>
                </button>
              ))}
            </div>
            <div className="sp-scroll-cue">
              <span className="sp-scroll-cue__rule sp-scroll-cue__rule--left" aria-hidden="true" />
              <button
                type="button"
                className="sp-scroll-cue__btn"
                aria-label="Scroll to process section"
                onClick={scrollToProcess}
              >
                <span className="sp-scroll-cue__halo">
                  <ChevronDown size={15} strokeWidth={2} className="sp-scroll-cue__chevron" />
                </span>
              </button>
              <span className="sp-scroll-cue__rule sp-scroll-cue__rule--right" aria-hidden="true" />
            </div>

            <a
              href={resolvePath(activeSet.href)}
              className="sp-archive-link"
              onClick={(e) => {
                e.preventDefault();
                navigate(resolvePath(activeSet.href));
              }}
            >
              <span>{t(activeSet.ctaEn, activeSet.ctaPt)}</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </section>

      {modalMounted && (
        <Suspense fallback={null}>
          <LazyProjectDetail
            project={activeModalProject ? localizeProject(activeModalProject) : null}
            onClose={() => setModalIndex(null)}
            onPrev={() =>
              setModalIndex((prev) => (prev !== null ? (prev - 1 + count) % count : prev))
            }
            onNext={() =>
              setModalIndex((prev) => (prev !== null ? (prev + 1) % count : prev))
            }
            hasPrev={count > 1}
            hasNext={count > 1}
          />
        </Suspense>
      )}
    </>
  );
}
