import { Fragment, useEffect, useId, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import './ProcessShowcase.css';

interface ProtocolPhase {
  id: string;
  title: string;
  duration: string;
  description: string;
  details: string[];
  output: string;
}

const PHASES: ProtocolPhase[] = [
  {
    id: '01',
    title: 'Discovery Call',
    duration: '1–2 days',
    description:
      'A focused conversation to understand your brand, goals, timeline, and competitive landscape. We listen before we talk.',
    details: ['Brand questionnaire', 'Goals alignment', 'Scope outline'],
    output: 'Output → a short discovery brief.',
  },
  {
    id: '02',
    title: 'Strategic Proposal',
    duration: '2–3 days',
    description:
      'We craft a tailored proposal — not a template. Deliverables, timeline, investment, and the exact team working on your project.',
    details: ['Custom proposal', 'Timeline & milestones', 'Fixed pricing'],
    output: 'Output → direction + fixed pricing, signed off.',
  },
  {
    id: '03',
    title: 'Design & Architecture',
    duration: '1–2 weeks',
    description:
      'Before a line of code is written, we design. Wireframes, visual direction, motion principles, and technical architecture.',
    details: ['Design mockups', 'Motion direction', 'Tech stack decision'],
    output: 'Output → mockups, motion direction, stack.',
  },
  {
    id: '04',
    title: 'Build & Iterate',
    duration: '2–6 weeks',
    description:
      'Agile development with weekly check-ins. You see progress, give feedback, and watch the product come to life.',
    details: ['Weekly builds', 'Feedback cycles', 'QA & testing'],
    output: 'Output → weekly builds you can click.',
  },
  {
    id: '05',
    title: 'Launch & Handoff',
    duration: '3–5 days',
    description:
      'We deploy, monitor, and hand off with full documentation. You leave with everything you need to own and grow your digital presence.',
    details: ['Live deployment', 'Documentation', 'Training session'],
    output: 'Output → a shipped product you own.',
  },
];

function StepIcon({ id }: { id: string }) {
  if (id === '01') {
    return (
      <svg className="pm-pill__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="17.8" cy="17.8" r="9.6" />
        <line x1="24.6" y1="24.6" x2="31.4" y2="31.4" />
      </svg>
    );
  }
  if (id === '02') {
    return (
      <svg className="pm-pill__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8.5 10.5L13.5 15.5M13.5 10.5L8.5 15.5" />
        <circle cx="10.25" cy="28" r="3.1" />
        <circle cx="29.75" cy="28" r="3.1" />
        <path d="M12.9 26.3C17.2 21.8 24.4 20.4 31.2 10.8" />
        <path d="M26 10.8H31.2V16" />
      </svg>
    );
  }
  if (id === '03') {
    return (
      <svg className="pm-pill__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 6.5L11.6 19.6L15.4 28.6H24.6L28.4 19.6L20 6.5Z" />
        <rect x="15.4" y="28.6" width="9.2" height="4.4" />
        <line x1="20" y1="7.4" x2="20" y2="17.6" />
        <circle cx="20" cy="19.7" r="2.1" />
      </svg>
    );
  }
  if (id === '04') {
    return (
      <svg className="pm-pill__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="13.4 13.8 7.2 20 13.4 26.2" />
        <polyline points="26.6 13.8 32.8 20 26.6 26.2" />
        <line x1="22.3" y1="10.4" x2="17.7" y2="29.6" />
      </svg>
    );
  }
  return (
    <svg className="pm-pill__icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32.4 7.6C25.6 8 20 11.4 16 17.2L14 20.6L19.4 26L22.8 24C28.6 20 32 14.4 32.4 7.6Z" />
      <circle cx="24.2" cy="15.8" r="2.1" />
      <path d="M16 17.2L11.6 17.2L9.6 20.8L14 20.6" />
      <path d="M22.8 24L22.8 28.4L19.2 30.4L19.4 26" />
      <path d="M12 25.4L9.8 30.2L14.6 28" />
    </svg>
  );
}

export default function ProcessShowcase() {
  const uid = useId().replace(/:/g, '');
  const [activeIndex, setActiveIndex] = useState(2);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const stepPhase = (nextIdx: number) => {
    setActiveIndex((nextIdx + PHASES.length) % PHASES.length);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
      else if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % PHASES.length);
      else if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + PHASES.length) % PHASES.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const activePhase = PHASES[activeIndex];

  const idOrbLg = `pm-olg-${uid}`;
  const idOrbBd = `pm-obd-${uid}`;
  const idRimTl = `pm-rtl-${uid}`;
  const idRimBr = `pm-rbr-${uid}`;
  const idBridgeV = `pm-brv-${uid}`;
  const idBridgeD = `pm-brd-${uid}`;
  const idBridgeS = `pm-brs-${uid}`;
  const idBridgeSym = `pm-brsym-${uid}`;
  const idGlassWall = `pm-gw-${uid}`;
  const idGlassBev = `pm-gb-${uid}`;
  const idDomeCres = `pm-dc-${uid}`;
  const idLowerCaust = `pm-lc-${uid}`;
  const idPillInact = `pm-pi-${uid}`;
  const idPillRim = `pm-pr-${uid}`;
  const idPillMen = `pm-pm-${uid}`;
  const idPillSpec = `pm-ps-${uid}`;
  const idPillAmb = `pm-pa-${uid}`;
  const idPillAct = `pm-pact-${uid}`;

  return (
    <>
      <section className="pm-section" aria-labelledby="pm-heading">
        {/* Shared Inline SVG Optical Definitions (zero heavy blur filters) */}
        <svg className="pm-svg-defs" aria-hidden="true">
          <defs>
            <radialGradient id={idOrbLg} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.60" />
              <stop offset="56%" stopColor="#F6DBC4" stopOpacity="0.34" />
              <stop offset="86%" stopColor="#ECA978" stopOpacity="0.44" />
              <stop offset="100%" stopColor="#D87D3C" stopOpacity="0.58" />
            </radialGradient>

            <radialGradient id={idOrbBd} cx="32%" cy="28%" r="74%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="30%" stopColor="#FCECE0" stopOpacity="0.48" />
              <stop offset="70%" stopColor="#EFA976" stopOpacity="0.54" />
              <stop offset="92%" stopColor="#DA7E3E" stopOpacity="0.70" />
              <stop offset="100%" stopColor="#FFF2E2" stopOpacity="0.88" />
            </radialGradient>

            <linearGradient id={idRimTl} x1="15%" y1="15%" x2="88%" y2="88%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
              <stop offset="55%" stopColor="#F0A874" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#CE6A28" stopOpacity="0.88" />
            </linearGradient>

            <linearGradient id={idRimBr} x1="12%" y1="12%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#CE6A28" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#F0A874" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id={idBridgeV} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E5955C" />
              <stop offset="46%" stopColor="#C86224" />
              <stop offset="100%" stopColor="#A44412" />
            </linearGradient>

            <linearGradient id={idBridgeD} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A44412" stopOpacity="0.55" />
              <stop offset="20%" stopColor="#C86224" stopOpacity="0" />
              <stop offset="50%" stopColor="#E5955C" stopOpacity="0.18" />
              <stop offset="80%" stopColor="#C86224" stopOpacity="0" />
              <stop offset="100%" stopColor="#A44412" stopOpacity="0.55" />
            </linearGradient>

            <linearGradient id={idBridgeS} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F6C9A2" stopOpacity="0.15" />
              <stop offset="18%" stopColor="#F6C9A2" stopOpacity="0.70" />
              <stop offset="82%" stopColor="#F6C9A2" stopOpacity="0.70" />
              <stop offset="100%" stopColor="#F6C9A2" stopOpacity="0.15" />
            </linearGradient>

            <symbol id={idBridgeSym} viewBox="0 0 46 16">
              <path d="M 0 1.6 C 1.8 5.6, 4.2 6.9, 8.5 6.9 L 37.5 6.9 C 41.8 6.9, 44.2 5.6, 46 1.6 L 46 14.4 C 44.2 10.4, 41.8 9.1, 37.5 9.1 L 8.5 9.1 C 4.2 9.1, 1.8 10.4, 0 14.4 Z" fill={`url(#${idBridgeV})`} />
              <path d="M 0 1.6 C 1.8 5.6, 4.2 6.9, 8.5 6.9 L 37.5 6.9 C 41.8 6.9, 44.2 5.6, 46 1.6 L 46 14.4 C 44.2 10.4, 41.8 9.1, 37.5 9.1 L 8.5 9.1 C 4.2 9.1, 1.8 10.4, 0 14.4 Z" fill={`url(#${idBridgeD})`} />
              <path d="M 1.4 3.8 C 3.1 6.5, 5.1 7.45, 8.5 7.45 L 37.5 7.45 C 40.9 7.45, 42.9 6.5, 44.6 3.8" fill="none" stroke={`url(#${idBridgeS})`} strokeWidth="0.65" strokeLinecap="round" />
            </symbol>

            <linearGradient id={idGlassWall} x1="15%" y1="0%" x2="82%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="28%" stopColor="#D9C4B6" stopOpacity="0.54" />
              <stop offset="68%" stopColor="#C8B0A0" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#9A7E6D" stopOpacity="0.60" />
            </linearGradient>

            <linearGradient id={idGlassBev} x1="12%" y1="4%" x2="88%" y2="96%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="24%" stopColor="#FFFFFF" stopOpacity="0.58" />
              <stop offset="52%" stopColor="#E7D8CC" stopOpacity="0.18" />
              <stop offset="82%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.92" />
            </linearGradient>

            <linearGradient id={idDomeCres} x1="10%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={idLowerCaust} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <symbol id={idPillInact} viewBox="0 0 204 146">
              <rect x="0.75" y="0.75" width="202.5" height="144.5" rx="72.25" fill="none" stroke={`url(#${idGlassWall})`} strokeWidth="1.2" />
              <rect x="2.6" y="2.6" width="198.8" height="140.8" rx="70.4" fill="none" stroke={`url(#${idGlassBev})`} strokeWidth="1.5" />
              <path d="M 16 64 C 16 26, 46 6.5, 86 6.5 L 118 6.5 C 131 6.5, 134 11.5, 121 13 C 92 15.5, 62 18.5, 43 32 C 28 43, 21 57, 17.5 67 C 16.4 69.8, 16 67.5, 16 64 Z" fill={`url(#${idDomeCres})`} opacity="0.88" />
              <path d="M 22 48 C 31 24, 54 11, 86 9.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.95" />
              <path d="M 42 139.6 C 78 143.2, 132 143.2, 166 135.5" fill="none" stroke={`url(#${idLowerCaust})`} strokeWidth="1.8" strokeLinecap="round" />
            </symbol>

            <linearGradient id={idPillRim} x1="18%" y1="0%" x2="82%" y2="100%">
              <stop offset="0%" stopColor="#F6B98A" stopOpacity="0.90" />
              <stop offset="52%" stopColor="#E58344" stopOpacity="0.84" />
              <stop offset="100%" stopColor="#C85E1E" stopOpacity="0.92" />
            </linearGradient>

            <linearGradient id={idPillMen} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#F6B98A" stopOpacity="0.32" />
              <stop offset="85%" stopColor="#FAD0A4" stopOpacity="0.64" />
              <stop offset="100%" stopColor="#FFF2DF" stopOpacity="0.94" />
            </linearGradient>

            <linearGradient id={idPillSpec} x1="0%" y1="100%" x2="85%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.74" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={idPillAmb} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#E58344" stopOpacity="0" />
              <stop offset="22%" stopColor="#F6B98A" stopOpacity="0.86" />
              <stop offset="50%" stopColor="#FFF2DF" stopOpacity="0.98" />
              <stop offset="78%" stopColor="#F6B98A" stopOpacity="0.86" />
              <stop offset="100%" stopColor="#E58344" stopOpacity="0" />
            </linearGradient>

            <symbol id={idPillAct} viewBox="0 0 248 178">
              <rect x="1.25" y="1.25" width="245.5" height="175.5" rx="87.75" fill="none" stroke={`url(#${idPillRim})`} strokeWidth="2.1" />
              <rect x="4.5" y="4.5" width="239" height="169" rx="84.5" fill="none" stroke={`url(#${idPillMen})`} strokeWidth="1.8" />
              <path d="M 18 52 A 80 80 0 0 1 89 9 L 132 9" fill="none" stroke={`url(#${idPillSpec})`} strokeWidth="7" strokeLinecap="round" opacity="0.52" />
              <path d="M 21 41 A 83.5 83.5 0 0 1 89 5.5 L 122 5.5" fill="none" stroke={`url(#${idPillSpec})`} strokeWidth="2.6" strokeLinecap="round" />
              <path d="M 168 5.5 A 83.5 83.5 0 0 1 218 30" fill="none" stroke="#FFFFFF" strokeOpacity="0.58" strokeWidth="2" strokeLinecap="round" />
              <path d="M 42 158 A 82 82 0 0 0 89 172 L 159 172 A 82 82 0 0 0 206 158" fill="none" stroke={`url(#${idPillAmb})`} strokeWidth="5.5" strokeLinecap="round" opacity="0.62" />
              <path d="M 55 167.5 A 85.5 85.5 0 0 0 89 174.5 L 159 174.5 A 85.5 85.5 0 0 0 193 167.5" fill="none" stroke={`url(#${idPillAmb})`} strokeWidth="2.2" strokeLinecap="round" />
            </symbol>
          </defs>
        </svg>

        {/* Four Corner 3D Translucent Glass Orbs */}
        <div className="pm-orbs" aria-hidden="true">
          <div className="pm-orb pm-orb--tl">
            <svg viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimTl})`} strokeWidth="1.9" />
              <path d="M 215 384 A 184 184 0 0 0 384 215" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.58" />
              <path d="M 245 376 A 178 178 0 0 0 376 245" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.94" />
            </svg>
          </div>
          <div className="pm-orb pm-orb--tr">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimTl})`} strokeWidth="1.4" />
              <ellipse cx="33" cy="27" rx="14" ry="8" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
              <path d="M 38 88 A 40 40 0 0 0 86 58" fill="none" stroke="#FFF4E6" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
            </svg>
          </div>
          <div className="pm-orb pm-orb--bl">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="47" fill={`url(#${idOrbBd})`} stroke={`url(#${idRimTl})`} strokeWidth="1.4" />
              <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
              <path d="M 38 88 A 40 40 0 0 0 86 58" fill="none" stroke="#FFF4E6" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
            </svg>
          </div>
          <div className="pm-orb pm-orb--br">
            <svg viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="196" fill={`url(#${idOrbLg})`} stroke={`url(#${idRimBr})`} strokeWidth="1.9" />
              <path d="M 16 185 A 184 184 0 0 1 185 16" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" opacity="0.62" />
              <path d="M 24 155 A 178 178 0 0 1 155 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.95" />
            </svg>
          </div>
        </div>

        {/* 16:9 Content Stage */}
        <div className="pm-stage">
          <header className="pm-header">
            <div className="pm-eyebrow">
              <span className="pm-eyebrow__rule" aria-hidden="true" />
              <span className="pm-eyebrow__pill">
                <span className="pm-eyebrow__dot" aria-hidden="true" />
                <span>OUR PROCESS</span>
              </span>
              <span className="pm-eyebrow__rule pm-eyebrow__rule--right" aria-hidden="true" />
            </div>

            <h2 className="pm-headline" id="pm-heading">
              How the work <em>moves.</em>
            </h2>

            <p className="pm-subtitle">
              From idea to impact &mdash; a refined process designed
              <br />
              to bring your vision to life.
            </p>
          </header>

          <div className="pm-stepper" role="tablist" aria-label="Five-stage process stepper">
            {PHASES.map((phase, idx) => {
              const isAct = idx === activeIndex;
              return (
                <Fragment key={phase.id}>
                  {idx > 0 && (
                    <svg className="pm-bridge" viewBox="0 0 46 16" preserveAspectRatio="none" aria-hidden="true">
                      <use href={`#${idBridgeSym}`} />
                    </svg>
                  )}
                  <button
                    type="button"
                    className={`pm-pill${isAct ? ' is-active' : ''}`}
                    role="tab"
                    aria-selected={isAct}
                    aria-current={isAct ? 'step' : undefined}
                    aria-haspopup="dialog"
                    aria-label={isAct ? `Open ${phase.id} ${phase.title} details` : `Select ${phase.id} ${phase.title}`}
                    onClick={() => {
                      if (isAct) setDrawerOpen(true);
                      else setActiveIndex(idx);
                    }}
                  >
                    <svg className="pm-pill__optics pm-pill__optics--inactive" viewBox="0 0 204 146" preserveAspectRatio="none" aria-hidden="true">
                      <use href={`#${idPillInact}`} />
                    </svg>
                    <svg className="pm-pill__optics pm-pill__optics--active" viewBox="0 0 248 178" preserveAspectRatio="none" aria-hidden="true">
                      <use href={`#${idPillAct}`} />
                    </svg>
                    <span className="pm-pill__content">
                      <span className="pm-pill__num">{phase.id}</span>
                      <StepIcon id={phase.id} />
                      <span className="pm-pill__title">{phase.title}</span>
                    </span>
                  </button>
                </Fragment>
              );
            })}
          </div>

          <div className="pm-progress-wrap">
            <nav className="pm-progress" aria-label="Step progress indicator">
              {PHASES.map((phase, idx) => (
                <button
                  key={phase.id}
                  type="button"
                  className={`pm-progress__seg${idx === activeIndex ? ' is-active' : ''}`}
                  aria-label={`Step ${phase.id} ${phase.title}`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </nav>
            <p className="pm-progress-hint">TAP ACTIVE PHASE TO INSPECT</p>
          </div>
        </div>
      </section>

      {/* Light Frosted Ivory Glass Slide-in Side Drawer */}
      <div
        className={`pm-drawer-backdrop${drawerOpen ? ' is-open' : ''}`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`pm-drawer${drawerOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
        aria-labelledby="pm-drawer-title"
      >
        <div className="pm-drawer__inner">
          <div className="pm-drawer__ambient" aria-hidden="true" />
          <button
            type="button"
            className="pm-drawer__close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close phase details"
            tabIndex={drawerOpen ? 0 : -1}
          >
            <X size={16} />
          </button>

          <div className="pm-drawer__content">
            <div className="pm-drawer__numrow">
              <span className="pm-drawer__num">{activePhase.id}</span>
              <span className="pm-drawer__kicker">
                Phase {activePhase.id} · {activePhase.duration}
              </span>
            </div>

            <h3 className="pm-drawer__title" id="pm-drawer-title">
              {activePhase.title}
            </h3>

            <p className="pm-drawer__lede">{activePhase.description}</p>

            <div className="pm-drawer__steps">
              {activePhase.details.map((step) => (
                <div key={step} className="pm-drawer__step">
                  <span className="pm-drawer__mark" aria-hidden="true" />
                  <div className="pm-drawer__body">{step}</div>
                </div>
              ))}
            </div>

            <p className="pm-drawer__foot">{activePhase.output}</p>

            <div className="pm-drawer__nav">
              <button
                type="button"
                className="pm-drawer__nav-btn"
                onClick={() => stepPhase(activeIndex - 1)}
              >
                <ArrowLeft size={13} />
                <span>Previous</span>
              </button>
              <span className="pm-drawer__nav-count">
                {activePhase.id} / 0{PHASES.length}
              </span>
              <button
                type="button"
                className="pm-drawer__nav-btn"
                onClick={() => stepPhase(activeIndex + 1)}
              >
                <span>Next</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
