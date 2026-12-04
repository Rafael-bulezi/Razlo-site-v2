import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PROJECTS } from '../../data/projects';
import { optimizeCloudinaryUrl } from '../../lib/utils';
import { Category, Project } from '../../types/project';
import CategoryDial from './CategoryDial';
import './MovingArchiveShowcase.css';

/* Flagship lead order when All is selected so unified porcelain/copper covers frame center */
const ALL_LEAD_IDS = ['01', '23', '18', '24', '19', '17', '15', '03'] as const;

const SLOT_BY_OFFSET: Record<
  number,
  { scale: number; y: number; z: number; ry: number; rx: number; rz: number; opacity: number; zIndex: number }
> = {
  [-2]: { scale: 0.68, y: -0.05, z: -140, ry: 12.5, rx: -0.8, rz: -1.8, opacity: 0.86, zIndex: 2 },
  [-1]: { scale: 0.80, y: 0.005, z: -58, ry: 7.5, rx: 0.2, rz: -0.9, opacity: 0.95, zIndex: 4 },
  0: { scale: 1.12, y: -0.025, z: 32, ry: 0.0, rx: 0.0, rz: 0.0, opacity: 1.00, zIndex: 7 },
  1: { scale: 0.80, y: 0.005, z: -58, ry: -7.5, rx: 0.2, rz: 0.9, opacity: 0.95, zIndex: 5 },
  2: { scale: 0.68, y: -0.05, z: -140, ry: -12.5, rx: -0.8, rz: 1.8, opacity: 0.86, zIndex: 3 },
  3: { scale: 0.56, y: -0.10, z: -210, ry: -15.0, rx: -1.5, rz: 2.3, opacity: 0.76, zIndex: 1 },
};

const REFERENCE_CURVE_SLOTS = [-2, -1, 0, 1, 2, 3].map((k) => SLOT_BY_OFFSET[k]);

const SHORT_CATEGORY: Record<string, string> = {
  Websites: 'SITE',
  Videos: 'VIDEO',
  'Web Apps': 'WEB APP',
  Design: 'DESIGN',
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

function getSignedOffset(cardIdx: number, activeIdx: number, total: number): number {
  if (total <= 1) return 0;
  let d = mod(cardIdx - activeIdx, total);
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
  const uid = useId().replace(/:/g, '');
  const showcaseRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeCategory, setActiveCategory] = useState<Category>('All');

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

  const count = featured.length;
  const [activeIndex, setActiveIndex] = useState(2);
  const [isDragging, setIsDragging] = useState(false);

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    const nextList = cat === 'All' ? orderedAll : orderedAll.filter((p) => p.category === cat);
    const nextLen = nextList.length;
    setActiveIndex(nextLen >= 5 ? 2 : nextLen >= 3 ? 1 : 0);
  };

  const dragRef = useRef({
    active: false,
    id: -1,
    startX: 0,
    startY: 0,
    moved: false,
    cardIdx: null as number | null,
  });
  const wheelStateRef = useRef({ acc: 0, lock: 0, timer: 0 });

  const layoutCards = useCallback(() => {
    const stage = stageRef.current;
    if (!stage || count === 0) return;

    const showcase = showcaseRef.current;
    const rootSt = showcase ? getComputedStyle(showcase) : getComputedStyle(stage);
    const stageSt = getComputedStyle(stage);
    const rect = stage.getBoundingClientRect();

    const availW = Math.max(
      300,
      rect.width - (parseFloat(stageSt.paddingLeft) || 16) - (parseFloat(stageSt.paddingRight) || 16)
    );
    const availH = Math.max(
      210,
      rect.height - (parseFloat(stageSt.paddingTop) || 12) - (parseFloat(stageSt.paddingBottom) || 12)
    );
    const P =
      parseFloat(stageSt.perspective) ||
      Math.min(1960, Math.max(1320, window.innerWidth * 1.05));
    const aspect = parseFloat(rootSt.getPropertyValue('--ma-aspect')) || 0.74;
    const baseGap =
      parseFloat(rootSt.getPropertyValue('--ma-gap')) ||
      Math.min(12, Math.max(7, window.innerWidth * 0.007));
    const curveLift = parseFloat(rootSt.getPropertyValue('--ma-curve-lift')) || 0.90;
    const curveBiasY = parseFloat(rootSt.getPropertyValue('--ma-curve-bias-y')) || 0.025;

    let totalGapW = 0;
    for (let i = 0; i < REFERENCE_CURVE_SLOTS.length - 1; i++) {
      totalGapW += baseGap * 0.5 * (REFERENCE_CURVE_SLOTS[i].scale + REFERENCE_CURVE_SLOTS[i + 1].scale);
    }

    let unitSum = 0;
    for (let i = 0; i < REFERENCE_CURVE_SLOTS.length; i++) {
      unitSum += projectedHalfWidth(1, 1 / aspect, REFERENCE_CURVE_SLOTS[i], P) * 2;
    }

    const cardW = Math.min((availW - totalGapW) / unitSum, (availH / 1.32) * aspect, 360);
    const cardH = cardW / aspect;
    stage.style.setProperty('--ma-card-w', `${cardW.toFixed(2)}px`);
    stage.style.setProperty('--ma-card-h', `${cardH.toFixed(2)}px`);

    // Compute exact horizontal positions for offsets -2, -1, 0, +1, +2, +3 anchored at offset 0 -> x = 0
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
  }, [activeIndex, count]);

  useEffect(() => {
    layoutCards();
  }, [layoutCards]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => layoutCards());
    observer.observe(stage);
    return () => observer.disconnect();
  }, [layoutCards]);

  const focusProject = (idx: number) => setActiveIndex(mod(idx, count));
  const stepProject = (dir: number) => focusProject(activeIndex + dir);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.ma-pagination, .ma-topbar, .ma-vault-easter-egg, .cd-dock')) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>('.ma-card');
    dragRef.current = {
      active: true,
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      cardIdx: card ? Number(card.dataset.index) : null,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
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

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    const { moved, cardIdx } = d;
    d.active = false;
    setIsDragging(false);

    if (moved) {
      if (Math.abs(dx) >= 38) stepProject(dx < 0 ? 1 : -1);
      return;
    }
    if (cardIdx !== null && e.type === 'pointerup') {
      if (cardIdx === activeIndex) {
        const chosen = featured[activeIndex];
        if (chosen) onSelectProject(chosen);
      } else {
        focusProject(cardIdx);
      }
    }
  };

  /* Strictly horizontal wheel triggers rotation so vertical page scroll reaches the archive grid */
  const handleWheel = (e: React.WheelEvent<HTMLElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    const now = performance.now();
    const scale = e.deltaMode === 1 ? 16 : 1;
    window.clearTimeout(wheelStateRef.current.timer);
    wheelStateRef.current.timer = window.setTimeout(() => {
      wheelStateRef.current.acc = 0;
    }, 160);
    if (now < wheelStateRef.current.lock) return;
    wheelStateRef.current.acc += e.deltaX * scale;
    if (Math.abs(wheelStateRef.current.acc) >= 40) {
      stepProject(wheelStateRef.current.acc > 0 ? 1 : -1);
      wheelStateRef.current.acc = 0;
      wheelStateRef.current.lock = now + 360;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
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

  const trClip = `ma-tr-clip-${uid}`;
  const trGlass = `ma-tr-glass-${uid}`;
  const trMolten = `ma-tr-molten-${uid}`;
  const trFresnel = `ma-tr-fresnel-${uid}`;
  const trRim = `ma-tr-rim-${uid}`;

  const blClip = `ma-bl-clip-${uid}`;
  const blMetal = `ma-bl-metal-${uid}`;
  const blSheen = `ma-bl-sheen-${uid}`;
  const blRim = `ma-bl-rim-${uid}`;

  const brClip = `ma-br-clip-${uid}`;
  const brBubble = `ma-br-bubble-${uid}`;
  const brRim = `ma-br-rim-${uid}`;

  const rbRear = `ma-rb-rear-${uid}`;
  const rbFront = `ma-rb-front-${uid}`;
  const rbCop = `ma-rb-cop-${uid}`;
  const rbMen = `ma-rb-men-${uid}`;
  const rbSh = `ma-rb-sh-${uid}`;

  const wireBack = `ma-wire-back-${uid}`;
  const wireL = `ma-wire-l-${uid}`;
  const wireR = `ma-wire-r-${uid}`;
  const beadBody = `ma-bead-body-${uid}`;
  const beadSh = `ma-bead-sh-${uid}`;

  return (
    <section
      ref={showcaseRef}
      className="ma-showcase"
      data-dragging={isDragging ? 'true' : undefined}
      tabIndex={0}
      aria-label="Razlo Digital — A moving archive."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
    >
      <div className="ma-floor-pool" aria-hidden="true" />

      {/* Three clipped studio-rendered corner 3D vector spheres */}
      <svg className="ma-sphere ma-sphere--tr" viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <defs>
          <clipPath id={trClip}>
            <circle cx="130" cy="130" r="104" />
          </clipPath>
          <radialGradient id={trGlass} cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFDFB" stopOpacity="0.72" />
            <stop offset="52%" stopColor="#F7E4D4" stopOpacity="0.28" />
            <stop offset="82%" stopColor="#C9744B" stopOpacity="0.34" />
            <stop offset="94%" stopColor="#8C391D" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#4F1A0A" stopOpacity="0.78" />
          </radialGradient>
          <radialGradient id={trMolten} cx="34%" cy="34%" r="66%">
            <stop offset="0%" stopColor="#FFE2C8" />
            <stop offset="28%" stopColor="#E78B56" />
            <stop offset="62%" stopColor="#A84320" />
            <stop offset="100%" stopColor="#2E0C05" />
          </radialGradient>
          <radialGradient id={trFresnel} cx="50%" cy="50%" r="50%">
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="93%" stopColor="#E89262" stopOpacity="0.45" />
            <stop offset="98%" stopColor="#FFF0E3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A84824" stopOpacity="0.9" />
          </radialGradient>
          <linearGradient id={trRim} x1="18%" y1="12%" x2="84%" y2="88%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="42%" stopColor="#E69265" stopOpacity="0.85" />
            <stop offset="76%" stopColor="#7D3017" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F7C7A8" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${trClip})`}>
          <circle cx="130" cy="130" r="104" fill={`url(#${trGlass})`} />
          <path
            d="M52,158 C66,94 128,62 194,78 C222,85 236,120 226,162 C214,208 162,232 108,224 C66,218 44,192 52,158 Z"
            fill={`url(#${trMolten})`}
            opacity="0.62"
          />
          <path
            d="M98,218 C144,228 194,204 214,162 C194,194 148,212 98,218 Z"
            fill="#FFF3E6"
            opacity="0.72"
          />
          <circle cx="130" cy="130" r="104" fill={`url(#${trFresnel})`} />
          <path
            d="M74,66 C94,48 124,42 146,48 C140,62 114,74 86,88 C74,94 64,76 74,66 Z"
            fill="#FFFFFF"
            opacity="0.94"
          />
        </g>
        <circle cx="130" cy="130" r="103.4" stroke={`url(#${trRim})`} strokeWidth="1.2" />
      </svg>

      <svg className="ma-sphere ma-sphere--bl" viewBox="0 0 280 280" fill="none" aria-hidden="true">
        <defs>
          <clipPath id={blClip}>
            <circle cx="140" cy="140" r="114" />
          </clipPath>
          <radialGradient id={blMetal} cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFE8DC" />
            <stop offset="22%" stopColor="#EBA88E" />
            <stop offset="52%" stopColor="#C47456" />
            <stop offset="82%" stopColor="#7B3924" />
            <stop offset="100%" stopColor="#4D1E12" />
          </radialGradient>
          <linearGradient id={blSheen} x1="15%" y1="12%" x2="78%" y2="76%">
            <stop offset="0%" stopColor="#FFF5EE" stopOpacity="0.62" />
            <stop offset="45%" stopColor="#F0AE93" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#3F160D" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={blRim} x1="20%" y1="10%" x2="82%" y2="90%">
            <stop offset="0%" stopColor="#FFF2EA" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#C97053" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#F4CCB7" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${blClip})`}>
          <circle cx="140" cy="140" r="114" fill={`url(#${blMetal})`} />
          <ellipse cx="106" cy="98" rx="74" ry="52" transform="rotate(-28 106 98)" fill={`url(#${blSheen})`} />
          <path d="M98,238 C162,254 226,216 244,156 C220,204 164,234 98,238 Z" fill="#F5DAC8" opacity="0.56" />
          <path d="M84,74 C104,58 130,52 148,58 C136,72 114,84 92,94 C80,98 74,82 84,74 Z" fill="#FFF8F3" opacity="0.78" />
        </g>
        <circle cx="140" cy="140" r="113.4" stroke={`url(#${blRim})`} strokeWidth="1.2" />
      </svg>

      <svg className="ma-sphere ma-sphere--br" viewBox="0 0 220 220" fill="none" aria-hidden="true">
        <defs>
          <clipPath id={brClip}>
            <circle cx="110" cy="110" r="88" />
          </clipPath>
          <radialGradient id={brBubble} cx="46%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="68%" stopColor="#F5E9DE" stopOpacity="0.04" />
            <stop offset="84%" stopColor="#E69A72" stopOpacity="0.22" />
            <stop offset="93%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="98%" stopColor="#C86D44" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#7E351B" stopOpacity="0.82" />
          </radialGradient>
          <linearGradient id={brRim} x1="14%" y1="12%" x2="86%" y2="88%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="38%" stopColor="#E79B74" stopOpacity="0.88" />
            <stop offset="72%" stopColor="#9C4727" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#FFF5EC" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${brClip})`}>
          <circle cx="110" cy="110" r="88" fill={`url(#${brBubble})`} />
          <path d="M40,86 A74,74 0 0 1 124,36" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          <path d="M180,126 A74,74 0 0 1 102,184" stroke="#E0885D" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M62,56 C76,44 96,38 112,42 C104,50 86,58 70,68 C62,72 56,62 62,56 Z" fill="#FFFFFF" opacity="0.96" />
        </g>
        <circle cx="110" cy="110" r="87.4" stroke={`url(#${brRim})`} strokeWidth="1.2" />
      </svg>

      {/* Invisible Easter-Egg Trigger inside the bottom-right crystal bubble */}
      {onOpenVault && (
        <button
          type="button"
          className="ma-vault-easter-egg"
          aria-label="Open studio covers and posters vault"
          onClick={onOpenVault}
        />
      )}

      {/* Optical Blown-Glass Ribbon (pure crisp SVG without heavy fullscreen filter buffers) */}
      <div className="ma-ribbon-stage" aria-hidden="true">
        <svg className="ma-ribbon-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <linearGradient id={rbRear} x1="1080" y1="580" x2="1475" y2="165" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D79156" stopOpacity="0.16" />
              <stop offset="32%" stopColor="#FFFDF9" stopOpacity="0.22" />
              <stop offset="84%" stopColor="#C67438" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#A85A26" stopOpacity="0.10" />
            </linearGradient>
            <linearGradient id={rbFront} x1="-40" y1="450" x2="1640" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E5A872" stopOpacity="0.16" />
              <stop offset="22%" stopColor="#FFF9F0" stopOpacity="0.24" />
              <stop offset="68%" stopColor="#FFFDF9" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#B96830" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id={rbCop} x1="0" y1="520" x2="1620" y2="340" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B86228" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#A8511E" stopOpacity="0.60" />
              <stop offset="100%" stopColor="#9E4B1B" stopOpacity="0.20" />
            </linearGradient>
            <linearGradient id={rbMen} x1="20" y1="610" x2="1580" y2="390" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6A15C" stopOpacity="0.22" />
              <stop offset="28%" stopColor="#F8CF8E" stopOpacity="0.76" />
              <stop offset="52%" stopColor="#FFF8E8" stopOpacity="0.94" />
              <stop offset="78%" stopColor="#F4BC74" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#D88844" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id={rbSh} x1="60" y1="710" x2="1500" y2="520" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B6345" stopOpacity="0" />
              <stop offset="52%" stopColor="#7B5437" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#8B6345" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M 10,584 C 195,608 320,724 560,746 C 820,770 1085,740 1315,642 C 1455,582 1545,506 1630,452"
            stroke={`url(#${rbSh})`}
            strokeWidth="22"
            strokeLinecap="round"
          />

          <path
            d="M 1185,610 C 1222,475 1318,284 1465,262 C 1546,250 1592,292 1630,328 L 1630,378 C 1585,342 1538,308 1458,314 C 1346,322 1264,478 1240,608 Z"
            fill={`url(#${rbRear})`}
          />
          <path
            className="ma-optical-stroke"
            d="M 1185,610 C 1222,475 1318,284 1465,262 C 1546,250 1592,292 1630,328"
            stroke="#FFFFFF"
            strokeOpacity="0.86"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M -60,415 C 140,425 270,565 520,602 C 780,640 1030,618 1245,522 C 1410,448 1515,342 1660,268 L 1660,348 C 1545,405 1445,500 1280,572 C 1055,668 790,696 525,672 C 265,648 135,518 -60,502 Z"
            fill={`url(#${rbFront})`}
          />
          <path
            className="ma-optical-stroke"
            d="M -60,442 C 138,454 268,590 522,624 C 784,658 1038,634 1256,538 C 1420,464 1524,362 1660,292"
            stroke={`url(#${rbCop})`}
            strokeWidth="1.4"
          />
          <path
            className="ma-optical-stroke"
            d="M -60,492 C 135,508 265,638 525,663 C 790,687 1054,660 1277,564 C 1443,492 1543,397 1660,338"
            stroke="#A55220"
            strokeOpacity="0.48"
            strokeWidth="1.25"
          />

          <path
            d="M -60,502 C 135,518 265,648 525,672 C 790,696 1055,668 1280,572 C 1445,500 1545,405 1660,348"
            stroke={`url(#${rbMen})`}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            className="ma-optical-stroke"
            d="M -60,502 C 135,518 265,648 525,672 C 790,696 1055,668 1280,572 C 1445,500 1545,405 1660,348"
            stroke="#FFFDF5"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            className="ma-optical-stroke"
            d="M -60,415 C 140,425 270,565 520,602 C 780,640 1030,618 1245,522 C 1410,448 1515,342 1660,268"
            stroke="#FFFFFF"
            strokeOpacity="0.92"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Back & Front Copper Orbital Wires + Pearls */}
      <svg className="ma-orbital-layer ma-orbital-layer--back" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={wireBack} gradientUnits="userSpaceOnUse" x1="108" y1="456" x2="360" y2="482">
            <stop offset="0%" stopColor="#D97B3E" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#4F1D0A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M 108 456 C 178 486, 256 494, 360 472" fill="none" stroke={`url(#${wireBack})`} strokeWidth="1" strokeLinecap="round" />
      </svg>

      <svg className="ma-orbital-layer ma-orbital-layer--front" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={wireL} gradientUnits="userSpaceOnUse" x1="-15" y1="265" x2="108" y2="456">
            <stop offset="0%" stopColor="#943406" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#C96424" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#F2B47A" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={wireR} gradientUnits="userSpaceOnUse" x1="1352" y1="564" x2="1455" y2="498">
            <stop offset="0%" stopColor="#F2B47A" stopOpacity="1" />
            <stop offset="60%" stopColor="#C96424" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#7A3214" stopOpacity="0.22" />
          </linearGradient>
          <radialGradient id={beadBody} cx="44%" cy="42%" r="62%" fx="31%" fy="25%">
            <stop offset="0%" stopColor="#FFF4E4" />
            <stop offset="18%" stopColor="#F2A866" />
            <stop offset="46%" stopColor="#C4652B" />
            <stop offset="76%" stopColor="#6B2A10" />
            <stop offset="100%" stopColor="#8C421C" />
          </radialGradient>
          <radialGradient id={beadSh} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#260A03" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#3B1306" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M -15 265 C 48 308, 88 378, 108 456" fill="none" stroke={`url(#${wireL})`} strokeWidth="1.25" strokeLinecap="round" />
        <path d="M -15 412 C 34 426, 74 442, 108 456" fill="none" stroke={`url(#${wireL})`} strokeWidth="1" strokeOpacity="0.72" strokeLinecap="round" />
        <g className="ma-copper-bead">
          <ellipse cx="110" cy="464" rx="11" ry="3.8" fill={`url(#${beadSh})`} />
          <circle cx="108" cy="456" r="12" fill={`url(#${beadBody})`} stroke="#FFEAD0" strokeOpacity="0.65" strokeWidth="0.65" />
          <ellipse cx="103.8" cy="451.6" rx="4.2" ry="2.3" transform="rotate(-36 103.8 451.6)" fill="#FFFFFF" opacity="0.95" />
        </g>
        <path d="M 1352 564 C 1388 544, 1422 518, 1455 498" fill="none" stroke={`url(#${wireR})`} strokeWidth="1.15" strokeLinecap="round" />
        <g className="ma-copper-bead ma-copper-bead--md">
          <ellipse cx="1353.5" cy="570" rx="8" ry="2.6" fill={`url(#${beadSh})`} />
          <circle cx="1352" cy="564" r="8.5" fill={`url(#${beadBody})`} stroke="#FFEAD0" strokeOpacity="0.65" strokeWidth="0.55" />
          <ellipse cx="1349" cy="560.9" rx="2.9" ry="1.6" transform="rotate(-36 1349 560.9)" fill="#FFFFFF" opacity="0.95" />
        </g>
      </svg>

      {/* Top Bar: centered cut-crystal pill */}
      <div className="ma-topbar">
        <div className="ma-pill">
          <span className="ma-pill__pearl" aria-hidden="true" />
          <span className="ma-pill__label">
            <span className="ma-pill__brand">RAZLO</span>
            <span className="ma-pill__meta">
              <span className="ma-pill__sep" aria-hidden="true">·</span>
              DIGITAL
              <span className="ma-pill__slash" aria-hidden="true">/</span>
              WORKS
            </span>
          </span>
        </div>
      </div>

      {/* Centerpiece Hero */}
      <header className="ma-hero">
        <h1 className="ma-hero__headline">
          A <em className="ma-hero__italic">moving</em> archive.
        </h1>
        <span className="ma-hero__rule" aria-hidden="true" />
        <p className="ma-hero__tagline">REAL PROJECTS. A BRIGHTER TOMORROW.</p>
      </header>

      {/* 6-Card 3D Optical-Glass Cascade */}
      <div
        ref={(el) => {
          stageRef.current = el;
        }}
        className="ma-stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured works"
      >
        {featured.map((project, idx) => {
          const isHero = idx === activeIndex;
          const catShort = SHORT_CATEGORY[project.category] ?? project.category.toUpperCase();
          return (
            <button
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              className="ma-card"
              data-index={idx}
              data-hero={isHero ? 'true' : undefined}
              aria-current={isHero ? 'true' : undefined}
              aria-label={isHero ? `Open ${project.title} case study` : `Focus ${project.title}`}
              tabIndex={isHero ? 0 : -1}
            >
              <div className="ma-card__core">
                <div className="ma-card__media">
                  <img
                    src={optimizeCloudinaryUrl(project.image, 900)}
                    alt={`${project.title} — ${project.category}`}
                    className={project.id === '19' ? 'is-widescreen' : undefined}
                    loading={idx < 3 ? 'eager' : 'lazy'}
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
              <span className="ma-card__glass-rim" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Bottom Category Dial + Pagination */}
      <nav className="ma-pagination" aria-label="Archive project category and pagination">
        <CategoryDial
          variant="archive"
          activeCategory={activeCategory}
          onChange={handleCategoryChange}
          counts={categoryCounts}
        />

        {count <= 8 ? (
          <div className="ma-dots" role="tablist" aria-label="Select featured project">
            {featured.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Focus project ${idx + 1}: ${project.title}`}
                className={`ma-dot${idx === activeIndex ? ' is-active' : ''}`}
                onClick={() => focusProject(idx)}
              />
            ))}
          </div>
        ) : (
          <div className="ma-counter-row">
            <button
              type="button"
              className="ma-step-btn"
              aria-label="Previous project"
              onClick={() => stepProject(-1)}
            >
              <ChevronLeft size={14} strokeWidth={2} />
            </button>
            <span className="ma-counter-val">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="ma-step-btn"
              aria-label="Next project"
              onClick={() => stepProject(1)}
            >
              <ChevronRight size={14} strokeWidth={2} />
            </button>
          </div>
        )}

        <div className="ma-hint-row">
          <p className="ma-hint" aria-hidden="true">TURN DIAL OR DRAG TO EXPLORE</p>
        </div>
      </nav>
    </section>
  );
}
