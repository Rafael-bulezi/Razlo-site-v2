import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { WORK_CATEGORIES, WORKS_PROJECTS } from '../../data/projects';
import { optimizeCloudinaryUrl } from '../../lib/utils';
import { Project, WorkCategory } from '../../types/project';
import { useLanguage } from '../../i18n/LanguageContext';
import { useCurtain } from '../Curtain';
import './MovingArchiveShowcase.css';

const ArchLinesBackdrop = memo(function ArchLinesBackdrop({ uid }: { uid: string }) {
  const lineWarmA = `ma-line-a-${uid}`;
  const lineWarmB = `ma-line-b-${uid}`;
  const lineWarmC = `ma-line-c-${uid}`;
  return (
    <svg
      className="ma-arch-lines"
      viewBox="0 0 1600 960"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={lineWarmA} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c45212" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#de7d42" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#e89e6c" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={lineWarmB} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#b84a10" stopOpacity="0.42" />
          <stop offset="60%" stopColor="#df8448" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f0b68a" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id={lineWarmC} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c45212" stopOpacity="0.38" />
          <stop offset="55%" stopColor="#de7e44" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#f0b68a" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <path
        className="ma-arch-stroke"
        d="M -60 490 C 260 220, 660 120, 1080 185 C 1320 222, 1500 315, 1660 430"
        stroke={`url(#${lineWarmA})`}
        strokeWidth="1.25"
      />
      <path
        className="ma-arch-stroke"
        d="M -60 725 C 340 890, 820 905, 1280 760 C 1440 710, 1560 650, 1660 595"
        stroke={`url(#${lineWarmC})`}
        strokeWidth="1.2"
      />
      <path
        className="ma-arch-stroke"
        d="M -40 310 C 180 510, 210 740, 40 970"
        stroke={`url(#${lineWarmA})`}
        strokeWidth="1.05"
        strokeOpacity="0.72"
      />
      <path
        className="ma-arch-stroke"
        d="M 1590 120 C 1410 350, 1390 640, 1580 940"
        stroke={`url(#${lineWarmB})`}
        strokeWidth="1.05"
        strokeOpacity="0.72"
      />
      <path
        className="ma-arch-stroke"
        d="M -20 190 C 145 110, 265 40, 410 -10"
        stroke={`url(#${lineWarmA})`}
        strokeWidth="1.3"
      />
      <path
        className="ma-arch-stroke"
        d="M -20 295 C 110 218, 210 122, 290 -10"
        stroke={`url(#${lineWarmA})`}
        strokeWidth="0.95"
        strokeOpacity="0.75"
      />
      <path
        className="ma-arch-stroke"
        d="M 1140 -10 C 1275 98, 1435 170, 1620 225"
        stroke={`url(#${lineWarmB})`}
        strokeWidth="1.3"
      />
      <path
        className="ma-arch-stroke"
        d="M 1290 -10 C 1385 68, 1495 118, 1620 145"
        stroke={`url(#${lineWarmB})`}
        strokeWidth="0.95"
        strokeOpacity="0.7"
      />
      <path
        className="ma-arch-stroke"
        d="M -20 755 C 125 810, 245 875, 365 970"
        stroke={`url(#${lineWarmC})`}
        strokeWidth="1.2"
      />
      <path
        className="ma-arch-stroke"
        d="M 1215 970 C 1335 885, 1465 820, 1620 780"
        stroke={`url(#${lineWarmC})`}
        strokeWidth="1.25"
      />
      <path
        className="ma-arch-stroke"
        d="M 1340 970 C 1430 912, 1525 874, 1620 854"
        stroke={`url(#${lineWarmC})`}
        strokeWidth="0.95"
        strokeOpacity="0.7"
      />
    </svg>
  );
});

const BentoMarbleMonogram = memo(function BentoMarbleMonogram({ uid }: { uid: string }) {
  const marbleCopperId = `ma-r-cop-${uid}`;
  const marbleHiId = `ma-r-hi-${uid}`;
  const marbleBladeId = `ma-r-bl-${uid}`;
  const marbleIrisId = `ma-r-ir-${uid}`;
  const marbleGlowId = `ma-r-gl-${uid}`;
  const marbleOrbClipId = `ma-r-cl-${uid}`;
  const marbleSheenId = `ma-r-sh-${uid}`;

  return (
    <div className="ma-bento-monogram" aria-hidden="true">
      <svg viewBox="0 0 180 180" className="ma-bento-marble-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id={marbleOrbClipId}>
            <circle cx="90" cy="90" r="82" />
          </clipPath>
          <linearGradient id={marbleCopperId} x1="28" y1="20" x2="92" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6B892" />
            <stop offset="38%" stopColor="#C86D3B" />
            <stop offset="72%" stopColor="#8A3E18" />
            <stop offset="100%" stopColor="#EAA176" />
          </linearGradient>
          <linearGradient id={marbleHiId} x1="28" y1="22" x2="80" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD9C0" />
            <stop offset="50%" stopColor="#D47B49" />
            <stop offset="100%" stopColor="#9A481E" />
          </linearGradient>
          <linearGradient id={marbleBladeId} x1="0" y1="0" x2="14" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5B48D" />
            <stop offset="55%" stopColor="#C26434" />
            <stop offset="100%" stopColor="#8C3E18" />
          </linearGradient>
          <clipPath id={marbleIrisId}>
            <circle cx="63" cy="45" r="16.2" />
          </clipPath>
          <filter id={marbleGlowId} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1c0500" floodOpacity="0.65" />
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ffaa66" floodOpacity="0.35" />
          </filter>
          <radialGradient id={marbleSheenId} cx="32%" cy="24%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="38%" stopColor="#ffe0c2" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="90" cy="90" r="82" fill="#2c0b01" />
        <g clipPath={`url(#${marbleOrbClipId})`}>
          <image
            href="/projects/about-orb-amber.webp"
            x="6"
            y="6"
            width="168"
            height="168"
            preserveAspectRatio="xMidYMid slice"
          />
          <g transform="translate(90, 90) scale(1.12) translate(-60, -60)" filter={`url(#${marbleGlowId})`}>
            <path d="M28 24 L42 38 L42 74 L28 88 Z" fill={`url(#${marbleCopperId})`} />
            <path d="M28 91.5 L42 77.5 L42 99 L28 99 Z" fill={`url(#${marbleHiId})`} />
            <path
              d="M31 20.5 L63 20.5 C79.5 20.5 91.5 31.2 91.5 45 C91.5 55.4 85 64 75.5 67.6 L70 59.5 C76.8 56.8 81.5 51.4 81.5 45 C81.5 35.8 73.2 29.2 63 29.2 L44.5 29.2 L31 20.5 Z"
              fill={`url(#${marbleHiId})`}
            />
            <path
              d="M44.5 31.5 C46.8 29.8 54 27 63 27 C73.2 27 81.5 34.8 81.5 45 C81.5 55.2 73.2 63 63 63 C55.6 63 49.4 58.6 46.6 52.4 L51 50.2 C53.1 54.8 57.7 57.8 63 57.8 C70.3 57.8 76.2 52.1 76.2 45 C76.2 37.9 70.3 32.2 63 32.2 C57.2 32.2 52.3 35.8 50.6 41 Z"
              fill={`url(#${marbleCopperId})`}
              opacity="0.95"
            />
            <path d="M45 64.5 L59 64.5 L92 99 L73.5 99 L45 70 Z" fill={`url(#${marbleCopperId})`} />
            <g clipPath={`url(#${marbleIrisId})`}>
              <g className="ma-bento-iris-blades">
                {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                  <path
                    key={deg}
                    d="M6.18 0.54 L3.99 4.75 L-0.55 15.79 A15.8 15.8 0 0 0 10.78 11.56 Z"
                    fill={idx % 2 === 0 ? `url(#${marbleHiId})` : `url(#${marbleBladeId})`}
                    transform={`translate(63 45) rotate(${deg})`}
                  />
                ))}
              </g>
            </g>
          </g>
          <circle cx="90" cy="90" r="82" fill={`url(#${marbleSheenId})`} />
        </g>
        <circle cx="90" cy="90" r="81.5" fill="none" stroke="rgba(255, 224, 190, 0.46)" strokeWidth="1.5" />
      </svg>
    </div>
  );
});

interface StageMetrics {
  availW: number;
  isMobileStage: boolean;
  P: number;
  cardW: number;
  cardH: number;
  curveLift: number;
  curveBiasY: number;
  posX: Record<number, number>;
  hw: Record<number, number>;
}

/* Ordered slots inside Panel 1 Bento Grid across the 11 non-video works (9 per set, 2 balanced batches) */
const BENTO_BATCH_IDS: readonly (readonly [string, string, string, string, string, string, string, string, string])[] = [
  ['01', '21', '23', '17', '18', '12', '09', '11', '24'],
  ['20', '10', '23', '01', '18', '17', '09', '21', '12'],
];

const BENTO_AREAS = [
  'fashion',
  'accent',
  'banking',
  'digital',
  'city',
  'music',
  'ecommerce',
  'audio',
  'skyline',
] as const;

const Z_PLANE_LIFT = 240;

const SLOT_BY_OFFSET: Record<
  number,
  { scale: number; y: number; z: number; ry: number; rx: number; rz: number; opacity: number; zIndex: number }
> = {
  [-2]: { scale: 0.68, y: -0.05, z: -140, ry: 12.5, rx: -0.8, rz: -1.8, opacity: 0.88, zIndex: 2 },
  [-1]: { scale: 0.80, y: 0.005, z: -58, ry: 7.5, rx: 0.2, rz: -0.9, opacity: 0.96, zIndex: 4 },
  0: { scale: 1.12, y: -0.025, z: 32, ry: 0.0, rx: 0.0, rz: 0.0, opacity: 1.0, zIndex: 7 },
  1: { scale: 0.80, y: 0.005, z: -58, ry: -7.5, rx: 0.2, rz: 0.9, opacity: 0.96, zIndex: 5 },
  2: { scale: 0.68, y: -0.05, z: -140, ry: -12.5, rx: -0.8, rz: 1.8, opacity: 0.88, zIndex: 3 },
  3: { scale: 0.56, y: -0.10, z: -210, ry: -15.0, rx: -1.5, rz: 2.3, opacity: 0.78, zIndex: 1 },
};

const REFERENCE_CURVE_SLOTS = [-2, -1, 0, 1, 2, 3].map((k) => SLOT_BY_OFFSET[k]);
const MOBILE_CURVE_OFFSETS = [-1, 0, 1] as const;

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

interface MovingArchiveShowcaseProps {
  onSelectProject: (project: Project) => void;
  onOpenVault?: () => void;
}

export default function MovingArchiveShowcase({
  onSelectProject,
  onOpenVault,
}: MovingArchiveShowcaseProps) {
  const { lang, t, catLabel, shortCatLabel, localizeProject } = useLanguage();
  const { navigate } = useCurtain();
  const location = useLocation();
  const isPtRoute = location.pathname === '/pt' || location.pathname.startsWith('/pt/');
  const videosPath = isPtRoute ? '/pt/videos' : '/videos';
  const uid = useId().replace(/:/g, '');
  const showcaseRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const metricsRef = useRef<StageMetrics | null>(null);

  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [bentoBatchIdx, setBentoBatchIdx] = useState(0);
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );
  const [catWindowStart, setCatWindowStart] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const maxCatWindowStart = Math.max(0, WORK_CATEGORIES.length - 3);
  const visibleCategories = useMemo(() => {
    if (!isMobileViewport) return WORK_CATEGORIES;
    return WORK_CATEGORIES.slice(catWindowStart, catWindowStart + 3);
  }, [isMobileViewport, catWindowStart]);

  const projectsById = useMemo(() => new Map(WORKS_PROJECTS.map((p) => [p.id, p])), []);

  const orderedAll = useMemo<Project[]>(() => {
    const leadIds = BENTO_BATCH_IDS[0];
    const lead = leadIds.map((id) => projectsById.get(id)).filter((p): p is Project => Boolean(p));
    const leadSet = new Set(lead.map((p) => p.id));
    return [...lead, ...WORKS_PROJECTS.filter((p) => !leadSet.has(p.id))];
  }, [projectsById]);

  const categoryCounts = useMemo<Partial<Record<WorkCategory, number>>>(() => {
    const counts: Partial<Record<WorkCategory, number>> = { All: WORKS_PROJECTS.length };
    WORK_CATEGORIES.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = WORKS_PROJECTS.filter((p) => p.category === cat).length;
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

  const bentoProjects = useMemo(() => {
    const ids = BENTO_BATCH_IDS[bentoBatchIdx % BENTO_BATCH_IDS.length];
    return ids.map((id, slotIdx) => projectsById.get(id) ?? orderedAll[slotIdx % orderedAll.length]);
  }, [bentoBatchIdx, projectsById, orderedAll]);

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

  const handleCategoryChange = (cat: WorkCategory) => {
    clearTimersAndDrag();
    setActiveCategory(cat);
    const catIdx = WORK_CATEGORIES.indexOf(cat);
    if (catIdx >= 0) {
      setCatWindowStart((prev) => {
        if (catIdx < prev) return catIdx;
        if (catIdx > prev + 2) return Math.min(maxCatWindowStart, catIdx - 2);
        return prev;
      });
    }
    const nextList = cat === 'All' ? orderedAll : orderedAll.filter((p) => p.category === cat);
    const nextLen = nextList.length;
    setActiveIndex(nextLen >= 5 ? 2 : nextLen >= 3 ? 1 : 0);
  };

  const shiftCategoryWindow = (delta: number) => {
    setCatWindowStart((prev) => {
      if (maxCatWindowStart === 0) return 0;
      return mod(prev + delta, maxCatWindowStart + 1);
    });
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

  const layoutCards = useCallback((forceMeasure = false) => {
    const stage = stageRef.current;
    if (!stage || isAllView || count === 0) return;

    /* Batch all DOM reads into metricsRef before any style writes */
    let metrics = metricsRef.current;
    if (forceMeasure || !metrics) {
      const showcase = showcaseRef.current;
      const rootSt = showcase ? getComputedStyle(showcase) : getComputedStyle(stage);
      const stageSt = getComputedStyle(stage);
      const rect = stage.getBoundingClientRect();
      const isMobileStage = rect.width < 640;

      const availW = Math.max(
        260,
        rect.width - (parseFloat(stageSt.paddingLeft) || 12) - (parseFloat(stageSt.paddingRight) || 12)
      );
      const availH = Math.max(
        240,
        rect.height - (parseFloat(stageSt.paddingTop) || 12) - (parseFloat(stageSt.paddingBottom) || 12)
      );
      const P =
        parseFloat(stageSt.perspective) ||
        Math.min(2200, Math.max(1560, window.innerWidth * 1.05 + Z_PLANE_LIFT));
      const baseP = Math.max(800, P - Z_PLANE_LIFT);
      const aspect = parseFloat(rootSt.getPropertyValue('--ma-aspect')) || 0.75;
      const baseGap =
        parseFloat(rootSt.getPropertyValue('--ma-gap')) ||
        Math.min(12, Math.max(7, window.innerWidth * 0.007));
      const curveLift = parseFloat(rootSt.getPropertyValue('--ma-curve-lift')) || 0.9;
      const curveBiasY = parseFloat(rootSt.getPropertyValue('--ma-curve-bias-y')) || 0.025;

      const activeSlots = isMobileStage
        ? MOBILE_CURVE_OFFSETS.map((k) => SLOT_BY_OFFSET[k])
        : REFERENCE_CURVE_SLOTS;

      let totalGapW = 0;
      for (let i = 0; i < activeSlots.length - 1; i++) {
        totalGapW += baseGap * 0.5 * (activeSlots[i].scale + activeSlots[i + 1].scale);
      }

      let unitSum = 0;
      for (let i = 0; i < activeSlots.length; i++) {
        unitSum += projectedHalfWidth(1, 1 / aspect, activeSlots[i], baseP) * 2;
      }

      const maxCardW = isMobileStage ? 276 : 340;
      const cardW = isMobileStage
        ? Math.max(216, Math.min(availW * 0.64, (availH / 1.18) * aspect, maxCardW))
        : Math.max(
            148,
            Math.min((availW - totalGapW) / unitSum, (availH / 1.24) * aspect, maxCardW)
          );
      const cardH = cardW / aspect;

      const hw: Record<number, number> = {};
      [-2, -1, 0, 1, 2, 3].forEach((off) => {
        hw[off] = projectedHalfWidth(cardW, cardH, SLOT_BY_OFFSET[off], baseP);
      });
      const gapStep = (a: number, b: number) =>
        baseGap * 0.5 * (SLOT_BY_OFFSET[a].scale + SLOT_BY_OFFSET[b].scale);

      const posX: Record<number, number> = { 0: 0 };
      if (isMobileStage) {
        const mobileSideX = Math.max(cardW * 0.56, availW * 0.34);
        posX[1] = mobileSideX;
        posX[-1] = -mobileSideX;
        posX[2] = mobileSideX * 1.65;
        posX[-2] = -mobileSideX * 1.65;
        posX[3] = mobileSideX * 2.1;
      } else {
        posX[1] = posX[0] + hw[0] + gapStep(0, 1) + hw[1];
        posX[2] = posX[1] + hw[1] + gapStep(1, 2) + hw[2];
        posX[3] = posX[2] + hw[2] + gapStep(2, 3) + hw[3];
        posX[-1] = posX[0] - (hw[0] + gapStep(-1, 0) + hw[-1]);
        posX[-2] = posX[-1] - (hw[-1] + gapStep(-2, -1) + hw[-2]);
      }

      metrics = { availW, isMobileStage, P, cardW, cardH, curveLift, curveBiasY, posX, hw };
      metricsRef.current = metrics;

      stage.style.setProperty('--ma-card-w', `${cardW.toFixed(2)}px`);
      stage.style.setProperty('--ma-card-h', `${cardH.toFixed(2)}px`);
    }

    const { availW, isMobileStage, P, cardH, curveLift, curveBiasY, posX, hw } = metrics;

    let centerShiftX = 0;
    if (!isMobileStage && count >= 6) {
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
      const hiddenOnMobile = isMobileStage && Math.abs(offset) > 1;
      const slot = hiddenOnMobile ? undefined : SLOT_BY_OFFSET[offset];
      if (!slot) {
        const dir = offset > 0 ? 1 : -1;
        el.dataset.hidden = 'true';
        el.style.setProperty('--tx', `${(dir * availW * 0.42).toFixed(2)}px`);
        el.style.setProperty('--ty', `${(0.06 * cardH).toFixed(2)}px`);
        el.style.setProperty('--tz', '0px');
        el.style.setProperty('--ry', `${dir * -16}deg`);
        el.style.setProperty('--rx', '-2deg');
        el.style.setProperty('--rz', `${dir * 2.5}deg`);
        el.style.setProperty('--scale', '0.45');
        el.style.setProperty('--opacity', '0');
        el.style.setProperty('--z-index', '0');
        continue;
      }

      if (el.dataset.hidden) delete el.dataset.hidden;
      const liftedZ = slot.z + Z_PLANE_LIFT;
      const invP = (P - liftedZ) / P;
      el.style.setProperty('--tx', `${((posX[offset] + centerShiftX) * invP).toFixed(2)}px`);
      el.style.setProperty('--ty', `${((slot.y * curveLift + curveBiasY) * cardH * invP).toFixed(2)}px`);
      el.style.setProperty('--tz', `${liftedZ}px`);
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
    layoutCards(false);
  }, [featured.length, layoutCards]);

  useEffect(() => {
    if (isAllView) {
      metricsRef.current = null;
      return;
    }
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return;
    let rafId = 0;
    const observer = new ResizeObserver(() => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        layoutCards(true);
      });
    });
    observer.observe(stage);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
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
    if (!d.moved && Math.hypot(dx, dy) >= 18) {
      if (Math.abs(dx) >= Math.abs(dy) * 0.8) {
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

  const renderBentoCard = (rawProject: Project, area: (typeof BENTO_AREAS)[number]) => {
    const project = localizeProject(rawProject);
    const isVideo = Boolean(rawProject.videoUrl);
    const showOverlay = area !== 'accent';
    const isCompactMeta = area === 'audio' || area === 'skyline';
    const isAboveFold =
      area === 'fashion' || area === 'accent' || area === 'banking' || area === 'digital';

    return (
      <button
        key={`${bentoBatchIdx}-${area}-${rawProject.id}`}
        type="button"
        className={`ma-bento-card ma-bento-card--${area}`}
        aria-label={t(
          `Open ${project.title} case study`,
          `Abrir estudo de caso ${project.title}`
        )}
        onClick={() => onSelectProject(rawProject)}
      >
        <img
          src={optimizeCloudinaryUrl(project.image, area === 'fashion' || area === 'music' ? 1100 : 850)}
          alt={`${project.title} — ${catLabel(rawProject.category)}`}
          loading={isAboveFold ? 'eager' : 'lazy'}
          decoding="async"
        />
        <div className="ma-bento-vignette" aria-hidden="true" />
        {showOverlay && (
          <div className={`ma-bento-overlay${isCompactMeta ? ' ma-bento-overlay--end' : ''}`}>
            {!isCompactMeta && (
              <div className="ma-bento-meta">
                <h2>{project.title}</h2>
                <span>{catLabel(rawProject.category)}</span>
              </div>
            )}
            {area === 'fashion' ? (
              <span className="ma-bento-circle ma-bento-circle--lg" aria-hidden="true">
                {isVideo ? (
                  <Play size={14} fill="currentColor" strokeWidth={0} />
                ) : (
                  <ArrowRight size={15} strokeWidth={1.9} />
                )}
              </span>
            ) : area === 'skyline' ? (
              <span className="ma-bento-circle ma-bento-circle--lg" aria-hidden="true">
                {isVideo ? (
                  <Play size={14} fill="currentColor" strokeWidth={0} />
                ) : (
                  <ArrowRight size={15} strokeWidth={1.9} />
                )}
              </span>
            ) : area === 'audio' ? (
              <span className="ma-bento-circle ma-bento-circle--sm" aria-hidden="true">
                <ArrowRight size={13} strokeWidth={2} />
              </span>
            ) : area === 'digital' || area === 'city' ? (
              <span className="ma-bento-circle ma-bento-circle--ghost" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.9} />
              </span>
            ) : area === 'ecommerce' ? null : (
              <span className="ma-bento-circle" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={1.9} />
              </span>
            )}
          </div>
        )}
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
      <ArchLinesBackdrop uid={uid} />

      {/* Centerpiece Hero */}
      <header className="ma-hero">
        <h1 className="ma-hero__headline">
          {lang === 'pt' ? (
            <>
              Projetos reais,{' '}
              <span className="razlo-hero-bubble">
                <em className="ma-hero__italic">impacto real.</em>
              </span>
            </>
          ) : (
            <>
              Real projects,{' '}
              <span className="razlo-hero-bubble">
                <em className="ma-hero__italic">real impact.</em>
              </span>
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
          {isMobileViewport && (
            <button
              type="button"
              className="ma-filter-arrow"
              aria-label={t('Previous categories', 'Categorias anteriores')}
              onClick={() => shiftCategoryWindow(-1)}
            >
              <ChevronLeft size={14} strokeWidth={2.2} />
            </button>
          )}
          {visibleCategories.map((category) => {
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
          {isMobileViewport && (
            <button
              type="button"
              className="ma-filter-arrow"
              aria-label={t('Next categories', 'Próximas categorias')}
              onClick={() => shiftCategoryWindow(1)}
            >
              <ChevronRight size={14} strokeWidth={2.2} />
            </button>
          )}
        </div>
      </nav>

      {/* "All" View: Panel 1 Asymmetric 5x6 Bento Grid */}
      {isAllView ? (
        <div
          className="ma-bento-wrap"
          role="region"
          aria-label={t('Portfolio bento showcase', 'Mostruário de projetos em grelha bento')}
        >
          <div className="ma-bento-grid">
            {bentoProjects.slice(0, 4).map((proj, i) => renderBentoCard(proj, BENTO_AREAS[i]))}

            {/* Col 3 Top: Signature Marble Amber Sphere + Beveled Razlo Monogram Card linking to /videos */}
            <button
              type="button"
              className="ma-bento-card ma-bento-card--razlo"
              aria-label={t('Explore Videos & Reels', 'Explorar Vídeos e Reels')}
              onClick={() => navigate(videosPath)}
            >
              <BentoMarbleMonogram uid={uid} />
              <div className="ma-bento-overlay">
                <div className="ma-bento-meta">
                  <h2>{t('Films & Reels', 'Vídeos & Reels')}</h2>
                  <span>{t('See videos →', 'Ver vídeos →')}</span>
                </div>
              </div>
            </button>

            {/* Col 3 Middle: Studio Badge Tile cycling through both curated works batches */}
            <button
              type="button"
              className="ma-bento-card ma-bento-card--badge"
              aria-label={t('See next curated set of projects', 'Ver próximo conjunto de projetos')}
              onClick={() => setBentoBatchIdx((i) => (i + 1) % BENTO_BATCH_IDS.length)}
            >
              <img
                src="/projects/covers/rafael-founder.webp"
                alt="Rafael Bulezi"
                className="ma-bento-badge-avatar"
                loading="lazy"
                decoding="async"
              />
              <span className="ma-bento-badge-arrow" aria-hidden="true">
                <ArrowRight size={14} strokeWidth={2} />
              </span>
            </button>

            {bentoProjects.slice(4, 9).map((proj, i) => renderBentoCard(proj, BENTO_AREAS[i + 4]))}
          </div>

          <div className="ma-bento-pager" role="group" aria-label={t('Switch project set', 'Trocar coleção')}>
            <button
              type="button"
              className="razlo-glass-control ma-bento-pager-btn"
              onClick={() =>
                setBentoBatchIdx((i) => (i - 1 + BENTO_BATCH_IDS.length) % BENTO_BATCH_IDS.length)
              }
              aria-label={t('Previous project set', 'Conjunto anterior')}
            >
              <span><ChevronLeft size={16} strokeWidth={2} /></span>
            </button>
            <span className="ma-bento-pager-count">
              {String(bentoBatchIdx + 1).padStart(2, '0')} / {String(BENTO_BATCH_IDS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="razlo-glass-control ma-bento-pager-btn"
              onClick={() => setBentoBatchIdx((i) => (i + 1) % BENTO_BATCH_IDS.length)}
              aria-label={t('Next project set', 'Próximo conjunto')}
            >
              <span><ChevronRight size={16} strokeWidth={2} /></span>
            </button>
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
          onPointerCancel={handleStagePointerLeave}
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
            const signedOffset = getSignedOffset(idx, activeIndex, count);
            const isVisibleCard = Math.abs(signedOffset) <= (isMobileViewport ? 1 : 2);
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
                      alt=""
                      aria-hidden="true"
                      className="ma-card__bg"
                      loading={isVisibleCard ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <img
                      src={optimizeCloudinaryUrl(project.image, 900)}
                      alt={`${project.title} — ${catLabel(rawProject.category)}`}
                      className="ma-card__fg"
                      width={540}
                      height={720}
                      loading={isVisibleCard ? 'eager' : 'lazy'}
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
