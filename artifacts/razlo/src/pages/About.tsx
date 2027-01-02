import { useEffect, useId, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Play,
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomVideo from '../components/CustomVideo';
import SectionCompartment from '../components/SectionCompartment';
import { useCurtain } from '../components/Curtain';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { lockBodyScroll } from '../lib/scrollLock';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';
import './About.css';

const HERO_IMMERSIVE_IMAGE = '/projects/covers/rafael-founder.webp';
const ORB_AMBER_IMAGE = '/projects/about-orb-amber.webp';

type DisciplineKey = 'web' | 'brand' | 'cinema' | 'ai';
type PillarKey = 'clarity' | 'hands' | 'direction' | 'craft';

interface DisciplineInfo {
  id: DisciplineKey;
  eyebrow: string;
  label: string;
  titlePrefix: string;
  titleItalic: string;
  image: string;
  desc: string;
  capabilities: string[];
  route: string;
  routeLabel: string;
}

interface PillarInfo {
  id: PillarKey;
  eyebrow: string;
  labelLines: [string, string];
  titlePrefix: string;
  titleItalic: string;
  desc: string;
  points: string[];
}

type DrawerView =
  | { kind: 'discipline'; id: DisciplineKey }
  | { kind: 'work' }
  | { kind: 'pillar'; id: PillarKey }
  | { kind: 'approach' };

const DISCIPLINES: Record<DisciplineKey, DisciplineInfo> = {
  web: {
    id: 'web',
    eyebrow: 'DISCIPLINE 01 — WEB SYSTEMS',
    label: 'Web Systems',
    titlePrefix: 'Web ',
    titleItalic: 'Systems',
    image: '/projects/discipline-web.webp',
    desc: 'We architect bespoke digital flagships, design systems, and spatial web experiences engineered for fluid performance and lasting craft.',
    capabilities: [
      'Interactive Flagships',
      'Design System Architecture',
      'WebGL & Creative Coding',
      'Full-Stack Product Platforms',
    ],
    route: '/works',
    routeLabel: 'See live websites',
  },
  brand: {
    id: 'brand',
    eyebrow: 'DISCIPLINE 02 — BRAND IDENTITY',
    label: 'Brand Identity',
    titlePrefix: 'Brand ',
    titleItalic: 'Identity',
    image: '/projects/discipline-brand.webp',
    desc: 'Tactile visual languages, editorial typography, and sculptural art direction built to give ambitious companies unmistakable presence.',
    capabilities: [
      'Brand Strategy & Naming',
      'Visual & Typographic Systems',
      'Art Direction & Packaging',
      'Brand Guidelines & Toolkits',
    ],
    route: '/pricing',
    routeLabel: 'Explore identity plans',
  },
  cinema: {
    id: 'cinema',
    eyebrow: 'DISCIPLINE 03 — CINEMA & MOTION',
    label: 'Cinema & Motion',
    titlePrefix: 'Cinema & ',
    titleItalic: 'Motion',
    image: '/projects/discipline-cinema.webp',
    desc: 'From anamorphic launch films to kinetic brand motion, we direct atmospheric visual stories designed to command attention.',
    capabilities: [
      'Commercial & Brand Films',
      '3D & Motion Identity',
      'Title Sequences & Reels',
      'Color Grading & Sound Design',
    ],
    route: '/videos',
    routeLabel: 'Watch featured films',
  },
  ai: {
    id: 'ai',
    eyebrow: 'DISCIPLINE 04 — AI DIRECTION',
    label: 'AI Direction',
    titlePrefix: 'AI ',
    titleItalic: 'Direction',
    image: '/projects/discipline-ai.webp',
    desc: 'Human taste paired with generative intelligence—crafting bespoke visual pipelines, synthetic photography, and intelligent creative workflows.',
    capabilities: [
      'Generative Visual Worlds',
      'Bespoke Model Fine-Tuning',
      'AI-Assisted Film Concepts',
      'Creative Automation Systems',
    ],
    route: '/pricing',
    routeLabel: 'View AI media tiers',
  },
};

const DISCIPLINE_ORDER: DisciplineKey[] = ['web', 'brand', 'cinema', 'ai'];

const PILLARS: Record<PillarKey, PillarInfo> = {
  clarity: {
    id: 'clarity',
    eyebrow: 'PRINCIPLE 01 — CLARITY',
    labelLines: ['Clarity', 'before ornament.'],
    titlePrefix: 'Clarity ',
    titleItalic: 'before ornament.',
    desc: 'Every screen earns attention by stripping away visual noise. We design hierarchy, pacing, and negative space so the message lands on first glance.',
    points: [
      'Editorial typographic hierarchy over decorative clutter',
      'Deliberate focal points that guide the eye naturally',
      'Calm, high-contrast surfaces that reward focus',
    ],
  },
  hands: {
    id: 'hands',
    eyebrow: 'PRINCIPLE 02 — ACCESSIBILITY & REACH',
    labelLines: ['Built for', 'everyday hands.'],
    titlePrefix: 'Built for ',
    titleItalic: 'everyday hands.',
    desc: 'Great craft feels natural on a phone in Luanda and holds up just as well on a desktop cinema display—fast, tactile, and resilient under real-world conditions.',
    points: [
      'Responsive layouts tuned for both mobile thumbs and wide screens',
      'Lightweight assets engineered for instant perceived speed',
      'Intuitive touch targets and zero-friction navigation',
    ],
  },
  direction: {
    id: 'direction',
    eyebrow: 'PRINCIPLE 03 — DIRECTION',
    labelLines: ['Tools follow', 'direction.'],
    titlePrefix: 'Tools follow ',
    titleItalic: 'direction.',
    desc: 'Technology expands what a lean studio can build, while human taste and creative direction decide what actually deserves to ship.',
    points: [
      'AI, WebGL, and code deployed only where they serve the story',
      'Senior creative direction from first sketch to final deployment',
      'Cohesive systems that teams can scale without losing soul',
    ],
  },
  craft: {
    id: 'craft',
    eyebrow: 'PRINCIPLE 04 — CRAFT',
    labelLines: ['Craft', 'with purpose.'],
    titlePrefix: 'Craft ',
    titleItalic: 'with purpose.',
    desc: 'Every micro-interaction, proportion, and material choice carries intent—uniting creativity, technology, and human insight into work that endures.',
    points: [
      'Precision geometry and tactile material palettes',
      'Integrated brand, web, motion, and AI execution under one roof',
      'Built to distinguish ambitious brands without imitating anyone',
    ],
  },
};

const PILLAR_MOBILE_ORDER: PillarKey[] = ['clarity', 'hands', 'craft', 'direction'];

const DISCIPLINES_PT: Record<DisciplineKey, Omit<DisciplineInfo, 'id' | 'image' | 'route'>> = {
  web: {
    eyebrow: 'DISCIPLINA 01 — SISTEMAS WEB',
    label: 'Sistemas Web',
    titlePrefix: 'Sistemas ',
    titleItalic: 'Web',
    desc: 'Arquitetamos plataformas digitais e criação de sites sob medida, design systems e experiências web espaciais concebidas para desempenho fluido e rigor duradouro.',
    capabilities: [
      'Plataformas Interativas',
      'Arquitetura de Design System',
      'WebGL & Programação Criativa',
      'Produtos Full-Stack',
    ],
    routeLabel: 'Ver websites ao vivo',
  },
  brand: {
    eyebrow: 'DISCIPLINA 02 — IDENTIDADE VISUAL',
    label: 'Identidade Visual',
    titlePrefix: 'Identidade ',
    titleItalic: 'Visual',
    desc: 'Linguagens visuais táteis, tipografia editorial e direção de arte escultural para dar às empresas ambiciosas uma presença inconfundível.',
    capabilities: [
      'Estratégia de Marca & Naming',
      'Sistemas Visuais & Tipográficos',
      'Direção de Arte & Embalagem',
      'Manuais & Kits de Marca',
    ],
    routeLabel: 'Explorar planos de identidade',
  },
  cinema: {
    eyebrow: 'DISCIPLINA 03 — CINEMA & MOTION',
    label: 'Cinema & Motion',
    titlePrefix: 'Cinema & ',
    titleItalic: 'Motion',
    desc: 'De filmes de lançamento anamórficos a motion design cinético, realizamos narrativas visuais atmosféricas concebidas para captar a atenção.',
    capabilities: [
      'Filmes Comerciais & de Marca',
      'Identidade em 3D & Motion',
      'Sequências de Títulos & Reels',
      'Color Grading & Sound Design',
    ],
    routeLabel: 'Ver filmes em destaque',
  },
  ai: {
    eyebrow: 'DISCIPLINA 04 — DIREÇÃO DE IA',
    label: 'Direção de IA',
    titlePrefix: 'Direção ',
    titleItalic: 'de IA',
    desc: 'Critério humano aliado à inteligência generativa — criando pipelines visuais exclusivos, fotografia sintética e fluxos criativos inteligentes.',
    capabilities: [
      'Universos Visuais Generativos',
      'Ajuste Fino de Modelos',
      'Conceitos de Filme com IA',
      'Sistemas de Automação Criativa',
    ],
    routeLabel: 'Ver planos de média IA',
  },
};

const PILLARS_PT: Record<PillarKey, Omit<PillarInfo, 'id'>> = {
  clarity: {
    eyebrow: 'PRINCÍPIO 01 — CLAREZA',
    labelLines: ['Clareza antes', 'do ornamento.'],
    titlePrefix: 'Clareza ',
    titleItalic: 'antes do ornamento.',
    desc: 'Cada ecrã conquista atenção ao eliminar ruído visual. Desenhamos hierarquia, ritmo e espaço negativo para a mensagem chegar à primeira vista.',
    points: [
      'Hierarquia tipográfica editorial acima do excesso decorativo',
      'Pontos focais intencionais que guiam o olhar naturalmente',
      'Superfícies serenas de alto contraste que premiam a atenção',
    ],
  },
  hands: {
    eyebrow: 'PRINCÍPIO 02 — ACESSIBILIDADE & ALCANCE',
    labelLines: ['Feito para', 'mãos reais.'],
    titlePrefix: 'Feito para ',
    titleItalic: 'mãos reais.',
    desc: 'O bom rigor sente-se natural num telemóvel em Luanda e mantém a mesma presença num ecrã de cinema — rápido, tátil e resiliente em condições reais.',
    points: [
      'Layouts responsivos afinados para telemóvel e ecrãs largos',
      'Recursos leves pensados para velocidade instantânea percebida',
      'Alvos táteis intuitivos e navegação sem atrito',
    ],
  },
  direction: {
    eyebrow: 'PRINCÍPIO 03 — DIREÇÃO',
    labelLines: ['Ferramentas', 'seguem direção.'],
    titlePrefix: 'Ferramentas ',
    titleItalic: 'seguem direção.',
    desc: 'A tecnologia amplia o que um estúdio enxuto consegue construir, mas o critério humano e a direção criativa decidem o que realmente merece sair.',
    points: [
      'IA, WebGL e código aplicados apenas onde servem a história',
      'Direção criativa sénior do primeiro esboço ao lançamento final',
      'Sistemas coesos que as equipas escalam sem perder identidade',
    ],
  },
  craft: {
    eyebrow: 'PRINCÍPIO 04 — RIGOR',
    labelLines: ['Rigor com', 'propósito.'],
    titlePrefix: 'Rigor com ',
    titleItalic: 'propósito.',
    desc: 'Cada micro-interação, proporção e escolha de material carrega intenção — unindo criatividade, tecnologia e visão humana num trabalho duradouro.',
    points: [
      'Geometria precisa e paletas táteis com identidade própria',
      'Execução integrada de marca, web, motion e IA sob o mesmo teto',
      'Construído para distinguir marcas ambiciosas sem imitar ninguém',
    ],
  },
};

const getDiscipline = (key: DisciplineKey, lang: Language): DisciplineInfo =>
  lang === 'pt' ? { ...DISCIPLINES[key], ...DISCIPLINES_PT[key] } : DISCIPLINES[key];

const getPillar = (key: PillarKey, lang: Language): PillarInfo =>
  lang === 'pt' ? { ...PILLARS[key], ...PILLARS_PT[key] } : PILLARS[key];

const SECTION_IDS = ['ab-sec-1', 'ab-sec-2', 'ab-sec-3', 'ab-sec-4'] as const;

function onTriggerKeyDown(e: ReactKeyboardEvent<Element>, action: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
}

export default function About() {
  const { lang, t } = useLanguage();

  useDocumentMeta(
    t(
      'About Razlo Digital Studio | Creative Director Rafael Bulezi, Luanda',
      'Sobre a Razlo Digital Studio | Agência Digital em Luanda — Rafael Bulezi'
    ),
    t(
      'Razlo Digital is an independent creative technology studio led by Rafael Bulezi in Luanda, Angola — uniting web systems, brand identity, cinema, and AI direction.',
      'A Razlo Digital é uma agência digital e estúdio de tecnologia criativa em Luanda, Angola, liderado por Rafael Bulezi — criação de sites, identidade visual, cinema e direção de IA.'
    ),
    '/about'
  );

  const uid = useId().replace(/:/g, '');
  const { navigate } = useCurtain();
  const [activeChapter, setActiveChapter] = useState(0);
  const [storyOpen, setStoryOpen] = useState(false);
  const [drawerView, setDrawerView] = useState<DrawerView | null>(null);

  // Scoped SVG <defs> IDs for continuous atmosphere orbs
  const pearlGradId = `ab-prl-${uid}`;
  const copperOrbGradId = `ab-cpo-${uid}`;
  const rimWarmId = `ab-rim-${uid}`;

  // Scoped SVG <defs> IDs for Movement 2
  const ribbonTopGradId = `ab-rtop-${uid}`;
  const ribbonMidUpperGradId = `ab-rmidup-${uid}`;
  const ribbonMidLowerGradId = `ab-rmidlo-${uid}`;
  const ribbonBottomCopperGradId = `ab-rbot-${uid}`;
  const vigWebId = `ab-vw-${uid}`;
  const vigBrandId = `ab-vb-${uid}`;
  const vigCinemaId = `ab-vc-${uid}`;
  const vigAIId = `ab-va-${uid}`;
  const clipWebId = `ab-cw-${uid}`;
  const clipBrandId = `ab-cb-${uid}`;
  const clipCinemaId = `ab-cc-${uid}`;
  const clipAIId = `ab-ca-${uid}`;

  // Scoped SVG <defs> IDs for Movement 3
  const orbHaloGradId = `ab-halo-${uid}`;
  const glassNodeFillId = `ab-gn-${uid}`;
  const nodeShadowId = `ab-ns-${uid}`;
  const orbShadowId = `ab-os-${uid}`;
  const clipCenterOrbId = `ab-cco-${uid}`;
  const orbCopperId = `ab-oc-${uid}`;
  const orbHiId = `ab-oh-${uid}`;
  const orbBladeId = `ab-ob-${uid}`;
  const orbIrisId = `ab-oi-${uid}`;
  const razloGlowId = `ab-rg-${uid}`;
  const glassFrontSheenId = `ab-gfs-${uid}`;

  useEffect(() => {
    let raf = 0;
    const sectionEls = SECTION_IDS.map((secId) => document.getElementById(secId));

    const measure = () => {
      raf = 0;
      const mid = window.scrollY + window.innerHeight * 0.42;
      let current = 0;
      sectionEls.forEach((el, index) => {
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= mid) {
            current = index;
          }
        }
      });
      setActiveChapter((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!storyOpen && !drawerView) return;
    const releaseScrollLock = lockBodyScroll('about-modal');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStoryOpen(false);
        setDrawerView(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      releaseScrollLock();
      window.removeEventListener('keydown', onKey);
    };
  }, [storyOpen, drawerView]);

  const jumpChapter = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(SECTION_IDS.length - 1, activeChapter + delta));
    const el = document.getElementById(SECTION_IDS[nextIdx]);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goToRoute = (route: string) => {
    setDrawerView(null);
    setStoryOpen(false);
    navigate(route);
  };

  const activePillarId: PillarKey | null = drawerView?.kind === 'pillar' ? drawerView.id : null;

  const drawerEyebrow = (() => {
    if (!drawerView) return 'RAZLO DIGITAL';
    switch (drawerView.kind) {
      case 'discipline':
        return getDiscipline(drawerView.id, lang).eyebrow;
      case 'work':
        return t('SELECTED PRACTICE', 'PRÁTICA SELECIONADA');
      case 'pillar':
        return getPillar(drawerView.id, lang).eyebrow;
      case 'approach':
        return t('OUR STUDIO — APPROACH', 'O NOSSO ESTÚDIO — ABORDAGEM');
    }
  })();

  return (
    <div className="ab-page">
      <Navbar />

      {/* ============ MOVEMENT 1: IMMERSIVE CONCEPT 4 HERO ============ */}
      <section id="ab-sec-1" className="ab-immersive-hero">
        <div className="ab-hero-art" aria-hidden="true">
          <img
            src={HERO_IMMERSIVE_IMAGE}
            alt=""
            className="ab-hero-img"
            decoding="async"
            fetchPriority="high"
          />
          <div className="ab-hero-scrim" />
          <svg
            className="ab-hero-contour"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path
              d="M 0,118 L 0,114 C 460,116 960,86 1440,12 L 1440,120 Z"
              fill="#faf0e6"
            />
            <path
              d="M 0,114 C 460,116 960,86 1440,12"
              fill="none"
              stroke="rgba(196, 108, 52, 0.28)"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <div className="ab-hero-inner">
          <div className="ab-hero-kicker-row">
            <span className="ab-hero-kicker-label">
              <strong>RAZLO DIGITAL</strong> — {t('THE STUDIO', 'O ESTÚDIO')}
            </span>
            <span className="ab-hero-kicker-rule" aria-hidden="true" />
          </div>

          <div className="ab-hero-copy-block">
            <h1 className="ab-hero-h1">
              {lang === 'pt' ? (
                <>
                  <span>Um estúdio</span>
                  <span>criado para</span>
                  <span className="razlo-hero-bubble ab-hero-bubble">
                    <em>presença.</em>
                  </span>
                </>
              ) : (
                <>
                  <span>A studio</span>
                  <span>built for</span>
                  <span className="razlo-hero-bubble ab-hero-bubble">
                    <em>presence.</em>
                  </span>
                </>
              )}
            </h1>

            <p className="ab-hero-sub">
              {t(
                'Independent web engineering, visual identity, cinema, and AI direction crafted under one roof in Angola by Rafael Bulezi.',
                'Agência digital e estúdio em Luanda dedicado à criação de sites, engenharia web, identidade visual, cinema e direção de IA sob o mesmo teto por Rafael Bulezi.'
              )}
            </p>

            <div className="ab-hero-cta-row">
              <button
                type="button"
                className="ab-story-play"
                onClick={() => setStoryOpen(true)}
              >
                <span className="ab-story-orb" aria-hidden="true">
                  <Play size={14} fill="#FFFFFF" strokeWidth={0} />
                </span>
                <span className="ab-story-label">{t('Watch our story', 'Ver a nossa história')}</span>
              </button>

              <button
                type="button"
                className="ab-hero-works-link"
                onClick={() => navigate('/works')}
              >
                <span>{t('Explore selected works', 'Explorar obras selecionadas')}</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Concept 4 Right Vertical Chapter Rail */}
        <aside className="ab-rail" aria-label={t('Section navigation', 'Navegação por secção')}>
          <span className="ab-rail-line" aria-hidden="true" />
          <div className="ab-rail-counter" aria-live="polite">
            <span className="ab-rail-current">{String(activeChapter + 1).padStart(2, '0')}</span>
            <span className="ab-rail-total">/ 04</span>
          </div>
          <div className="ab-rail-arrows">
            <button
              type="button"
              className="ab-rail-btn"
              aria-label={t('Previous section', 'Secção anterior')}
              disabled={activeChapter === 0}
              onClick={() => jumpChapter(-1)}
            >
              <ChevronUp size={15} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="ab-rail-btn"
              aria-label={t('Next section', 'Próxima secção')}
              disabled={activeChapter === SECTION_IDS.length - 1}
              onClick={() => jumpChapter(1)}
            >
              <ChevronDown size={15} strokeWidth={1.8} />
            </button>
          </div>
        </aside>
      </section>

      {/* ============ BELOW-THE-FOLD PORCELAIN BODY ============ */}
      <div className="ab-lower">
        <div className="ab-atmo" aria-hidden="true">
          <svg className="ab-svg-defs">
            <defs>
              <radialGradient id={pearlGradId} cx="32%" cy="26%" r="74%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="44%" stopColor="#FCECE0" stopOpacity="0.54" />
                <stop offset="84%" stopColor="#E6B28B" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#B86228" stopOpacity="0.48" />
              </radialGradient>
              <radialGradient id={copperOrbGradId} cx="34%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#FFFBF7" stopOpacity="0.72" />
                <stop offset="48%" stopColor="#F5D3B6" stopOpacity="0.44" />
                <stop offset="84%" stopColor="#DE8F56" stopOpacity="0.56" />
                <stop offset="100%" stopColor="#BA5C22" stopOpacity="0.68" />
              </radialGradient>
              <linearGradient id={rimWarmId} x1="12" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#F5C9A8" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#C46A34" stopOpacity="0.6" />
              </linearGradient>
            </defs>
          </svg>

          <svg className="ab-arcs" viewBox="0 0 1440 2200" preserveAspectRatio="none">
            <path
              d="M -60 40 C 240 210, 440 440, 460 760 C 480 1080, 160 1320, 260 1690 C 350 1980, 940 2060, 1500 1920"
              fill="none"
              stroke="rgba(196, 108, 52, 0.22)"
              strokeWidth="1.25"
            />
            <path
              d="M 1220 960 C 1380 1180, 1340 1560, 1180 1860"
              fill="none"
              stroke="rgba(196, 108, 52, 0.16)"
              strokeWidth="1.15"
            />
          </svg>

          <div className="ab-orb ab-orb--bridge-1">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={`url(#${pearlGradId})`} stroke={`url(#${rimWarmId})`} strokeWidth="1.5" />
              <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
            </svg>
          </div>

          <div className="ab-orb ab-orb--bridge-2">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={`url(#${copperOrbGradId})`} stroke={`url(#${rimWarmId})`} strokeWidth="1.6" />
              <ellipse cx="32" cy="26" rx="14" ry="8" transform="rotate(-32 32 26)" fill="#FFFFFF" opacity="0.9" />
            </svg>
          </div>

          <div className="ab-orb ab-orb--bridge-3">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={`url(#${pearlGradId})`} stroke={`url(#${rimWarmId})`} strokeWidth="1.5" />
              <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
            </svg>
          </div>

          <div className="ab-orb ab-orb--bridge-4">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={`url(#${copperOrbGradId})`} stroke={`url(#${rimWarmId})`} strokeWidth="1.5" />
              <ellipse cx="33" cy="27" rx="12" ry="7" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.9" />
            </svg>
          </div>
        </div>

        <main className="ab-main">
          {/* ============ MOVEMENT 2: FOUR DISCIPLINES IN HARMONY ============ */}
          <section id="ab-sec-2" className="ab-disciplines" aria-labelledby="ab-disc-heading">
            <div className="ab-disc-copy">
              <div className="ab-disc-kicker">
                <span className="ab-disc-kicker-label">
                  {t('RAZLO DIGITAL — OUR DISCIPLINES', 'RAZLO DIGITAL — NOSSAS DISCIPLINAS')}
                </span>
                <span className="ab-disc-kicker-line" aria-hidden="true" />
              </div>

              <h2 id="ab-disc-heading" className="ab-disc-headline">
                <span className="line-top">{t('Four disciplines', 'Quatro disciplinas')}</span>
                <span className="line-italic">{t('in harmony.', 'em harmonia.')}</span>
              </h2>

              <p className="ab-disc-sub">
                {lang === 'pt' ? (
                  <>
                    Um estúdio criativo onde tecnologia,
                    <br />
                    narrativa e inovação se encontram.
                  </>
                ) : (
                  <>
                    A creative studio where technology,
                    <br />
                    storytelling and innovation meet.
                  </>
                )}
              </p>

              <button
                type="button"
                className="ab-disc-cta"
                onClick={() => setDrawerView({ kind: 'work' })}
              >
                <span>{t('Explore our work', 'Explorar o nosso trabalho')}</span>
                <svg className="ab-disc-cta-arrow" viewBox="0 0 36 16" fill="none" aria-hidden="true">
                  <line x1="1" y1="8" x2="33" y2="8" stroke="currentColor" strokeWidth="1.35" />
                  <polyline
                    points="26,2 33.5,8 26,14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Desktop Sculptural SVG Collage Layer (1600x900 Coordinate Space) */}
            <div className="ab-disc-collage" aria-label={t('Four creative disciplines showcase', 'Mostra das quatro disciplinas criativas')}>
              <svg
                className="ab-disc-svg"
                viewBox="0 0 1600 900"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id={ribbonTopGradId} x1="5%" y1="40%" x2="95%" y2="65%">
                    <stop offset="0%" stopColor="#fdf5eb" stopOpacity="0.25" />
                    <stop offset="32%" stopColor="#fbe9d6" stopOpacity="0.92" />
                    <stop offset="72%" stopColor="#f3d2b3" />
                    <stop offset="100%" stopColor="#e2b086" />
                  </linearGradient>

                  <linearGradient id={ribbonMidUpperGradId} x1="5%" y1="88%" x2="92%" y2="12%">
                    <stop offset="0%" stopColor="#fdf5eb" stopOpacity="0.35" />
                    <stop offset="28%" stopColor="#fae4cd" />
                    <stop offset="68%" stopColor="#e4b388" />
                    <stop offset="100%" stopColor="#c6885b" />
                  </linearGradient>

                  <linearGradient id={ribbonMidLowerGradId} x1="8%" y1="95%" x2="92%" y2="10%">
                    <stop offset="0%" stopColor="#fcead7" />
                    <stop offset="35%" stopColor="#f2cba5" />
                    <stop offset="72%" stopColor="#d5996c" />
                    <stop offset="100%" stopColor="#b57449" />
                  </linearGradient>

                  <linearGradient id={ribbonBottomCopperGradId} x1="5%" y1="92%" x2="94%" y2="15%">
                    <stop offset="0%" stopColor="#f1c59d" />
                    <stop offset="38%" stopColor="#d69c71" />
                    <stop offset="74%" stopColor="#b37144" />
                    <stop offset="100%" stopColor="#874f2a" />
                  </linearGradient>

                  <linearGradient id={vigWebId} x1="0%" y1="50%" x2="65%" y2="50%">
                    <stop offset="0%" stopColor="#110b07" stopOpacity="0.72" />
                    <stop offset="48%" stopColor="#110b07" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#110b07" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient id={vigBrandId} x1="0%" y1="55%" x2="65%" y2="45%">
                    <stop offset="0%" stopColor="#451604" stopOpacity="0.76" />
                    <stop offset="50%" stopColor="#7c2806" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#7c2806" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient id={vigCinemaId} x1="0%" y1="55%" x2="58%" y2="45%">
                    <stop offset="0%" stopColor="#0e0905" stopOpacity="0.82" />
                    <stop offset="52%" stopColor="#0e0905" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#0e0905" stopOpacity="0" />
                  </linearGradient>

                  <linearGradient id={vigAIId} x1="0%" y1="50%" x2="62%" y2="50%">
                    <stop offset="0%" stopColor="#1b1109" stopOpacity="0.82" />
                    <stop offset="50%" stopColor="#2c1c10" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2c1c10" stopOpacity="0" />
                  </linearGradient>

                  <clipPath id={clipWebId}>
                    <path d="M 1034,34 C 1220,18 1420,14 1612,18 L 1612,206 L 930,291 Q 901,295 908,266 L 1012,48 Q 1020,35 1034,34 Z" />
                  </clipPath>
                  <clipPath id={clipBrandId}>
                    <path d="M 974,289 L 1612,208 L 1612,418 L 836,498 L 943,310 Q 953,292 974,289 Z" />
                  </clipPath>
                  <clipPath id={clipCinemaId}>
                    <path d="M 792,501 L 1612,420 L 1612,628 L 636,775 L 758,524 Q 768,504 792,501 Z" />
                  </clipPath>
                  <clipPath id={clipAIId}>
                    <path d="M 914,689 L 1612,629 L 1612,864 C 1340,874 1050,872 834,866 Q 814,865 822,846 L 887,710 Q 896,691 914,689 Z" />
                  </clipPath>
                </defs>

                {/* Sweeping Silk/Sand Architectural Ribbons Behind Panels */}
                <g aria-hidden="true">
                  <path
                    d="M 992,38 C 1014,34 1034,34 1044,34 L 908,356 L 680,536 C 775,358 888,194 992,38 Z"
                    fill={`url(#${ribbonTopGradId})`}
                  />
                  <path
                    d="M 908,356 C 756,396 632,562 490,796 Q 458,850 434,884 C 520,868 606,834 696,760 L 870,515 L 908,356 Z"
                    fill={`url(#${ribbonMidUpperGradId})`}
                  />
                  <path
                    d="M 912,356 C 756,396 632,562 490,796 Q 458,850 434,884"
                    fill="none"
                    stroke="rgba(255, 250, 244, 0.78)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 744,545 C 620,572 528,708 446,872 C 538,854 612,824 676,772 L 774,620 L 744,545 Z"
                    fill={`url(#${ribbonMidLowerGradId})`}
                  />
                  <path
                    d="M 744,545 C 620,572 528,708 446,872"
                    fill="none"
                    stroke="rgba(255, 249, 242, 0.88)"
                    strokeWidth="1.6"
                  />
                </g>

                {/* Card 1 — Web Systems */}
                <g
                  className="ab-disc-card"
                  data-discipline="web"
                  tabIndex={0}
                  role="button"
                  aria-label="Web Systems — view discipline details"
                  onClick={() => setDrawerView({ kind: 'discipline', id: 'web' })}
                  onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'discipline', id: 'web' }))}
                >
                  <g clipPath={`url(#${clipWebId})`}>
                    <image
                      className="ab-disc-img"
                      href={DISCIPLINES.web.image}
                      x="772"
                      y="-32"
                      width="815"
                      height="365"
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <rect x="890" y="-10" width="725" height="310" fill={`url(#${vigWebId})`} />
                  </g>
                  <path
                    d="M 1612,18 C 1420,14 1220,18 1034,34 Q 1020,35 1012,48 L 908,266 Q 901,295 930,291 L 1612,206"
                    fill="none"
                    stroke="rgba(255, 248, 240, 0.9)"
                    strokeWidth="1.8"
                  />
                  <text x="1034" y="142" fontSize="34" className="ab-disc-title-svg">
                    {getDiscipline('web', lang).label}
                  </text>
                  <g transform="translate(1053, 178)">
                    <circle
                      className="ab-disc-arrow-circle"
                      cx="0"
                      cy="0"
                      r="19"
                      fill="rgba(18, 12, 8, 0.28)"
                      stroke="rgba(255,255,255,0.88)"
                      strokeWidth="1.25"
                    />
                    <g className="ab-disc-arrow-icon">
                      <line x1="-8" y1="0" x2="7" y2="0" stroke="#ffffff" strokeWidth="1.3" />
                      <polyline
                        points="2,-5 7.5,0 2,5"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>
                </g>

                {/* Card 2 — Brand Identity */}
                <g
                  className="ab-disc-card"
                  data-discipline="brand"
                  tabIndex={0}
                  role="button"
                  aria-label="Brand Identity — view discipline details"
                  onClick={() => setDrawerView({ kind: 'discipline', id: 'brand' })}
                  onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'discipline', id: 'brand' }))}
                >
                  <g clipPath={`url(#${clipBrandId})`}>
                    <image
                      className="ab-disc-img"
                      href={DISCIPLINES.brand.image}
                      x="825"
                      y="195"
                      width="795"
                      height="335"
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <rect x="825" y="195" width="795" height="315" fill={`url(#${vigBrandId})`} />
                  </g>
                  <path
                    d="M 1612,208 L 974,289 Q 953,292 943,310 L 836,498"
                    fill="none"
                    stroke="rgba(255, 248, 240, 0.92)"
                    strokeWidth="1.8"
                  />
                  <text x="964" y="380" fontSize="33.5" className="ab-disc-title-svg">
                    {getDiscipline('brand', lang).label}
                  </text>
                  <g transform="translate(983, 416)">
                    <circle
                      className="ab-disc-arrow-circle"
                      cx="0"
                      cy="0"
                      r="19"
                      fill="rgba(45, 14, 4, 0.25)"
                      stroke="rgba(255,255,255,0.88)"
                      strokeWidth="1.25"
                    />
                    <g className="ab-disc-arrow-icon">
                      <line x1="-8" y1="0" x2="7" y2="0" stroke="#ffffff" strokeWidth="1.3" />
                      <polyline
                        points="2,-5 7.5,0 2,5"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>
                </g>

                {/* Card 3 — Cinema & Motion */}
                <g
                  className="ab-disc-card"
                  data-discipline="cinema"
                  tabIndex={0}
                  role="button"
                  aria-label="Cinema & Motion — view discipline details"
                  onClick={() => setDrawerView({ kind: 'discipline', id: 'cinema' })}
                  onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'discipline', id: 'cinema' }))}
                >
                  <g clipPath={`url(#${clipCinemaId})`}>
                    <image
                      className="ab-disc-img"
                      href={DISCIPLINES.cinema.image}
                      x="635"
                      y="388"
                      width="985"
                      height="420"
                      preserveAspectRatio="xMidYMid slice"
                    />
                    <rect x="630" y="405" width="990" height="380" fill={`url(#${vigCinemaId})`} />
                  </g>
                  <path
                    d="M 1612,420 L 792,501 Q 768,504 758,524 L 636,775"
                    fill="none"
                    stroke="rgba(255, 248, 240, 0.92)"
                    strokeWidth="1.8"
                  />
                  <text x="785" y="601" fontSize="32.5" letterSpacing="-0.025em" className="ab-disc-title-svg">
                    {getDiscipline('cinema', lang).label}
                  </text>
                  <g transform="translate(805, 637)">
                    <circle
                      className="ab-disc-arrow-circle"
                      cx="0"
                      cy="0"
                      r="19"
                      fill="rgba(16, 10, 6, 0.35)"
                      stroke="rgba(255,255,255,0.88)"
                      strokeWidth="1.25"
                    />
                    <g className="ab-disc-arrow-icon">
                      <line x1="-8" y1="0" x2="7" y2="0" stroke="#ffffff" strokeWidth="1.3" />
                      <polyline
                        points="2,-5 7.5,0 2,5"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>
                </g>

                {/* Bottom Copper-Tan Ribbon */}
                <g aria-hidden="true">
                  <path
                    d="M 434,884 C 570,784 732,718 900,692 L 826,858 C 700,876 558,888 434,884 Z"
                    fill={`url(#${ribbonBottomCopperGradId})`}
                  />
                  <path
                    d="M 434,884 C 570,784 732,718 904,691"
                    fill="none"
                    stroke="rgba(255, 250, 244, 0.94)"
                    strokeWidth="2"
                  />
                </g>

                {/* Card 4 — AI Direction */}
                <g
                  className="ab-disc-card"
                  data-discipline="ai"
                  tabIndex={0}
                  role="button"
                  aria-label="AI Direction — view discipline details"
                  onClick={() => setDrawerView({ kind: 'discipline', id: 'ai' })}
                  onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'discipline', id: 'ai' }))}
                >
                  <g clipPath={`url(#${clipAIId})`}>
                    <image
                      className="ab-disc-img"
                      href={DISCIPLINES.ai.image}
                      x="795"
                      y="612"
                      width="825"
                      height="350"
                      preserveAspectRatio="xMidYMin slice"
                    />
                    <rect x="795" y="622" width="820" height="295" fill={`url(#${vigAIId})`} />
                  </g>
                  <path
                    d="M 1612,629 L 914,689 Q 896,691 887,710 L 822,846 Q 814,865 834,866 C 1050,872 1340,874 1612,864"
                    fill="none"
                    stroke="rgba(255, 248, 240, 0.94)"
                    strokeWidth="1.9"
                  />
                  <text x="930" y="766" fontSize="33.5" className="ab-disc-title-svg">
                    {getDiscipline('ai', lang).label}
                  </text>
                  <g transform="translate(949, 802)">
                    <circle
                      className="ab-disc-arrow-circle"
                      cx="0"
                      cy="0"
                      r="19"
                      fill="rgba(20, 12, 6, 0.3)"
                      stroke="rgba(255,255,255,0.88)"
                      strokeWidth="1.25"
                    />
                    <g className="ab-disc-arrow-icon">
                      <line x1="-8" y1="0" x2="7" y2="0" stroke="#ffffff" strokeWidth="1.3" />
                      <polyline
                        points="2,-5 7.5,0 2,5"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </div>

            {/* Mobile Stacked Discipline Cards (below 860px) */}
            <div className="ab-disc-mobile" aria-label={t('Four creative disciplines', 'Quatro disciplinas criativas')}>
              {DISCIPLINE_ORDER.map((key) => {
                const item = getDiscipline(key, lang);
                return (
                  <button
                    key={key}
                    type="button"
                    className="ab-disc-mob-card"
                    data-discipline={key}
                    onClick={() => setDrawerView({ kind: 'discipline', id: key })}
                  >
                    <img src={item.image} alt={item.label} loading="lazy" decoding="async" />
                    <div className="ab-disc-mob-overlay">
                      <span className="ab-disc-mob-title">{item.label}</span>
                      <span className="ab-disc-mob-circle" aria-hidden="true">
                        <ArrowRight size={15} strokeWidth={1.8} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ============ MOVEMENT 3: LESS NOISE. MORE SIGNAL. (ORBITAL SYSTEM) ============ */}
          <section id="ab-sec-3" className="ab-orbital-sec" aria-labelledby="ab-orbit-heading">
            <div className="ab-orbital-frame">
              <div className="ab-orbit-copy">
                <div className="ab-orbit-eyebrow">
                  <span className="ab-orbit-eyebrow-label">{t('OUR STUDIO', 'O NOSSO ESTÚDIO')}</span>
                  <span className="ab-orbit-eyebrow-line" aria-hidden="true" />
                </div>

                <h2 id="ab-orbit-heading" className="ab-orbit-headline">
                  <span className="line-top">{t('Less noise.', 'Menos ruído.')}</span>
                  <span className="line-italic">{t('More signal.', 'Mais sinal.')}</span>
                </h2>

                <p className="ab-orbit-body">
                  {lang === 'pt' ? (
                    <>
                      Um estúdio focado onde
                      <br />
                      criatividade, tecnologia e
                      <br />
                      visão humana avançam juntas.
                    </>
                  ) : (
                    <>
                      A focused studio where
                      <br />
                      creativity, technology and
                      <br />
                      human insight move together.
                    </>
                  )}
                </p>

                <button
                  type="button"
                  className="ab-orbit-cta"
                  onClick={() => setDrawerView({ kind: 'approach' })}
                >
                  <span>{t('Discover our approach', 'Descobrir a nossa abordagem')}</span>
                  <svg className="ab-orbit-cta-arrow" viewBox="0 0 24 14" fill="none" aria-hidden="true">
                    <line x1="1" y1="7" x2="21" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <polyline
                      points="15.5,2 21.5,7 15.5,12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Right Orbital Diagram Layer (1490x878 Exact Coordinate Space) */}
              <div className="ab-orbital-layer" aria-label="Four studio principles orbital diagram">
                <svg
                  className="ab-orbital-svg"
                  viewBox="0 0 1490 878"
                  preserveAspectRatio="xMidYMid meet"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <radialGradient id={orbHaloGradId} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#f2aa72" stopOpacity="0.45" />
                      <stop offset="48%" stopColor="#f6c499" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#fde4ce" stopOpacity="0" />
                    </radialGradient>

                    <radialGradient id={glassNodeFillId} cx="35%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.76" />
                      <stop offset="58%" stopColor="#fef4ea" stopOpacity="0.52" />
                      <stop offset="100%" stopColor="#f9dfc8" stopOpacity="0.34" />
                    </radialGradient>

                    <filter id={nodeShadowId} x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#b86b35" floodOpacity="0.13" />
                    </filter>

                    <filter id={orbShadowId} x="-35%" y="-35%" width="170%" height="170%">
                      <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#7c2f08" floodOpacity="0.32" />
                    </filter>

                    <clipPath id={clipCenterOrbId}>
                      <circle cx="1106" cy="408" r="127" />
                    </clipPath>

                    <linearGradient id={orbCopperId} x1="28" y1="20" x2="92" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F6B892" />
                      <stop offset="38%" stopColor="#C86D3B" />
                      <stop offset="72%" stopColor="#8A3E18" />
                      <stop offset="100%" stopColor="#EAA176" />
                    </linearGradient>

                    <linearGradient id={orbHiId} x1="28" y1="22" x2="80" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFD9C0" />
                      <stop offset="50%" stopColor="#D47B49" />
                      <stop offset="100%" stopColor="#9A481E" />
                    </linearGradient>

                    <linearGradient id={orbBladeId} x1="0" y1="0" x2="14" y2="16" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F5B48D" />
                      <stop offset="55%" stopColor="#C26434" />
                      <stop offset="100%" stopColor="#8C3E18" />
                    </linearGradient>

                    <clipPath id={orbIrisId}>
                      <circle cx="63" cy="45" r="16.2" />
                    </clipPath>

                    <filter id={razloGlowId} x="-25%" y="-25%" width="150%" height="150%">
                      <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1c0500" floodOpacity="0.65" />
                      <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#ffaa66" floodOpacity="0.35" />
                    </filter>

                    <radialGradient id={glassFrontSheenId} cx="32%" cy="24%" r="60%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                      <stop offset="38%" stopColor="#ffe0c2" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="1106" cy="408" r="295" fill={`url(#${orbHaloGradId})`} />
                  <circle cx="1106" cy="408" r="196" fill="none" stroke="rgba(255, 255, 255, 0.52)" strokeWidth="1.4" />
                  <circle cx="1106" cy="408" r="260" fill="none" stroke="rgba(232, 165, 118, 0.2)" strokeWidth="1.2" />
                  <circle cx="1106" cy="408" r="394" fill="none" stroke="rgba(226, 102, 38, 0.65)" strokeWidth="1.35" />

                  <circle cx="1384" cy="130" r="4.2" fill="#df5814" />
                  <circle cx="1384" cy="686" r="4.2" fill="#df5814" />
                  <circle cx="828" cy="686" r="4.2" fill="#df5814" />
                  <circle cx="828" cy="130" r="4.2" fill="#df5814" />

                  {/* Centerpiece: 3D Amber Sphere + Beveled Razlo R Shutter Iris */}
                  <g
                    className="ab-center-orb-group"
                    id="centerOrbBtn"
                    tabIndex={0}
                    role="button"
                    aria-label="Razlo Digital Core Philosophy"
                    onClick={() => setDrawerView({ kind: 'approach' })}
                    onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'approach' }))}
                  >
                    <circle cx="1106" cy="408" r="127" fill="#2c0b01" filter={`url(#${orbShadowId})`} />
                    <g clipPath={`url(#${clipCenterOrbId})`}>
                      <image
                        className="ab-orb-img"
                        href={ORB_AMBER_IMAGE}
                        x="978"
                        y="280"
                        width="256"
                        height="256"
                        preserveAspectRatio="xMidYMid slice"
                      />
                      <g
                        transform="translate(1106, 408) scale(1.68) translate(-60, -60)"
                        filter={`url(#${razloGlowId})`}
                      >
                        <path d="M28 24 L42 38 L42 74 L28 88 Z" fill={`url(#${orbCopperId})`} />
                        <path d="M28 91.5 L42 77.5 L42 99 L28 99 Z" fill={`url(#${orbHiId})`} />
                        <path
                          d="M31 20.5 L63 20.5 C79.5 20.5 91.5 31.2 91.5 45 C91.5 55.4 85 64 75.5 67.6 L70 59.5 C76.8 56.8 81.5 51.4 81.5 45 C81.5 35.8 73.2 29.2 63 29.2 L44.5 29.2 L31 20.5 Z"
                          fill={`url(#${orbHiId})`}
                        />
                        <path
                          d="M44.5 31.5 C46.8 29.8 54 27 63 27 C73.2 27 81.5 34.8 81.5 45 C81.5 55.2 73.2 63 63 63 C55.6 63 49.4 58.6 46.6 52.4 L51 50.2 C53.1 54.8 57.7 57.8 63 57.8 C70.3 57.8 76.2 52.1 76.2 45 C76.2 37.9 70.3 32.2 63 32.2 C57.2 32.2 52.3 35.8 50.6 41 Z"
                          fill={`url(#${orbCopperId})`}
                          opacity="0.95"
                        />
                        <path d="M45 64.5 L59 64.5 L92 99 L73.5 99 L45 70 Z" fill={`url(#${orbCopperId})`} />
                        <g clipPath={`url(#${orbIrisId})`}>
                          <g className="ab-razlo-iris-blades">
                            {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                              <path
                                key={deg}
                                d="M6.18 0.54 L3.99 4.75 L-0.55 15.79 A15.8 15.8 0 0 0 10.78 11.56 Z"
                                fill={idx % 2 === 0 ? `url(#${orbHiId})` : `url(#${orbBladeId})`}
                                transform={`translate(63 45) rotate(${deg})`}
                              />
                            ))}
                          </g>
                        </g>
                      </g>
                      <circle cx="1106" cy="408" r="127" fill={`url(#${glassFrontSheenId})`} pointerEvents="none" />
                    </g>
                    <circle
                      cx="1106"
                      cy="408"
                      r="126.5"
                      fill="none"
                      stroke="rgba(255, 224, 190, 0.44)"
                      strokeWidth="1.6"
                    />
                  </g>

                  {/* Node 1 (North): Clarity before ornament. */}
                  <g
                    className={cn('ab-orbit-node', activePillarId === 'clarity' && 'is-active')}
                    data-pillar="clarity"
                    tabIndex={0}
                    role="button"
                    aria-label="Clarity before ornament."
                    onClick={() => setDrawerView({ kind: 'pillar', id: 'clarity' })}
                    onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'pillar', id: 'clarity' }))}
                  >
                    <circle
                      className="ab-node-circle"
                      cx="1106"
                      cy="122"
                      r="112"
                      fill={`url(#${glassNodeFillId})`}
                      stroke="rgba(255, 255, 255, 0.9)"
                      strokeWidth="1.8"
                      filter={`url(#${nodeShadowId})`}
                    />
                    <g className="ab-node-content">
                      <g
                        transform="translate(1106, 76) scale(1.22)"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="-15" y="-12" width="30" height="21" rx="2.5" />
                        <line x1="-14" y1="3.5" x2="14" y2="3.5" strokeWidth="1.35" />
                        <line x1="0" y1="9" x2="0" y2="14.5" />
                        <line x1="-8" y1="14.5" x2="8" y2="14.5" />
                      </g>
                      <text x="1106" y="134" fontSize="29" className="ab-node-label">
                        {getPillar('clarity', lang).labelLines[0]}
                      </text>
                      <text x="1106" y="164" fontSize="25.5" className="ab-node-label">
                        {getPillar('clarity', lang).labelLines[1]}
                      </text>
                    </g>
                  </g>

                  {/* Node 2 (East): Built for everyday hands. */}
                  <g
                    className={cn('ab-orbit-node', activePillarId === 'hands' && 'is-active')}
                    data-pillar="hands"
                    tabIndex={0}
                    role="button"
                    aria-label="Built for everyday hands."
                    onClick={() => setDrawerView({ kind: 'pillar', id: 'hands' })}
                    onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'pillar', id: 'hands' }))}
                  >
                    <circle
                      className="ab-node-circle"
                      cx="1380"
                      cy="408"
                      r="112"
                      fill={`url(#${glassNodeFillId})`}
                      stroke="rgba(255, 255, 255, 0.9)"
                      strokeWidth="1.8"
                      filter={`url(#${nodeShadowId})`}
                    />
                    <g className="ab-node-content">
                      <g
                        transform="translate(1380, 358) scale(1.22)"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="-9.5" y="-15.5" width="19" height="31" rx="3" />
                        <line x1="-3.5" y1="-11.5" x2="3.5" y2="-11.5" strokeWidth="1.3" />
                        <circle cx="0" cy="11.2" r="1.1" fill="#df5814" stroke="none" />
                      </g>
                      <text x="1380" y="416" fontSize="28" className="ab-node-label">
                        {getPillar('hands', lang).labelLines[0]}
                      </text>
                      <text x="1380" y="446" fontSize="25" className="ab-node-label">
                        {getPillar('hands', lang).labelLines[1]}
                      </text>
                    </g>
                  </g>

                  {/* Node 3 (South): Tools follow direction. */}
                  <g
                    className={cn('ab-orbit-node', activePillarId === 'direction' && 'is-active')}
                    data-pillar="direction"
                    tabIndex={0}
                    role="button"
                    aria-label="Tools follow direction."
                    onClick={() => setDrawerView({ kind: 'pillar', id: 'direction' })}
                    onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'pillar', id: 'direction' }))}
                  >
                    <circle
                      className="ab-node-circle"
                      cx="1106"
                      cy="694"
                      r="112"
                      fill={`url(#${glassNodeFillId})`}
                      stroke="rgba(255, 255, 255, 0.9)"
                      strokeWidth="1.8"
                      filter={`url(#${nodeShadowId})`}
                    />
                    <g className="ab-node-content">
                      <g
                        transform="translate(1106, 644) scale(1.25)"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="0" cy="0" r="14.5" />
                        <polygon points="5.5,-5.5 2.2,2.2 -5.5,5.5 -2.2,-2.2" fill="none" stroke="#df5814" strokeWidth="1.65" />
                        <circle cx="0" cy="0" r="1.4" fill="#df5814" stroke="none" />
                      </g>
                      <text x="1106" y="702" fontSize="28" className="ab-node-label">
                        {getPillar('direction', lang).labelLines[0]}
                      </text>
                      <text x="1106" y="732" fontSize="25.5" className="ab-node-label">
                        {getPillar('direction', lang).labelLines[1]}
                      </text>
                    </g>
                  </g>

                  {/* Node 4 (West): Craft with purpose. */}
                  <g
                    className={cn('ab-orbit-node', activePillarId === 'craft' && 'is-active')}
                    data-pillar="craft"
                    tabIndex={0}
                    role="button"
                    aria-label="Craft with purpose."
                    onClick={() => setDrawerView({ kind: 'pillar', id: 'craft' })}
                    onKeyDown={(e) => onTriggerKeyDown(e, () => setDrawerView({ kind: 'pillar', id: 'craft' }))}
                  >
                    <circle
                      className="ab-node-circle"
                      cx="828"
                      cy="408"
                      r="112"
                      fill={`url(#${glassNodeFillId})`}
                      stroke="rgba(255, 255, 255, 0.9)"
                      strokeWidth="1.8"
                      filter={`url(#${nodeShadowId})`}
                    />
                    <g className="ab-node-content">
                      <g
                        transform="translate(828, 358) scale(1.22)"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.55"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="-13" y="-13" width="26" height="26" rx="2" />
                        <path d="M -8,-13 V -4 H 0 V -8 H 8 V 0 H 4 V 8 H 13" />
                        <path d="M -13,0 H -5 V 8 H -1 V 13" />
                        <path d="M -13,7 H -9" />
                        <path d="M 4,-13 V -9" />
                      </g>
                      <text x="828" y="416" fontSize="29" className="ab-node-label">
                        {getPillar('craft', lang).labelLines[0]}
                      </text>
                      <text x="828" y="446" fontSize="25.5" className="ab-node-label">
                        {getPillar('craft', lang).labelLines[1]}
                      </text>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            {/* Mobile Stacked Principles Grid (below 860px) */}
            <div className="ab-mobile-orbit-grid" aria-label={t('Studio principles', 'Princípios do estúdio')}>
              {PILLAR_MOBILE_ORDER.map((key) => {
                const p = getPillar(key, lang);
                return (
                  <button
                    key={key}
                    type="button"
                    className="ab-mobile-node-card"
                    data-pillar={key}
                    onClick={() => setDrawerView({ kind: 'pillar', id: key })}
                  >
                    {key === 'clarity' && (
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="26" height="18" rx="2.5" />
                        <line x1="16" y1="23" x2="16" y2="28" />
                        <line x1="10" y1="28" x2="22" y2="28" />
                      </svg>
                    )}
                    {key === 'hands' && (
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="8" y="3" width="16" height="26" rx="3" />
                        <circle cx="16" cy="24.5" r="1" fill="#df5814" stroke="none" />
                      </svg>
                    )}
                    {key === 'craft' && (
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="4" y="4" width="24" height="24" rx="2" />
                        <path d="M 9,4 V 13 H 16 V 9 H 23 V 17 H 19 V 23 H 28" />
                        <path d="M 4,16 H 12 V 23 H 16 V 28" />
                      </svg>
                    )}
                    {key === 'direction' && (
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="#df5814"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="16" cy="16" r="12" />
                        <polygon points="21,11 18,18 11,21 14,14" />
                      </svg>
                    )}
                    <span className="ab-mobile-node-title">
                      {p.labelLines[0]}
                      <br />
                      {p.labelLines[1]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ============ MOVEMENT 4: SCULPTURAL INVITATION STRIP ============ */}
          <section id="ab-sec-4" className="ab-invite">
            <div className="ab-invite-glass">
              <div>
                <p className="ab-manifesto-kicker">{t('Start a conversation', 'Iniciar conversa')}</p>
                <h2 className="ab-invite-h2">
                  {lang === 'pt' ? (
                    <>
                      Pronto para criar algo <em>inconfundível?</em>
                    </>
                  ) : (
                    <>
                      Ready to build something <em>unmistakable?</em>
                    </>
                  )}
                </h2>
              </div>

              <button
                type="button"
                className="ab-copper-pill"
                onClick={() => navigate('/contact')}
              >
                <span>{t('Book a discovery call', 'Agendar chamada')}</span>
                <span className="ab-pill-orb" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={2} />
                </span>
              </button>
            </div>
          </section>
        </main>
      </div>

      <SectionCompartment id="footer">
        <Footer />
      </SectionCompartment>

      {/* ============ UNIFIED SLIDE-OVER DISCIPLINE & APPROACH DRAWER ============ */}
      <div
        className={cn('ab-drawer-backdrop', drawerView && 'is-open')}
        aria-hidden={!drawerView}
        onClick={() => setDrawerView(null)}
      />
      <aside
        className={cn('ab-drawer', drawerView && 'is-open')}
        aria-hidden={!drawerView}
        inert={!drawerView}
        role="dialog"
        aria-modal="true"
        aria-labelledby="abDrawerHeading"
      >
        <div className="ab-drawer-header">
          <span className="ab-drawer-eyebrow">{drawerEyebrow}</span>
          <button
            type="button"
            className="ab-drawer-close"
            aria-label={t('Close panel', 'Fechar painel')}
            onClick={() => setDrawerView(null)}
          >
            <X size={18} strokeWidth={1.8} />
          </button>
        </div>

        <div className="ab-drawer-body">
          {drawerView?.kind === 'discipline' && (() => {
            const d = getDiscipline(drawerView.id, lang);
            return (
              <>
                <img className="ab-drawer-hero-img" src={d.image} alt={d.label} />
                <h2 className="ab-drawer-title" id="abDrawerHeading">
                  {d.titlePrefix}
                  <em>{d.titleItalic}</em>
                </h2>
                <p className="ab-drawer-desc">{d.desc}</p>
                <p className="ab-drawer-label">{t('Core Capabilities', 'Capacidades Principais')}</p>
                <ul className="ab-drawer-caps">
                  {d.capabilities.map((cap) => (
                    <li key={cap} className="ab-drawer-cap">
                      {cap}
                    </li>
                  ))}
                </ul>
                <div className="ab-drawer-actions">
                  <button
                    type="button"
                    className="ab-drawer-btn"
                    onClick={() => goToRoute('/contact')}
                  >
                    <span>{t('Start a project', 'Iniciar projeto')}</span>
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="ab-drawer-btn ab-drawer-btn--ghost"
                    onClick={() => goToRoute(d.route)}
                  >
                    <span>{d.routeLabel}</span>
                    <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </>
            );
          })()}

          {drawerView?.kind === 'work' && (
            <>
              <h2 className="ab-drawer-title" id="abDrawerHeading">
                {lang === 'pt' ? (
                  <>
                    Quatro disciplinas <em>em harmonia.</em>
                  </>
                ) : (
                  <>
                    Four disciplines <em>in harmony.</em>
                  </>
                )}
              </h2>
              <p className="ab-drawer-desc">
                {t(
                  'Explore our four integrated studio practices—each built to elevate the others into cohesive flagship experiences.',
                  'Explore as nossas quatro práticas integradas — cada uma pensada para elevar as outras em experiências coesas de referência.'
                )}
              </p>
              <div className="ab-drawer-stack">
                {DISCIPLINE_ORDER.map((key) => {
                  const d = getDiscipline(key, lang);
                  return (
                    <button
                      key={key}
                      type="button"
                      className="ab-drawer-card"
                      onClick={() => setDrawerView({ kind: 'discipline', id: key })}
                    >
                      <img src={d.image} alt={d.label} />
                      <div>
                        <h4>{d.label}</h4>
                        <p>{d.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="ab-drawer-actions">
                <button
                  type="button"
                  className="ab-drawer-btn"
                  onClick={() => goToRoute('/works')}
                >
                  <span>{t('Browse full archive', 'Explorar arquivo completo')}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="ab-drawer-btn ab-drawer-btn--ghost"
                  onClick={() => goToRoute('/contact')}
                >
                  <span>{t('Commission the studio', 'Contratar o estúdio')}</span>
                  <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </>
          )}

          {drawerView?.kind === 'pillar' && (() => {
            const p = getPillar(drawerView.id, lang);
            return (
              <>
                <h2 className="ab-drawer-title" id="abDrawerHeading">
                  {p.titlePrefix}
                  <em>{p.titleItalic}</em>
                </h2>
                <p className="ab-drawer-desc">{p.desc}</p>
                <p className="ab-drawer-label">{t('How It Shows Up', 'Como Se Aplica')}</p>
                <div className="ab-drawer-stack">
                  {p.points.map((pt) => (
                    <div key={pt} className="ab-pillar-card">
                      <p>{pt}</p>
                    </div>
                  ))}
                </div>
                <div className="ab-drawer-actions">
                  <button
                    type="button"
                    className="ab-drawer-btn"
                    onClick={() => setDrawerView({ kind: 'approach' })}
                  >
                    <span>{t('All four principles', 'Os quatro princípios')}</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="ab-drawer-btn ab-drawer-btn--ghost"
                    onClick={() => goToRoute('/contact')}
                  >
                    <span>{t('Book a discovery call', 'Agendar chamada')}</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                </div>
              </>
            );
          })()}

          {drawerView?.kind === 'approach' && (
            <>
              <h2 className="ab-drawer-title" id="abDrawerHeading">
                {lang === 'pt' ? (
                  <>
                    Menos ruído. <em>Mais sinal.</em>
                  </>
                ) : (
                  <>
                    Less noise. <em>More signal.</em>
                  </>
                )}
              </h2>
              <p className="ab-drawer-desc">
                {t(
                  'A focused studio where creativity, technology and human insight move together. Select any principle below to explore how we work.',
                  'Um estúdio focado onde criatividade, tecnologia e visão humana avançam juntas. Escolha qualquer princípio abaixo para ver como trabalhamos.'
                )}
              </p>
              <div className="ab-drawer-stack">
                {(['clarity', 'hands', 'direction', 'craft'] as PillarKey[]).map((key) => {
                  const p = getPillar(key, lang);
                  return (
                    <button
                      key={key}
                      type="button"
                      className="ab-pillar-card"
                      onClick={() => setDrawerView({ kind: 'pillar', id: key })}
                    >
                      <h4>
                        {p.titlePrefix}
                        {p.titleItalic}
                      </h4>
                      <p>{p.desc}</p>
                    </button>
                  );
                })}
              </div>
              <div className="ab-drawer-actions">
                <button
                  type="button"
                  className="ab-drawer-btn"
                  onClick={() => goToRoute('/contact')}
                >
                  <span>{t('Start a project', 'Iniciar projeto')}</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      </aside>

      {/* ============ STUDIO STORY REEL LIGHTBOX ============ */}
      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="ab-story-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={t('Watch Razlo Digital story reel', 'Ver vídeo institucional da Razlo Digital')}
            onClick={(e) => {
              if (e.target === e.currentTarget) setStoryOpen(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="ab-story-modal"
            >
              <button
                type="button"
                className="ab-story-close"
                aria-label={t('Close studio story video', 'Fechar vídeo institucional')}
                onClick={() => setStoryOpen(false)}
              >
                <X size={18} strokeWidth={2} />
              </button>

              <div className="ab-story-player">
                <CustomVideo
                  src="/videos/razlo-before-after-reel.mp4"
                  poster="/videos/razlo-before-after-poster.webp"
                  className="h-full w-full"
                  autoPlay
                  loop
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
