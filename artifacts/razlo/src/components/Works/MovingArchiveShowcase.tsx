import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../../data/projects';
import { optimizeCloudinaryUrl } from '../../lib/utils';
import { Category, Project } from '../../types/project';
import { useLanguage } from '../../i18n/LanguageContext';
import './MovingArchiveShowcase.css';

/* Lead order when All is selected so flagship covers including 25-28 lead the archive columns */
const ALL_LEAD_IDS = ['25', '23', '18', '26', '27', '28', '01', '24', '19', '05', '17', '15'] as const;

const COL_CONFIG = [
  { direction: 'up' as const, duration: '52s', delay: '-4s' },
  { direction: 'down' as const, duration: '58s', delay: '-18s' },
  { direction: 'up' as const, duration: '54s', delay: '-10s' },
  { direction: 'down' as const, duration: '62s', delay: '-24s' },
];

const SLOT_BY_OFFSET: Record<
  number,
  { scale: number; y: number; z: number; ry: number; rx: number; rz: number; opacity: number; zIndex: number }
> = {
  [-2]: { scale: 0.68, y: -0.05, z: -140, ry: 12.5, rx: -0.8, rz: -1.8, opacity: 0.86, zIndex: 2 },
  [-1]: { scale: 0.80, y: 0.005, z: -58, ry: 7.5, rx: 0.2, rz: -0.9, opacity: 0.95, zIndex: 4 },
  0: { scale: 1.12, y: -0.025, z: 32, ry: 0.0, rx: 0.0, rz: 0.0, opacity: 1.0, zIndex: 7 },
  1: { scale: 0.80, y: 0.005, z: -58, ry: -7.5, rx: 0.2, rz: 0.9, opacity: 0.95, zIndex: 5 },
  2: { scale: 0.68, y: -0.05, z: -140, ry: -12.5, rx: -0.8, rz: 1.8, opacity: 0.86, zIndex: 3 },
  3: { scale: 0.56, y: -0.10, z: -210, ry: -15.0, rx: -1.5, rz: 2.3, opacity: 0.76, zIndex: 1 },
};

const REFERENCE_CURVE_SLOTS = [-2, -1, 0, 1, 2, 3].map((k) => SLOT_BY_OFFSET[k]);

const mod = (n: number, m: number) => ((n % m) + m) % m;

function getSignedOffset(cardIdx: number, activeIdx: number, total: number): number {
  if (total <= 1) return 0;
  const d = mod(cardIdx - activeIdx, total);
  if (total === 2) return d;
  if (total === 3) return d > 1 ? d - total : d;
  if (total === 4) return d > 2 ? d - total : d;
  if (total === 5) return d > 2 ? d - total : d;
  return d > 3 ? d - total : d;
}

function projectedHalfWidth(
  cardW: number,
  cardH: number,
  slot: { scale: number; z: number; ry: number; rz: number },
  perspective: number
) {
  const deg = Math.PI / 180;
  const pFactor = perspective / (perspective - slot.z);
  return (
    (cardW * 0.5 * slot.scale * Math.abs(Math.cos(slot.ry * deg)) * Math.abs(Math.cos(slot.rz * deg)) +
      cardH * 0.5 * slot.scale * Math.abs(Math.sin(slot.rz * deg))) *
    pFactor
  );
}

function buildColumnSegment(items: Project[], minCards = 6): Project[] {
  if (items.length === 0) return [];
  const repeats = Math.max(1, Math.ceil(minCards / items.length));
  const segment: Project[] = [];
  for (let i = 0; i < repeats; i++) {
    segment.push(...items);
  }
  return segment;
}

interface MovingArchiveShowcaseProps {
  onSelectProject: (project: Project) => void;
  onOpenVault?: () => void;
}

export default function MovingArchiveShowcase({
  onSelectProject,
  onOpenVault,
}: MovingArchiveShowcaseProps) {
  const { lang, t, catLabel, shortCatLabel, localizeProject } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const showcaseRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompactCols, setIsCompactCols] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 768px)');
    setIsCompactCols(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsCompactCols(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const orderedAll = useMemo<Project[]>(() => {
    const byId = new Map(PROJECTS.map((p) => [p.id, p]));
    const lead = ALL_LEAD_IDS.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p));
    const leadSet = new Set(lead.map((p) => p.id));
    return [...lead, ...PROJECTS.filter((p) => !leadSet.has(p.id))];
  }, []);

  const categoryCounts = useMemo<Partial<Record<Category, number>>>(() => {
    const counts: Partial<Record<Category, number>> = { All: PROJECTS.length };
    CATEGORIES.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  const featured = useMemo<Project[]>(() => {
    if (activeCategory === 'All') return orderedAll;
    return orderedAll.filter((p) => p.category === activeCategory);
  }, [activeCategory, orderedAll]);

  const isAllView = activeCategory === 'All';
  const count = featured.length;

  const conveyorColumns = useMemo(() => {
    if (!isAllView) return [];
    const colCount = isCompactCols ? 2 : 4;
    const buckets: Project[][] = Array.from({ length: colCount }, () => []);
    orderedAll.forEach((project, idx) => {
      buckets[idx % colCount].push(project);
    });
    return buckets.map((bucket, colIdx) => ({
      colIdx,
      config: COL_CONFIG[colIdx % COL_CONFIG.length],
      segment: buildColumnSegment(bucket, 6),
    }));
  }, [isAllView, isCompactCols, orderedAll]);

  const dragRef = useRef({
    active: false,
    id: -1,
    startX: 0,
    startY: 0,
    moved: false,
  });
  const suppressClickRef = useRef(false);
  const wheelStateRef = useRef({ acc: 0, lock: 0, timer: 0, clickTimer: 0 });

  const clearTimersAndDrag = useCallback(() => {
    if (wheelStateRef.current.timer) {
      window.clearTimeout(wheelStateRef.current.timer);
      wheelStateRef.current.timer = 0;
    }
    if (wheelStateRef.current.clickTimer) {
      window.clearTimeout(wheelStateRef.current.clickTimer);
      wheelStateRef.current.clickTimer = 0;
    }
    suppressClickRef.current = false;
    dragRef.current.active = false;
    dragRef.current.moved = false;
    setIsDragging(false);
  }, []);

  useEffect(() => {
    return () => {
      clearTimersAndDrag();
    };
  }, [clearTimersAndDrag]);

  const handleCategoryChange = (cat: Category) => {
    clearTimersAndDrag();
    setActiveCategory(cat);
    const nextList = cat === 'All' ? orderedAll : orderedAll.filter((p) => p.category === cat);
    const nextLen = nextList.length;
    setActiveIndex(nextLen >= 5 ? 2 : nextLen >= 3 ? 1 : 0);
  };

  const focusProject = useCallback(
    (idx: number) => {
      if (count <= 0) return;
      setActiveIndex(mod(idx, count));
    },
    [count]
  );

  const stepProject = useCallback(
    (dir: number) => {
      focusProject(activeIndex + dir);
    },
    [activeIndex, focusProject]
  );

  const layoutCards = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || isAllView || count === 0) return;

    const showcase = showcaseRef.current;
    const rootSt = showcase ? getComputedStyle(showcase) : getComputedStyle(stage);
    const stageSt = getComputedStyle(stage);
    const rect = stage.getBoundingClientRect();

    const availW = Math.max(
      300,
      rect.width - (parseFloat(stageSt.paddingLeft) || 16) - (parseFloat(stageSt.paddingRight) || 16)
    );
    const availH = Math.max(
      240,
      rect.height - (parseFloat(stageSt.paddingTop) || 12) - (parseFloat(stageSt.paddingBottom) || 12)
    );
    const P =
      parseFloat(stageSt.perspective) ||
      Math.min(1960, Math.max(1320, window.innerWidth * 1.05));
    const aspect = parseFloat(rootSt.getPropertyValue('--ma-aspect')) || 0.74;
    const baseGap =
      parseFloat(rootSt.getPropertyValue('--ma-gap')) ||
      Math.min(12, Math.max(7, window.innerWidth * 0.007));
    const curveLift = parseFloat(rootSt.getPropertyValue('--ma-curve-lift')) || 0.9;
    const curveBiasY = parseFloat(rootSt.getPropertyValue('--ma-curve-bias-y')) || 0.025;

    let totalGapW = 0;
    for (let i = 0; i < REFERENCE_CURVE_SLOTS.length - 1; i++) {
      totalGapW += baseGap * 0.5 * (REFERENCE_CURVE_SLOTS[i].scale + REFERENCE_CURVE_SLOTS[i + 1].scale);
    }

    let unitSum = 0;
    for (let i = 0; i < REFERENCE_CURVE_SLOTS.length; i++) {
      unitSum += projectedHalfWidth(1, 1 / aspect, REFERENCE_CURVE_SLOTS[i], P) * 2;
    }

    const cardW = Math.min((availW - totalGapW) / unitSum, (availH / 1.24) * aspect, 340);
    const cardH = cardW / aspect;
    stage.style.setProperty('--ma-card-w', `${cardW.toFixed(2)}px`);
    stage.style.setProperty('--ma-card-h', `${cardH.toFixed(2)}px`);

    const hw: Record<number, number> = {};
    [-2, -1, 0, 1, 2, 3].forEach((off) => {
      hw[off] = projectedHalfWidth(cardW, cardH, SLOT_BY_OFFSET[off], P);
    });
    const gapStep = (a: number, b: number) =>
      baseGap * 0.5 * (SLOT_BY_OFFSET[a].scale + SLOT_BY_OFFSET[b].scale);

    const posX: Record<number, number> = { 0: 0 };
    posX[1] = posX[0] + hw[0] + gapStep(0, 1) + hw[1];
    posX[2] = posX[1] + hw[1] + gapStep(1, 2) + hw[2];
    posX[3] = posX[2] + hw[2] + gapStep(2, 3) + hw[3];
    posX[-1] = posX[0] - (hw[0] + gapStep(-1, 0) + hw[-1]);
    posX[-2] = posX[-1] - (hw[-1] + gapStep(-2, -1) + hw[-2]);

    let centerShiftX = 0;
    if (count >= 6) {
      const rightEdge = posX[3] + hw[3];
      const leftEdge = posX[-2] - hw[-2];
      if (rightEdge > availW * 0.5) {
        centerShiftX = -Math.min(35, rightEdge - availW * 0.5);
      } else if (leftEdge < -availW * 0.5) {
        centerShiftX = Math.min(35, -availW * 0.5 - leftEdge);
      }
    }

    for (let cardIdx = 0; cardIdx < count; cardIdx++) {
      const el = cardRefs.current[cardIdx];
      if (!el) continue;
      const offset = getSignedOffset(cardIdx, activeIndex, count);
      const slot = SLOT_BY_OFFSET[offset];
      if (!slot) {
        const dir = offset > 0 ? 1 : -1;
        el.dataset.hidden = 'true';
        el.style.setProperty('--tx', `${(dir * availW * 0.36).toFixed(2)}px`);
        el.style.setProperty('--ty', `${(0.06 * cardH).toFixed(2)}px`);
        el.style.setProperty('--tz', '-280px');
        el.style.setProperty('--ry', `${dir * -16}deg`);
        el.style.setProperty('--rx', '-2deg');
        el.style.setProperty('--rz', `${dir * 2.5}deg`);
        el.style.setProperty('--scale', '0.45');
        el.style.setProperty('--opacity', '0');
        el.style.setProperty('--z-index', '0');
        continue;
      }

      delete el.dataset.hidden;
      const invP = (P - slot.z) / P;
      el.style.setProperty('--tx', `${((posX[offset] + centerShiftX) * invP).toFixed(2)}px`);
      el.style.setProperty('--ty', `${((slot.y * curveLift + curveBiasY) * cardH * invP).toFixed(2)}px`);
      el.style.setProperty('--tz', `${slot.z}px`);
      el.style.setProperty('--ry', `${slot.ry}deg`);
      el.style.setProperty('--rx', `${slot.rx}deg`);
      el.style.setProperty('--rz', `${slot.rz}deg`);
      el.style.setProperty('--scale', String(slot.scale));
      el.style.setProperty('--opacity', String(slot.opacity));
      el.style.setProperty('--z-index', String(slot.zIndex));
    }
  }, [activeIndex, count, isAllView]);

  useEffect(() => {
    cardRefs.current.length = featured.length;
    layoutCards();
  }, [featured.length, layoutCards]);

  useEffect(() => {
    if (isAllView) return;
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => layoutCards());
    observer.observe(stage);
    return () => observer.disconnect();
  }, [isAllView, layoutCards]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.ma-stage-nav')) return;
    suppressClickRef.current = false;
    dragRef.current = {
      active: true,
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) >= 8) {
      if (Math.abs(dx) >= Math.abs(dy) * 0.75) {
        d.moved = true;
        setIsDragging(true);
      } else {
        d.active = false;
      }
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    const { moved } = d;
    d.active = false;
    d.moved = false;
    setIsDragging(false);

    if (moved) {
      suppressClickRef.current = true;
      if (wheelStateRef.current.clickTimer) {
        window.clearTimeout(wheelStateRef.current.clickTimer);
      }
      wheelStateRef.current.clickTimer = window.setTimeout(() => {
        suppressClickRef.current = false;
        wheelStateRef.current.clickTimer = 0;
      }, 80);
      if (Math.abs(dx) >= 38) stepProject(dx < 0 ? 1 : -1);
    }
  };

  const handleStagePointerLeave = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    dragRef.current.moved = false;
    setIsDragging(false);
  };

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    const now = performance.now();
    const scale = e.deltaMode === 1 ? 16 : 1;
    window.clearTimeout(wheelStateRef.current.timer);
    wheelStateRef.current.timer = window.setTimeout(() => {
      wheelStateRef.current.acc = 0;
      wheelStateRef.current.timer = 0;
    }, 160);
    if (now < wheelStateRef.current.lock) return;
    wheelStateRef.current.acc += e.deltaX * scale;
    if (Math.abs(wheelStateRef.current.acc) >= 40) {
      stepProject(wheelStateRef.current.acc > 0 ? 1 : -1);
      wheelStateRef.current.acc = 0;
      wheelStateRef.current.lock = now + 360;
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepProject(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepProject(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusProject(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusProject(count - 1);
    }
  };

  const lineWarmA = `ma-line-a-${uid}`;
  const lineWarmB = `ma-line-b-${uid}`;
  const lineWarmC = `ma-line-c-${uid}`;

  const renderColumnCard = (
    rawProject: Project,
    key: string,
    interactive = true,
    eager = false
  ) => {
    const project = localizeProject(rawProject);
    const catShort = shortCatLabel(rawProject.category);
    return (
      <button
        key={key}
        type="button"
        className="ma-card ma-card--col"
        tabIndex={interactive ? 0 : -1}
        aria-label={t(
          `Open ${project.title} case study`,
          `Abrir estudo de caso ${project.title}`
        )}
        onClick={() => onSelectProject(rawProject)}
      >
        <div className="ma-card__core">
          <div className="ma-card__media">
            <img
              src={optimizeCloudinaryUrl(project.image, 800)}
              alt={`${project.title} — ${catLabel(rawProject.category)}`}
              width={540}
              height={720}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
          <div className="ma-card__top">
            <span className="ma-card__kicker">{catShort}</span>
          </div>
          <footer className="ma-card__footer">
            <h2 className="ma-card__title">{project.title}</h2>
            <span className="ma-card__rule" aria-hidden="true" />
          </footer>
        </div>
      </button>
    );
  };

  return (
    <section
      ref={showcaseRef}
      className="ma-showcase"
      aria-label={t(
        'Razlo Digital — Real projects, real impact.',
        'Razlo Digital — Projetos reais, impacto real.'
      )}
    >
      {/* Subtle Architectural Curved Copper & Terracotta Framing Lines */}
      <svg
        className="ma-arch-lines"
        viewBox="0 0 1600 960"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={lineWarmA} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c45212" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#de7d42" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#e89e6c" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={lineWarmB} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#b84a10" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#df8448" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#f0b68a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={lineWarmC} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c45212" stopOpacity="0.30" />
            <stop offset="55%" stopColor="#de7e44" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#f0b68a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          className="ma-arch-stroke"
          d="M -20 190 C 120 120, 230 48, 340 -10"
          stroke={`url(#${lineWarmA})`}
          strokeWidth="1.15"
        />
        <path
          className="ma-arch-stroke"
          d="M -20 285 C 95 215, 190 120, 255 -10"
          stroke={`url(#${lineWarmA})`}
          strokeWidth="0.85"
          strokeOpacity="0.7"
        />
        <path
          className="ma-arch-stroke"
          d="M 1190 -10 C 1300 90, 1435 160, 1620 205"
          stroke={`url(#${lineWarmB})`}
          strokeWidth="1.15"
        />
        <path
          className="ma-arch-stroke"
          d="M 1310 -10 C 1395 62, 1495 112, 1620 135"
          stroke={`url(#${lineWarmB})`}
          strokeWidth="0.85"
          strokeOpacity="0.65"
        />
        <path
          className="ma-arch-stroke"
          d="M -20 755 C 125 810, 245 875, 365 970"
          stroke={`url(#${lineWarmC})`}
          strokeWidth="1.1"
        />
        <path
          className="ma-arch-stroke"
          d="M 1215 970 C 1335 885, 1465 820, 1620 780"
          stroke={`url(#${lineWarmC})`}
          strokeWidth="1.15"
        />
        <path
          className="ma-arch-stroke"
          d="M 1340 970 C 1430 912, 1525 874, 1620 854"
          stroke={`url(#${lineWarmC})`}
          strokeWidth="0.85"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Centerpiece Hero */}
      <header className="ma-hero">
        <h1 className="ma-hero__headline">
          {lang === 'pt' ? (
            <>
              Projetos reais, <em className="ma-hero__italic">impacto real.</em>
            </>
          ) : (
            <>
              Real projects, <em className="ma-hero__italic">real impact.</em>
            </>
          )}
        </h1>
      </header>

      {/* Clean Liquid-Glass Category Filter Tabs */}
      <nav
        className="ma-filter-wrap"
        aria-label={t('Filter projects by category', 'Filtrar projetos por categoria')}
      >
        <div className="ma-filter-bar" role="tablist">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            const countVal = categoryCounts[category];
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`ma-filter-tab${isActive ? ' is-active' : ''}`}
              >
                <span className="ma-filter-tab__pip" aria-hidden="true" />
                <span className="ma-filter-tab__label">{catLabel(category)}</span>
                {typeof countVal === 'number' && (
                  <span className="ma-filter-tab__count">
                    {String(countVal).padStart(2, '0')}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* "All" View: 4 Vertical Alternating Conveyor Columns with Top & Bottom Phase Fades */}
      {isAllView ? (
        <div
          className="ma-columns-viewport"
          role="region"
          aria-label={t('Portfolio projects showcase', 'Mostruário de projetos')}
        >
          <div className="ma-columns-grid">
            {conveyorColumns.map(({ colIdx, config, segment }) => (
              <div key={`col-${conveyorColumns.length}-${colIdx}`} className="ma-col-lane">
                <div
                  className={`ma-col-track ma-col-track--${config.direction}`}
                  style={{
                    animationDuration: config.duration,
                    animationDelay: config.delay,
                  }}
                >
                  <div className="ma-col-half">
                    {segment.map((proj, idx) =>
                      renderColumnCard(proj, `c${colIdx}-a-${idx}-${proj.id}`, idx < 6, idx < 2)
                    )}
                  </div>
                  <div className="ma-col-half" aria-hidden="true">
                    {segment.map((proj, idx) =>
                      renderColumnCard(proj, `c${colIdx}-b-${idx}-${proj.id}`, false, false)
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Filtered Category View: Centered 3D Arched Optical-Glass Fan / Carousel */
        <div
          ref={stageRef}
          className="ma-stage"
          data-dragging={isDragging ? 'true' : undefined}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={t(
            `${catLabel(activeCategory)} featured works`,
            `Projetos em destaque: ${catLabel(activeCategory)}`
          )}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          onPointerLeave={handleStagePointerLeave}
          onWheel={handleStageWheel}
          onKeyDown={handleStageKeyDown}
        >
          {count > 1 && (
            <>
              <button
                type="button"
                className="ma-stage-nav ma-stage-nav--prev"
                aria-label={t('Previous project', 'Projeto anterior')}
                onClick={() => stepProject(-1)}
              >
                <ChevronLeft size={18} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="ma-stage-nav ma-stage-nav--next"
                aria-label={t('Next project', 'Próximo projeto')}
                onClick={() => stepProject(1)}
              >
                <ChevronRight size={18} strokeWidth={1.9} />
              </button>
            </>
          )}

          {featured.map((rawProject, idx) => {
            const project = localizeProject(rawProject);
            const isHero = idx === activeIndex;
            const catShort = shortCatLabel(rawProject.category);
            return (
              <button
                key={`${activeCategory}-${project.id}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                className="ma-card ma-card--carousel"
                data-index={idx}
                data-hero={isHero ? 'true' : undefined}
                aria-current={isHero ? 'true' : undefined}
                aria-label={
                  isHero
                    ? t(`Open ${project.title} case study`, `Abrir estudo de caso ${project.title}`)
                    : t(`Focus ${project.title}`, `Focar ${project.title}`)
                }
                tabIndex={isHero ? 0 : -1}
                onClick={() => {
                  if (suppressClickRef.current) return;
                  if (isHero) {
                    onSelectProject(rawProject);
                  } else {
                    focusProject(idx);
                  }
                }}
              >
                <div className="ma-card__core">
                  <div className="ma-card__media">
                    <img
                      src={optimizeCloudinaryUrl(project.image, 900)}
                      alt={`${project.title} — ${catLabel(rawProject.category)}`}
                      width={540}
                      height={720}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                  <div className="ma-card__top">
                    <span className="ma-card__kicker">{catShort}</span>
                  </div>
                  <footer className="ma-card__footer">
                    <h2 className="ma-card__title">{project.title}</h2>
                    <span className="ma-card__rule" aria-hidden="true" />
                  </footer>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Discreet Corner Architectural Node Trigger for Studio Covers & Posters Vault */}
      {onOpenVault && (
        <button
          type="button"
          className="ma-vault-easter-egg"
          aria-label={t(
            'Open studio covers and posters vault',
            'Abrir cofre de capas e cartazes do estúdio'
          )}
          title={t('Studio covers vault', 'Cofre de capas do estúdio')}
          onClick={onOpenVault}
        >
          <span className="ma-vault-easter-egg__pearl" aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
