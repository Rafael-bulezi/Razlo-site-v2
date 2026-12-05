import { useId, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Values.css';

interface ValuePillar {
  name: string;
  namePt: string;
  lead: string;
  pill: string;
  tail: string;
  leadPt: string;
  pillPt: string;
  tailPtLine1: string;
  tailPtLine2?: string;
  breakBeforeTail?: boolean;
}

const PILLARS: ValuePillar[] = [
  {
    name: 'Craft',
    namePt: 'Rigor',
    lead: 'We obsess over',
    pill: 'craft',
    tail: 'in every detail.',
    leadPt: 'Cuidamos do',
    pillPt: 'rigor',
    tailPtLine1: 'em cada detalhe.',
  },
  {
    name: 'Care',
    namePt: 'Cuidado',
    lead: 'We build with',
    pill: 'care',
    tail: 'behind the screen.',
    leadPt: 'Criamos com',
    pillPt: 'cuidado',
    tailPtLine1: 'pelas pessoas',
    tailPtLine2: 'por trás do ecrã.',
    breakBeforeTail: true,
  },
  {
    name: 'Connection',
    namePt: 'Conexão',
    lead: 'We foster',
    pill: 'connection',
    tail: 'every touchpoint.',
    leadPt: 'Geramos',
    pillPt: 'conexão',
    tailPtLine1: 'em cada',
    tailPtLine2: 'ponto de contacto.',
    breakBeforeTail: true,
  },
];

function PillarIcon({ name }: { name: string }) {
  if (name === 'Craft') {
    return (
      <svg
        className="rv-orb__icon rv-orb__icon--craft"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden="true"
      >
        <g className="rv-icon-motion rv-icon-motion--craft">
          <path d="M12.5 25.5L9.5 17.5C11.4 13.6 15.2 9.2 18 4.5C20.8 9.2 24.6 13.6 26.5 17.5L23.5 25.5" />
          <line className="rv-craft-slit" x1="18" y1="6.4" x2="18" y2="15.3" strokeWidth="1.65" />
          <circle className="rv-craft-eye" cx="18" cy="17.5" r="2.1" />
          <rect x="11.5" y="25.5" width="13" height="5" rx="1.5" />
        </g>
      </svg>
    );
  }
  if (name === 'Care') {
    return (
      <svg
        className="rv-orb__icon rv-orb__icon--care"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden="true"
      >
        <g className="rv-icon-motion rv-icon-motion--care">
          <path d="M18 29.5C17.4 29 6 21.4 6 13.4C6 9 9.4 6.2 13.2 6.2C15.5 6.2 17.1 7.4 18 9.2C18.9 7.4 20.5 6.2 22.8 6.2C26.6 6.2 30 9 30 13.4C30 21.4 18.6 29 18 29.5Z" />
        </g>
      </svg>
    );
  }
  return (
    <svg
      className="rv-orb__icon rv-orb__icon--connection"
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      aria-hidden="true"
    >
      <g className="rv-icon-motion rv-icon-motion--connection">
        <line x1="18" y1="15.8" x2="18" y2="10.1" />
        <line x1="20.66" y1="17.73" x2="26.08" y2="15.97" />
        <line x1="19.65" y1="20.87" x2="23" y2="25.48" />
        <line x1="16.35" y1="20.87" x2="13" y2="25.48" />
        <line x1="15.34" y1="17.73" x2="9.92" y2="15.97" />
        <circle className="rv-conn-core" cx="18" cy="18.6" r="2.8" />
        <circle className="rv-conn-node rv-conn-node--1" cx="18" cy="7.6" r="2.5" />
        <circle className="rv-conn-node rv-conn-node--2" cx="28.46" cy="15.2" r="2.5" />
        <circle className="rv-conn-node rv-conn-node--3" cx="24.47" cy="27.5" r="2.5" />
        <circle className="rv-conn-node rv-conn-node--4" cx="11.53" cy="27.5" r="2.5" />
        <circle className="rv-conn-node rv-conn-node--5" cx="7.54" cy="15.2" r="2.5" />
      </g>
    </svg>
  );
}

export default function Values() {
  const { lang, t } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const applySpotlight = (nextIdx: number, moveFocus = false) => {
    setActiveIdx(nextIdx);
    if (moveFocus && nextIdx >= 0) {
      cardRefs.current[nextIdx]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') {
      applySpotlight(-1);
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      applySpotlight((activeIdx + 1) % PILLARS.length, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      applySpotlight(activeIdx <= 0 ? PILLARS.length - 1 : activeIdx - 1, true);
    }
  };

  const nextCueIdx = activeIdx >= PILLARS.length - 1 ? -1 : activeIdx + 1;
  const cueAriaLabel =
    nextCueIdx === -1
      ? t('Show all values', 'Mostrar todos os valores')
      : t(`Spotlight ${PILLARS[nextCueIdx].name}`, `Destacar ${PILLARS[nextCueIdx].namePt}`);
  const liveStatus =
    activeIdx === -1
      ? t('Showing all three values', 'A mostrar os três valores')
      : t(`Highlighting ${PILLARS[activeIdx].name}`, `Em destaque: ${PILLARS[activeIdx].namePt}`);

  return (
    <section
      className="rv-section"
      aria-labelledby="rv-hero-heading"
      onKeyDown={handleKeyDown}
    >
      {/* Orbital Arcs & Dual 4-Point Copper Stars */}
      <svg className="rv-accent rv-star rv-star--tl" viewBox="0 0 46 54" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`rv-stl-g-${uid}`} x1="23" y1="1" x2="23" y2="53" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DF9A68" />
            <stop offset="48%" stopColor="#BF4E0C" />
            <stop offset="100%" stopColor="#DF9A68" />
          </linearGradient>
          <radialGradient id={`rv-stl-c-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6C8A2" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#BF4E0C" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#BF4E0C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M23 1 C23.1 24.2, 24.4 26.8, 45 27 C24.4 27.2, 23.1 29.8, 23 53 C22.9 29.8, 21.6 27.2, 1 27 C21.6 26.8, 22.9 24.2, 23 1 Z"
          fill={`url(#rv-stl-g-${uid})`}
        />
        <circle cx="23" cy="27" r="3.2" fill={`url(#rv-stl-c-${uid})`} />
      </svg>

      <svg className="rv-accent rv-star rv-star--mr" viewBox="0 0 38 46" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`rv-smr-g-${uid}`} x1="19" y1="1" x2="19" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DF9A68" />
            <stop offset="50%" stopColor="#BF4E0C" />
            <stop offset="100%" stopColor="#DF9A68" />
          </linearGradient>
          <radialGradient id={`rv-smr-c-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6C8A2" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#BF4E0C" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#BF4E0C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M19 1 C19.1 20.6, 20.2 22.8, 37 23 C20.2 23.2, 19.1 25.4, 19 45 C18.9 25.4, 17.8 23.2, 1 23 C17.8 22.8, 18.9 20.6, 19 1 Z"
          fill={`url(#rv-smr-g-${uid})`}
        />
        <circle cx="19" cy="23" r="2.6" fill={`url(#rv-smr-c-${uid})`} />
      </svg>

      <svg className="rv-accent rv-arc rv-arc--left" viewBox="0 0 300 400" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`rv-al-${uid}`} x1="0" y1="12" x2="276" y2="388" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BF4E0C" stopOpacity="0.88" />
            <stop offset="38%" stopColor="#CF6D2E" stopOpacity="0.68" />
            <stop offset="72%" stopColor="#DF9A68" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#DF9A68" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 12 C135 28, 255 155, 276 388"
          stroke={`url(#rv-al-${uid})`}
          strokeWidth="1.35"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg className="rv-accent rv-arc rv-arc--bl" viewBox="0 0 360 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`rv-abl-${uid}`} x1="0" y1="290" x2="310" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DF7D4C" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#E5B997" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#E5B997" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-10 300 C85 245, 165 145, 325 22"
          stroke={`url(#rv-abl-${uid})`}
          strokeWidth="1.25"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 245 C95 235, 195 268, 290 315"
          stroke="#E8CEB8"
          strokeWidth="1.05"
          strokeOpacity="0.58"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg className="rv-accent rv-star rv-star--bl" viewBox="0 0 38 46" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`rv-sbl-g-${uid}`} x1="19" y1="1" x2="19" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8A979" />
            <stop offset="50%" stopColor="#C85C28" />
            <stop offset="100%" stopColor="#E8A979" />
          </linearGradient>
          <radialGradient id={`rv-sbl-c-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6C8A2" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#C85C28" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#C85C28" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M19 1 C19.1 20.6, 20.2 22.8, 37 23 C20.2 23.2, 19.1 25.4, 19 45 C18.9 25.4, 17.8 23.2, 1 23 C17.8 22.8, 18.9 20.6, 19 1 Z"
          fill={`url(#rv-sbl-g-${uid})`}
        />
        <circle cx="19" cy="23" r="2.8" fill={`url(#rv-sbl-c-${uid})`} />
      </svg>

      <svg className="rv-accent rv-arc rv-arc--right" viewBox="0 0 340 540" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`rv-ar-${uid}`} x1="340" y1="14" x2="80" y2="532" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DF9A68" stopOpacity="0.58" />
            <stop offset="32%" stopColor="#BF4E0C" stopOpacity="0.88" />
            <stop offset="62%" stopColor="#B54406" stopOpacity="0.82" />
            <stop offset="86%" stopColor="#CF6D2E" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#DF9A68" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M340 14 C166 56, 56 172, 34 320 C16 426, 48 486, 118 532"
          stroke={`url(#rv-ar-${uid})`}
          strokeWidth="1.75"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* 5 Studio-Rendered Peripheral 3D Spheres (pure radial gradients, zero heavy SVG blurs) */}
      <div className="rv-spheres-layer" aria-hidden="true">
        {/* 1. Top-Right Crystal-Glass & Molten-Copper Sphere */}
        <div className="rv-sphere-wrap rv-sphere-wrap--tr">
          <div className="rv-sphere-inner rv-sphere-tr">
            <svg viewBox="0 0 560 560" fill="none">
              <defs>
                <clipPath id={`rv-tr-clip-${uid}`}><circle cx="280" cy="280" r="232" /></clipPath>
                <clipPath id={`rv-tr-mc-${uid}`}><path d="M 242 512 C 232 444, 266 376, 336 336 C 394 303, 456 294, 516 304 L 520 520 Z" /></clipPath>
                <radialGradient id={`rv-tr-cast-${uid}`} cx="46%" cy="54%" r="52%">
                  <stop offset="0%" stopColor="#9E6A46" stopOpacity="0.18" />
                  <stop offset="62%" stopColor="#B88662" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#F6EAE0" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`rv-tr-body-${uid}`} cx="38%" cy="34%" r="68%" fx="30%" fy="26%">
                  <stop offset="0%" stopColor="#FFFDFB" stopOpacity="0.92" />
                  <stop offset="22%" stopColor="#FBF0E7" stopOpacity="0.82" />
                  <stop offset="48%" stopColor="#F0D8C5" stopOpacity="0.72" />
                  <stop offset="76%" stopColor="#DFB89B" stopOpacity="0.80" />
                  <stop offset="100%" stopColor="#BD855E" stopOpacity="0.88" />
                </radialGradient>
                <radialGradient id={`rv-tr-sb-${uid}`} cx="50%" cy="46%" r="52%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.90" />
                  <stop offset="45%" stopColor="#FFFBF7" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#FDF0E5" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`rv-tr-molt-${uid}`} x1="22%" y1="14%" x2="72%" y2="96%">
                  <stop offset="0%" stopColor="#E4A97E" stopOpacity="0.84" />
                  <stop offset="26%" stopColor="#DF9E70" stopOpacity="0.92" />
                  <stop offset="56%" stopColor="#B96432" stopOpacity="1" />
                  <stop offset="88%" stopColor="#7E320D" stopOpacity="1" />
                  <stop offset="100%" stopColor="#5B1F05" stopOpacity="1" />
                </linearGradient>
                <linearGradient id={`rv-tr-tir-${uid}`} x1="8%" y1="18%" x2="72%" y2="94%">
                  <stop offset="0%" stopColor="#A86B42" stopOpacity="0.88" />
                  <stop offset="35%" stopColor="#C88B5D" stopOpacity="0.95" />
                  <stop offset="75%" stopColor="#D4986B" stopOpacity="0.86" />
                  <stop offset="100%" stopColor="#9A5328" stopOpacity="0.72" />
                </linearGradient>
                <linearGradient id={`rv-tr-wf-${uid}`} x1="12%" y1="84%" x2="76%" y2="20%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
                </linearGradient>
                <mask id={`rv-tr-wm-${uid}`}>
                  <rect width="560" height="560" fill="#000" />
                  <circle cx="280" cy="280" r="232" fill={`url(#rv-tr-wf-${uid})`} />
                  <circle cx="281.5" cy="278.5" r="216" fill="#000" />
                </mask>
                <linearGradient id={`rv-tr-rim-${uid}`} x1="12%" y1="78%" x2="86%" y2="22%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                  <stop offset="44%" stopColor="#FFFDFB" stopOpacity="0.92" />
                  <stop offset="82%" stopColor="#F6D4B8" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#C88B5D" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <ellipse cx="256" cy="304" rx="236" ry="230" fill={`url(#rv-tr-cast-${uid})`} />
              <g clipPath={`url(#rv-tr-clip-${uid})`}>
                <circle cx="280" cy="280" r="232" fill={`url(#rv-tr-body-${uid})`} />
                <ellipse cx="168" cy="186" rx="134" ry="158" transform="rotate(-24 168 186)" fill={`url(#rv-tr-sb-${uid})`} />
                <g clipPath={`url(#rv-tr-mc-${uid})`}>
                  <rect x="220" y="280" width="310" height="250" fill={`url(#rv-tr-molt-${uid})`} />
                  <path d="M 248 504 C 314 516, 404 494, 466 436" stroke="#E89A63" strokeWidth="9" strokeLinecap="round" strokeOpacity="0.42" />
                </g>
                <path d="M 242 512 C 232 444, 266 376, 336 336 C 394 303, 456 294, 516 304" stroke="#FFEAD8" strokeWidth="2.4" strokeOpacity="0.72" strokeLinecap="round" />
                <g mask={`url(#rv-tr-wm-${uid})`}><circle cx="280" cy="280" r="232" fill={`url(#rv-tr-tir-${uid})`} /></g>
                <path d="M 84.5 210.0 A 215 215 0 0 0 248.0 490.8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.94" />
              </g>
              <circle cx="280" cy="280" r="230.6" stroke={`url(#rv-tr-rim-${uid})`} strokeWidth="3" />
            </svg>
          </div>
        </div>

        {/* 2. Bottom-Left Small Crystal Pearl Orb */}
        <div className="rv-sphere-wrap rv-sphere-wrap--bl">
          <div className="rv-sphere-inner rv-sphere-bl">
            <svg viewBox="0 0 120 120" fill="none">
              <defs>
                <clipPath id={`rv-bl-clip-${uid}`}><circle cx="60" cy="56" r="44" /></clipPath>
                <radialGradient id={`rv-bl-sh-${uid}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#965D38" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#B07A54" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`rv-bl-body-${uid}`} cx="38%" cy="32%" r="66%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
                  <stop offset="48%" stopColor="#F8EDE4" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#C4743A" stopOpacity="0.36" />
                </radialGradient>
                <radialGradient id={`rv-bl-amb-${uid}`} cx="74%" cy="62%" r="52%">
                  <stop offset="0%" stopColor="#CC6C2B" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#DE9560" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`rv-bl-rim-${uid}`} x1="20" y1="16" x2="100" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
                  <stop offset="68%" stopColor="#BA632A" stopOpacity="0.74" />
                  <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0.90" />
                </linearGradient>
              </defs>
              <ellipse cx="58" cy="102" rx="30" ry="7" fill={`url(#rv-bl-sh-${uid})`} />
              <g clipPath={`url(#rv-bl-clip-${uid})`}>
                <circle cx="60" cy="56" r="44" fill={`url(#rv-bl-body-${uid})`} />
                <path d="M84 22 C102 38 104 72 84 90 C72 100 56 102 44 97 C66 94 84 78 88 56 C90 42 86 30 80 20 Z" fill={`url(#rv-bl-amb-${uid})`} />
                <path d="M38 92 C50 100 70 100 82 91" stroke="#FFFDF8" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.90" />
                <ellipse cx="41" cy="33" rx="10" ry="4.8" transform="rotate(-34 41 33)" fill="#FFFFFF" fillOpacity="0.95" />
              </g>
              <circle cx="60" cy="56" r="43.2" stroke={`url(#rv-bl-rim-${uid})`} strokeWidth="1.25" />
            </svg>
          </div>
        </div>

        {/* 3. Mid-Left Crystal Bubble */}
        <div className="rv-sphere-wrap rv-sphere-wrap--ml">
          <div className="rv-sphere-inner rv-sphere-ml">
            <svg viewBox="0 0 120 120" fill="none">
              <defs>
                <clipPath id={`rv-ml-clip-${uid}`}><circle cx="60" cy="56" r="44" /></clipPath>
                <radialGradient id={`rv-ml-sh-${uid}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#8F5530" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#A86E48" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`rv-ml-body-${uid}`} cx="38%" cy="34%" r="64%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
                  <stop offset="45%" stopColor="#F8EDE4" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#9A5325" stopOpacity="0.36" />
                </radialGradient>
                <radialGradient id={`rv-ml-cop-${uid}`} cx="78%" cy="56%" r="52%">
                  <stop offset="0%" stopColor="#C86322" stopOpacity="0.88" />
                  <stop offset="50%" stopColor="#D97E41" stopOpacity="0.54" />
                  <stop offset="100%" stopColor="#ECC09C" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`rv-ml-rim-${uid}`} x1="16" y1="14" x2="102" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="68%" stopColor="#B9561C" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <ellipse cx="55" cy="103" rx="34" ry="9" fill={`url(#rv-ml-sh-${uid})`} />
              <g clipPath={`url(#rv-ml-clip-${uid})`}>
                <circle cx="60" cy="56" r="44" fill={`url(#rv-ml-body-${uid})`} />
                <path d="M88 22 C104 38 106 68 88 88 C77 98 63 101 52 99 C72 95 88 80 91 58 C93 43 90 31 84 22 Z" fill={`url(#rv-ml-cop-${uid})`} />
                <path d="M40 93 C52 99 69 98 79 91" stroke="#FFFDF9" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.94" />
                <ellipse cx="38" cy="28" rx="9.5" ry="4.6" transform="rotate(-34 38 28)" fill="#FFFFFF" fillOpacity="0.95" />
              </g>
              <circle cx="60" cy="56" r="43.4" stroke={`url(#rv-ml-rim-${uid})`} strokeWidth="1.25" />
            </svg>
          </div>
        </div>

        {/* 4. Lower-Left Tiny Glass Droplet */}
        <div className="rv-sphere-wrap rv-sphere-wrap--ll">
          <div className="rv-sphere-inner rv-sphere-ll">
            <svg viewBox="0 0 80 80" fill="none">
              <defs>
                <clipPath id={`rv-ll-clip-${uid}`}><circle cx="40" cy="37" r="28" /></clipPath>
                <radialGradient id={`rv-ll-sh-${uid}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#965D38" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#B07A54" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`rv-ll-body-${uid}`} cx="36%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
                  <stop offset="48%" stopColor="#F7ECE2" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#A65E2E" stopOpacity="0.42" />
                </radialGradient>
                <radialGradient id={`rv-ll-amb-${uid}`} cx="76%" cy="62%" r="52%">
                  <stop offset="0%" stopColor="#C96D2E" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#DE9560" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`rv-ll-rim-${uid}`} x1="14" y1="12" x2="66" y2="62" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="72%" stopColor="#BA632A" stopOpacity="0.86" />
                  <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0.92" />
                </linearGradient>
              </defs>
              <ellipse cx="38" cy="67.5" rx="20" ry="5.5" fill={`url(#rv-ll-sh-${uid})`} />
              <g clipPath={`url(#rv-ll-clip-${uid})`}>
                <circle cx="40" cy="37" r="28" fill={`url(#rv-ll-body-${uid})`} />
                <path d="M56 16 C69 27 70 48 56 59 C48 65 37 66 29 63 C44 61 56 51 58 37 C59 28 57 21 53 15 Z" fill={`url(#rv-ll-amb-${uid})`} />
                <path d="M26 59 C34 64.5 47 64.5 54 58.5" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.92" />
                <ellipse cx="27" cy="22" rx="6.5" ry="3.2" transform="rotate(-36 27 22)" fill="#FFFFFF" fillOpacity="0.96" />
              </g>
              <circle cx="40" cy="37" r="27.4" stroke={`url(#rv-ll-rim-${uid})`} strokeWidth="1.2" />
            </svg>
          </div>
        </div>

        {/* 5. Mid-Right Crystal Bubble */}
        <div className="rv-sphere-wrap rv-sphere-wrap--mr">
          <div className="rv-sphere-inner rv-sphere-mr">
            <svg viewBox="0 0 120 120" fill="none">
              <defs>
                <clipPath id={`rv-mr-clip-${uid}`}><circle cx="60" cy="56" r="45" /></clipPath>
                <radialGradient id={`rv-mr-sh-${uid}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#8C532F" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#A8704B" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`rv-mr-body-${uid}`} cx="38%" cy="34%" r="65%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.36" />
                  <stop offset="45%" stopColor="#F7ECE3" stopOpacity="0.13" />
                  <stop offset="100%" stopColor="#A15A2C" stopOpacity="0.34" />
                </radialGradient>
                <radialGradient id={`rv-mr-cop-${uid}`} cx="84%" cy="44%" r="46%">
                  <stop offset="0%" stopColor="#BF561A" stopOpacity="0.90" />
                  <stop offset="48%" stopColor="#DC8345" stopOpacity="0.56" />
                  <stop offset="100%" stopColor="#F1C39E" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`rv-mr-rim-${uid}`} x1="15" y1="15" x2="104" y2="95" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="56%" stopColor="#C15B1E" stopOpacity="0.90" />
                  <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0.96" />
                </linearGradient>
              </defs>
              <ellipse cx="57" cy="104.5" rx="34" ry="8.8" fill={`url(#rv-mr-sh-${uid})`} />
              <g clipPath={`url(#rv-mr-clip-${uid})`}>
                <circle cx="60" cy="56" r="45" fill={`url(#rv-mr-body-${uid})`} />
                <path d="M78 15 C98 25 108 49 102 72 C97 85 87 94 74 98 C88 89 96 73 95 53 C94 37 86 24 75 16 Z" fill={`url(#rv-mr-cop-${uid})`} />
                <path d="M39 94 C52 100 70 99 81 91.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.94" />
                <ellipse cx="37" cy="27" rx="10" ry="4.5" transform="rotate(-35 37 27)" fill="#FFFFFF" fillOpacity="0.96" />
              </g>
              <circle cx="60" cy="56" r="44.4" stroke={`url(#rv-mr-rim-${uid})`} strokeWidth="1.25" />
            </svg>
          </div>
        </div>
      </div>

      {/* Foreground Content */}
      <div className="rv-container">
        <header className="rv-header">
          <div className="rv-badge" role="note" aria-label={t('Razlo Digital — Our Values', 'Razlo Digital — Nossos Valores')}>
            <span className="rv-badge-dot" aria-hidden="true" />
            <span className="rv-badge-text">
              <span className="rv-badge-brand">RAZLO</span>
              <span className="rv-badge-sep" aria-hidden="true">&middot;</span>
              <span className="rv-badge-meta">DIGITAL</span>
              <span className="rv-badge-sep" aria-hidden="true">&middot;</span>
              <span className="rv-badge-meta">{t('OUR VALUES', 'NOSSOS VALORES')}</span>
            </span>
          </div>

          <h2 id="rv-hero-heading" className="rv-hero">
            <span className="rv-hero-line-1">
              {t('We approach every project with', 'Abordamos cada projeto com')}
            </span>
            <span className="rv-hero-line-2">
              <span className="rv-clarity-pill">
                <em className="rv-clarity-text">{t('clarity', 'clareza')}</em>
              </span>
              <span className="rv-hero-italic-tail">
                <span className="rv-em-dash" aria-hidden="true">&mdash;</span>
                {t('honest and open.', 'honesta e transparente.')}
              </span>
            </span>
          </h2>
        </header>

        {/* Value Cards Stack */}
        <div className="rv-stack">
          <div className="rv-spine" aria-hidden="true">
            <span className="rv-spine-runner" />
          </div>

          <ol className="rv-pillars" id="rv-values-list">
            {PILLARS.map((pillar, i) => {
              const spotlight =
                activeIdx === -1 ? 'balanced' : i === activeIdx ? 'active' : 'dimmed';
              return (
                <li key={pillar.name} className="rv-pillar-item">
                  <div
                    className={`rv-bead-slot${i === 0 ? ' rv-bead-slot--lead' : ''}`}
                    aria-hidden="true"
                  >
                    <span className="rv-bead" />
                  </div>
                  <button
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    type="button"
                    className="rv-card"
                    data-value-card
                    data-value-name={pillar.name}
                    data-spotlight={spotlight}
                    aria-pressed={i === activeIdx}
                    onClick={() => applySpotlight(activeIdx === i ? -1 : i)}
                  >
                    <span className="rv-card__sheen" aria-hidden="true" />
                    <span className="rv-orb" aria-hidden="true">
                      <PillarIcon name={pillar.name} />
                    </span>
                    <span className="rv-card-text">
                      {lang === 'pt' ? (
                        <>
                          {pillar.leadPt}{' '}
                          <em className="rv-pill-accent">{pillar.pillPt}</em>{' '}
                          {pillar.tailPtLine2 ? (
                            <>
                              {pillar.tailPtLine1}{' '}
                              <br />
                              {pillar.tailPtLine2}
                            </>
                          ) : (
                            pillar.tailPtLine1
                          )}
                        </>
                      ) : (
                        <>
                          {pillar.lead}{' '}
                          <em className="rv-pill-accent">{pillar.pill}</em>{' '}
                          {pillar.name === 'Care' ? (
                            <>
                              for the humans{' '}
                              <br />
                              behind the screen.
                            </>
                          ) : pillar.name === 'Connection' ? (
                            <>
                              across{' '}
                              <br />
                              every touchpoint.
                            </>
                          ) : (
                            pillar.tail
                          )}
                        </>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom -----v----- Scroll Chevron Divider */}
        <div className="rv-scroll-cue" role="group" aria-label={t('Explore our values', 'Explore os nossos valores')}>
          <span className="rv-scroll-cue__rule rv-scroll-cue__rule--left" aria-hidden="true" />
          <button
            type="button"
            className="rv-scroll-cue__btn"
            data-state={activeIdx === -1 ? 'balanced' : String(activeIdx)}
            aria-label={cueAriaLabel}
            aria-controls="rv-values-list"
            onClick={() => applySpotlight(nextCueIdx)}
          >
            <span className="rv-scroll-cue__halo" aria-hidden="true">
              <span className="rv-scroll-cue__nudge">
                <svg
                  className="rv-scroll-cue__chevron"
                  width="14"
                  height="9"
                  viewBox="0 0 14 9"
                  fill="none"
                  focusable="false"
                  aria-hidden="true"
                >
                  <path
                    d="M1.5 1.75L7 7.25L12.5 1.75"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </button>
          <span className="rv-scroll-cue__rule rv-scroll-cue__rule--right" aria-hidden="true" />
          <span className="rv-sr-only" role="status" aria-live="polite" aria-atomic="true">
            {liveStatus}
          </span>
        </div>
      </div>
    </section>
  );
}
