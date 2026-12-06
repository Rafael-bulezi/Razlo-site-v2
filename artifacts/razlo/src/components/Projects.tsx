import { useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import CrystalBubble from './CrystalBubble';
import ProjectDetail from './Works/ProjectDetail';
import { optimizeCloudinaryUrl } from '../lib/utils';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import './Projects.css';

/* Featured flagship works shown 4-up in the Home showcase */
const FEATURED_IDS = ['25', '23', '18', '24', '19', '05', '17', '15'] as const;
const PAGE_SIZE = 4;

export default function Projects() {
  const { navigate } = useCurtain();
  const { t, shortCatLabel, localizeProject } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const torusBandId = `sp-torus-band-${uid}`;
  const torusInnerId = `sp-torus-inner-${uid}`;
  const leftArcId = `sp-left-arc-${uid}`;
  const orbFillId = `sp-orb-fill-${uid}`;
  const orbHiId = `sp-orb-hi-${uid}`;
  const shoulderArcId = `sp-shoulder-${uid}`;

  const items = useMemo<Project[]>(() => {
    const byId = new Map(PROJECTS.map((p) => [p.id, p]));
    return FEATURED_IDS.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p));
  }, []);

  const [pageIndex, setPageIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const dragRef = useRef({ active: false, startX: 0, startY: 0, moved: false });
  const suppressClickRef = useRef(false);

  const count = items.length;
  const pageCount = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const step = (delta: number) => {
    if (pageCount <= 1) return;
    setPageIndex((prev) => (prev + delta + pageCount) % pageCount);
  };
  const visibleItems = items.slice(pageIndex * PAGE_SIZE, pageIndex * PAGE_SIZE + PAGE_SIZE);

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
      window.setTimeout(() => {
        suppressClickRef.current = false;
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

  const activeModalProject = modalIndex !== null ? items[modalIndex] : null;

  return (
    <>
      <section
        className="sp-showcase"
        role="region"
        aria-roledescription="carousel"
        aria-labelledby="sp-heading"
        onKeyDown={handleKeyDown}
      >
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
                const globalIndex = pageIndex * PAGE_SIZE + idx;
                const catShort = shortCatLabel(rawProject.category);

                return (
                  <button
                    key={project.id}
                    type="button"
                    className="sp-card"
                    aria-label={`Open ${project.title} details`}
                    onClick={() => {
                      if (suppressClickRef.current) return;
                      setModalIndex(globalIndex);
                    }}
                  >
                    <div className="sp-card__core">
                      <div className="sp-card__media">
                        <img
                          src={optimizeCloudinaryUrl(project.image, 900)}
                          alt=""
                          aria-hidden="true"
                          className="sp-card__bg"
                          loading="eager"
                          decoding="sync"
                        />
                        <img
                          src={optimizeCloudinaryUrl(project.image, 900)}
                          alt={`${project.title} — ${project.category}`}
                          className="sp-card__fg"
                          width={540}
                          height={720}
                          loading="eager"
                          decoding="sync"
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
            {pageCount > 1 && (
              <div className="sp-dots" role="tablist" aria-label="Featured project pages">
                {Array.from({ length: pageCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === pageIndex}
                    aria-label={`Show project set ${i + 1}`}
                    className={`sp-dot${i === pageIndex ? ' is-active' : ''}`}
                    onClick={() => setPageIndex(i)}
                  />
                ))}
              </div>
            )}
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
              href="/works"
              className="sp-archive-link"
              onClick={(e) => {
                e.preventDefault();
                navigate('/works');
              }}
            >
              <span>{t('View full archive', 'Ver arquivo completo')}</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeModalProject && modalIndex !== null && (
          <ProjectDetail
            project={localizeProject(activeModalProject)}
            onClose={() => setModalIndex(null)}
            onPrev={() => setModalIndex((modalIndex - 1 + count) % count)}
            onNext={() => setModalIndex((modalIndex + 1) % count)}
            hasPrev={count > 1}
            hasNext={count > 1}
          />
        )}
      </AnimatePresence>
    </>
  );
}
