import { memo, useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionCompartment from '../components/SectionCompartment';
import Button from '../components/ui/razlo-button';
import { useCurtain } from '../components/Curtain';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { useLanguage } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';
import './Pricing.css';

const PricingDecor = memo(function PricingDecor({ uid }: { uid: string }) {
  const orbGradId = `pr-orb-${uid}`;
  const orbRimId = `pr-rim-${uid}`;
  return (
    <>
      <svg className="pr-svg-defs" aria-hidden="true">
        <defs>
          <radialGradient id={orbGradId} cx="32%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="46%" stopColor="#FCEAE0" stopOpacity="0.72" />
            <stop offset="82%" stopColor="#EDC3A6" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#D69468" stopOpacity="0.62" />
          </radialGradient>
          <linearGradient id={orbRimId} x1="12" y1="10" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D48452" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>

      {/* Architectural Decorative Copper Lines across the Pricing canvas */}
      <svg className="pr-waves" viewBox="0 0 1600 1200" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M -60 210 C 260 110, 560 40, 880 120 C 1180 195, 1410 130, 1660 45"
          fill="none"
          stroke="rgba(196, 90, 26, 0.24)"
          strokeWidth="1.25"
        />
        <path
          d="M -80 340 C 180 280, 420 390, 740 310 C 1060 230, 1340 285, 1660 210"
          fill="none"
          stroke="rgba(214, 126, 68, 0.18)"
          strokeWidth="1.1"
        />
        <path
          d="M -60 660 C 280 560, 620 710, 980 615 C 1270 538, 1470 580, 1660 650"
          fill="none"
          stroke="rgba(196, 90, 26, 0.2)"
          strokeWidth="1.2"
        />
        <path
          d="M -60 980 C 310 890, 690 1050, 1080 945 C 1320 880, 1500 915, 1660 985"
          fill="none"
          stroke="rgba(214, 126, 68, 0.22)"
          strokeWidth="1.25"
        />
        <path
          d="M 1180 -20 C 1340 180, 1490 420, 1420 820 C 1380 1010, 1290 1120, 1210 1220"
          fill="none"
          stroke="rgba(196, 90, 26, 0.16)"
          strokeWidth="1.1"
        />
        <path
          d="M 190 -20 C 80 240, 60 560, 155 920 C 190 1050, 240 1140, 290 1220"
          fill="none"
          stroke="rgba(214, 126, 68, 0.15)"
          strokeWidth="1.1"
        />
      </svg>
    </>
  );
});

const PricingOrbs = memo(function PricingOrbs({ uid }: { uid: string }) {
  const orbGradId = `pr-orb-${uid}`;
  const orbRimId = `pr-rim-${uid}`;
  return (
    <>
      <div className="pr-orb pr-orb--hero" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill={`url(#${orbGradId})`} stroke={`url(#${orbRimId})`} strokeWidth="1.5" />
          <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
        </svg>
      </div>
      <div className="pr-orb pr-orb--left" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill={`url(#${orbGradId})`} stroke={`url(#${orbRimId})`} strokeWidth="1.5" />
          <ellipse cx="33" cy="27" rx="13" ry="7.5" transform="rotate(-32 33 27)" fill="#FFFFFF" opacity="0.92" />
        </svg>
      </div>
    </>
  );
});

type Currency = 'USD' | 'AOA';
type PricingCategory = 'Web' | 'AI Media' | 'Video' | 'Graphic Design' | 'Partnership';

const CATEGORY_PT: Record<PricingCategory, string> = {
  Web: 'Web',
  'AI Media': 'Média IA',
  Video: 'Vídeo',
  'Graphic Design': 'Design Gráfico',
  Partnership: 'Parceria',
};

interface PricingPlan {
  name: string;
  priceUSD: number;
  features: string[];
  featuresPt: string[];
  note: string;
  notePt: string;
  isFeatured?: boolean;
  badgeLabel?: string;
  badgeLabelPt?: string;
}

const EXCHANGE_RATE = 950;
const PRICING_DATA: Record<PricingCategory, PricingPlan[]> = {
  Web: [
    {
      name: 'Starter',
      priceUSD: 50,
      note: 'Hawkers, vendors, individual pros',
      notePt: 'Vendedores locais, profissionais liberais',
      features: ['1-page landing site', 'Mobile responsive', 'WhatsApp + contact button', 'Google Maps embed', '1 revision round'],
      featuresPt: ['Landing page de 1 página', 'Responsivo para telemóvel', 'Botão WhatsApp + contacto', 'Mapa Google integrado', '1 ronda de revisões'],
    },
    {
      name: 'Essential',
      priceUSD: 300,
      note: 'Small businesses, clinics, cafés',
      notePt: 'Pequenos negócios, clínicas, cafés',
      features: ['Up to 5 pages', 'CMS (self-editable)', 'Basic SEO setup', 'Contact form', '2 revision rounds'],
      featuresPt: ['Até 5 páginas', 'CMS (editável por si)', 'Configuração SEO básica', 'Formulário de contacto', '2 rondas de revisões'],
    },
    {
      name: 'Professional',
      priceUSD: 520,
      note: 'Growing SMEs, restaurants, NGOs',
      notePt: 'PMEs em crescimento, restaurantes, ONGs',
      isFeatured: true,
      badgeLabel: 'Most popular',
      badgeLabelPt: 'Mais popular',
      features: ['Up to 15 pages', 'Motion / animations', 'Booking or catalog system', 'Full SEO + Analytics', '4 revision rounds'],
      featuresPt: ['Até 15 páginas', 'Motion e animações', 'Sistema de reservas ou catálogo', 'SEO completo + Analytics', '4 rondas de revisões'],
    },
    {
      name: 'Enterprise',
      priceUSD: 750,
      note: 'Corporates, banks, large brands',
      notePt: 'Empresas, bancos, grandes marcas',
      features: ['Unlimited pages', 'E-commerce or dashboard', 'API integrations', 'Multilingual (PT/EN)', '3-month support'],
      featuresPt: ['Páginas ilimitadas', 'E-commerce ou painel', 'Integrações de API', 'Multilíngue (PT/EN)', '3 meses de suporte'],
    },
  ],
  'AI Media': [
    {
      name: 'Spark',
      priceUSD: 50,
      note: 'Instagram / TikTok starters',
      notePt: 'Iniciantes no Instagram / TikTok',
      features: ['5 AI short-form videos', 'AI voiceover (PT or EN)', 'Branded captions', '1 revision per video'],
      featuresPt: ['5 vídeos curtos com IA', 'Locução IA (PT ou EN)', 'Legendas com a marca', '1 revisão por vídeo'],
    },
    {
      name: 'Social',
      priceUSD: 350,
      note: 'Active brand social channels',
      notePt: 'Canais sociais ativos de marcas',
      features: ['12 AI videos (mixed formats)', 'AI-generated imagery pack', 'Trend-aligned formats', '2 revision rounds'],
      featuresPt: ['12 vídeos IA (formatos mistos)', 'Pacote de imagens geradas por IA', 'Formatos alinhados às tendências', '2 rondas de revisões'],
    },
    {
      name: 'Campaign',
      priceUSD: 520,
      note: 'Product launches, activations',
      notePt: 'Lançamentos de produto, ativações',
      isFeatured: true,
      badgeLabel: 'Best value',
      badgeLabelPt: 'Melhor valor',
      features: ['30 mixed content pieces', '1 hero AI film (60–90s)', 'Content calendar + strategy', 'Platform formatting included', '3 revision rounds'],
      featuresPt: ['30 peças de conteúdo variadas', '1 filme principal IA (60–90s)', 'Calendário + estratégia de conteúdo', 'Adaptação por plataforma incluída', '3 rondas de revisões'],
    },
    {
      name: 'Production',
      priceUSD: 700,
      note: 'Agencies, major brands',
      notePt: 'Agências, grandes marcas',
      features: ['60+ pieces (full month)', '3 hero films up to 3 min', 'AI brand universe build', 'Full distribution strategy', 'Unlimited revisions'],
      featuresPt: ['60+ peças (mês completo)', '3 filmes principais até 3 min', 'Universo visual da marca com IA', 'Estratégia completa de distribuição', 'Revisões ilimitadas'],
    },
  ],
  Video: [
    {
      name: 'Cut',
      priceUSD: 50,
      note: 'Raw footage that needs polish',
      notePt: 'Material bruto que precisa de acabamento',
      features: ['Up to 3 min final cut', 'Color grading', 'Basic audio cleanup', '1 export format'],
      featuresPt: ['Corte final até 3 min', 'Correção de cor', 'Limpeza básica de áudio', '1 formato de exportação'],
    },
    {
      name: 'Edit',
      priceUSD: 250,
      note: 'Brand videos, event recaps',
      notePt: 'Vídeos de marca, resumos de eventos',
      features: ['Up to 8 min final runtime', 'Pro color grading', 'Sound design', 'VFX cleanup (10 shots)', '2 export formats'],
      featuresPt: ['Duração final até 8 min', 'Color grading profissional', 'Sound design', 'Limpeza VFX (10 planos)', '2 formatos de exportação'],
    },
    {
      name: 'Shoot',
      priceUSD: 550,
      note: 'Brand films, product films',
      notePt: 'Filmes de marca e produto',
      isFeatured: true,
      badgeLabel: 'Most popular',
      badgeLabelPt: 'Mais popular',
      features: ['1-day shoot in Luanda', 'Location scouting', 'Full post-production', 'BTS content pack', 'Delivery in 10 days'],
      featuresPt: ['1 dia de rodagem em Luanda', 'Pesquisa de localizações', 'Pós-produção completa', 'Pacote de bastidores (BTS)', 'Entrega em 10 dias'],
    },
    {
      name: 'Feature',
      priceUSD: 875,
      note: 'Documentaries, corporate films',
      notePt: 'Documentários, filmes institucionais',
      features: ['Multi-day production', 'Drone coverage', 'AI-enhanced VFX', 'Original / licensed score', 'Full rights transfer'],
      featuresPt: ['Produção em vários dias', 'Cobertura aérea com drone', 'VFX melhorado por IA', 'Banda sonora original / licenciada', 'Transferência total de direitos'],
    },
  ],
  'Graphic Design': [
    {
      name: 'Mark',
      priceUSD: 50,
      note: 'Startups needing something fast',
      notePt: 'Startups que precisam de rapidez',
      features: ['1 logo concept', '2 color variants', 'PNG + SVG files', '1 revision round'],
      featuresPt: ['1 conceito de logótipo', '2 variantes de cor', 'Ficheiros PNG + SVG', '1 ronda de revisões'],
    },
    {
      name: 'Identity',
      priceUSD: 100,
      note: 'New businesses, personal brands',
      notePt: 'Novos negócios, marcas pessoais',
      features: ['Logo suite (3 variants)', 'Typography system', 'Color palette', 'Business card design', 'All source files'],
      featuresPt: ['Suite de logótipo (3 variantes)', 'Sistema tipográfico', 'Paleta de cores', 'Cartão de visita', 'Todos os ficheiros fonte'],
    },
    {
      name: 'System',
      priceUSD: 140,
      note: 'Scaling businesses, retail',
      notePt: 'Negócios em escala, retalho',
      isFeatured: true,
      badgeLabel: 'Most complete',
      badgeLabelPt: 'Mais completo',
      features: ['Full brand guidelines PDF', 'Logo suite (5 variants)', 'Stationery set', 'Social template kit (12)', 'Brand voice guide', '3 revision rounds'],
      featuresPt: ['Manual completo da marca em PDF', 'Suite de logótipo (5 variantes)', 'Conjunto de papelaria', 'Kit de templates sociais (12)', 'Guia de tom de voz', '3 rondas de revisões'],
    },
    {
      name: 'Rebrand',
      priceUSD: 175,
      note: 'Established brands needing a refresh',
      notePt: 'Marcas estabelecidas em renovação',
      features: ['Brand audit + competitor analysis', 'Full identity overhaul', 'Digital + print asset library', 'Signage / environmental design', '3-month consistency support'],
      featuresPt: ['Auditoria da marca + análise de concorrência', 'Renovação completa da identidade', 'Biblioteca digital + impressão', 'Sinalética / design ambiental', '3 meses de acompanhamento'],
    },
  ],
  Partnership: [],
};

const CATEGORIES = Object.keys(PRICING_DATA) as PricingCategory[];

const modPr = (n: number, m: number) => ((n % m) + m) % m;

function formatKwanza(amount: number) {
  const grouped = new Intl.NumberFormat('pt-AO', {
    maximumFractionDigits: 0,
  })
    .format(Math.round(amount))
    .replace(/(\d)\s+(?=\d)/g, '$1.');
  return `${grouped} Kz`;
}

function formatPrice(priceUSD: number, currency: Currency) {
  if (currency === 'AOA') return formatKwanza(priceUSD * EXCHANGE_RATE);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(priceUSD);
}

export default function Pricing() {
  const { lang, t } = useLanguage();

  useDocumentMeta(
    t(
      'Pricing — Affordable Web Design & Branding in Angola | Razlo.digital',
      'Preços — Criação de Sites, Vídeo e Branding em Angola | Razlo.digital'
    ),
    t(
      'Transparent web design, video, AI media, and branding pricing in Angola. Plans starting from $50 with no hidden fees.',
      'Preços transparentes para criação de sites, vídeo, média com IA e branding em Angola. Planos a partir de $50 sem custos ocultos.'
    ),
    '/pricing'
  );

  const uid = useId().replace(/:/g, '');
  const orbGradId = `pr-orb-${uid}`;
  const orbRimId = `pr-rim-${uid}`;
  const [currency, setCurrency] = useState<Currency>('USD');
  const [category, setCategory] = useState<PricingCategory>('Web');
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 767 : false
  );
  const [mobileSlideIdx, setMobileSlideIdx] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slideCentersRef = useRef<number[]>([]);
  const scrollRafRef = useRef<number>(0);

  const { navigate } = useCurtain();

  const measureSlideCenters = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      slideCentersRef.current = [];
      return;
    }
    const trackLeft = track.offsetLeft;
    slideCentersRef.current = slideRefs.current.map((slide) =>
      slide ? slide.offsetLeft - trackLeft + slide.offsetWidth * 0.5 : NaN
    );
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setMobileSlideIdx(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
    if (isMobileViewport) {
      const raf = window.requestAnimationFrame(measureSlideCenters);
      return () => window.cancelAnimationFrame(raf);
    }
    return undefined;
  }, [category, isMobileViewport, measureSlideCenters]);

  useEffect(() => {
    if (!isMobileViewport) return;
    const onResize = () => measureSlideCenters();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [isMobileViewport, measureSlideCenters]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  const mobileSlideCount = category === 'Partnership' ? 3 : PRICING_DATA[category].length;
  slideRefs.current.length = mobileSlideCount;

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      if (mobileSlideCount <= 0) return;
      const clamped = modPr(targetIdx, mobileSlideCount);
      setMobileSlideIdx(clamped);
      const track = trackRef.current;
      const slide = slideRefs.current[clamped];
      if (!track || !slide) return;
      const targetLeft =
        clamped === 0 ? 0 : Math.max(0, slide.offsetLeft - track.offsetLeft - 20);
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    },
    [mobileSlideCount]
  );

  const handleTrackScroll = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const track = trackRef.current;
      if (!track) return;
      if (slideCentersRef.current.length !== slideRefs.current.length) {
        measureSlideCenters();
      }
      const targetX = track.scrollLeft + track.clientWidth * 0.36;
      const centers = slideCentersRef.current;
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let idx = 0; idx < centers.length; idx++) {
        const center = centers[idx];
        if (!Number.isFinite(center)) continue;
        const d = Math.abs(center - targetX);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      }
      setMobileSlideIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    });
  }, [measureSlideCenters]);

  return (
    <div className="pr">
      <Navbar />

      <PricingDecor uid={uid} />

      <main className="pr-main">
        {/* Soft Floating Porcelain Orbs */}
        <PricingOrbs uid={uid} />

        {/* ============ CENTERED EDITORIAL OPENING ============ */}
        <header className="pr-header">
          <p className="pr-kicker">
            <span className="pr-kicker-dot" aria-hidden="true" />
            <span>{t('Razlo.digital / Investment', 'Razlo.digital / Investimento')}</span>
          </p>

          <h1 className="pr-h1">
            {t('Simple,', 'Preços')}{' '}
            <span className="pr-pill">
              <em>{t('transparent', 'simples')}</em>
            </span>{' '}
            {t('pricing.', 'e transparentes.')}
          </h1>

          <p className="pr-lede">
            {t(
              'Clear pricing built for growing brands. Choose a starting point, then shape the details around your goals.',
              'Preços claros pensados para marcas em crescimento. Escolha um ponto de partida e ajustamos os detalhes aos seus objetivos.'
            )}
          </p>
        </header>

        {/* ============ CONTROLS BAR ============ */}
        <div className="pr-controls">
          <div className="pr-cats" role="tablist" aria-label={t('Pricing categories', 'Categorias de preço')}>
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={cn('pr-cat', active && 'pr-cat-on')}
                >
                  {lang === 'pt' ? CATEGORY_PT[item] : item}
                </button>
              );
            })}
          </div>

          <div className="pr-currency" role="group" aria-label={t('Currency selector', 'Seletor de moeda')}>
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn('pr-cur-btn', currency === 'USD' && 'is-active')}
              aria-pressed={currency === 'USD'}
            >
              USD
            </button>
            <button
              type="button"
              onClick={() => setCurrency('AOA')}
              className={cn('pr-cur-btn', currency === 'AOA' && 'is-active')}
              aria-pressed={currency === 'AOA'}
            >
              AOA
            </button>
            <span className="pr-cur-tag">{t('currency', 'moeda')}</span>
          </div>
        </div>

        <p className="pr-rate-note">
          {t(
            'AOA prices use a reference rate of 950 Kz per USD.',
            'Os preços em AOA usam um câmbio de referência de 950 Kz por USD.'
          )}
        </p>

        {/* ============ 4-COLUMN TIER GRID OR MOBILE HORIZONTAL SNAP CAROUSEL ============ */}
        {isMobileViewport ? (
          <section
            key={`mob-${category}`}
            className="pr-mobile-wrap"
            aria-label={t(`${category} pricing plans`, `Planos de ${CATEGORY_PT[category]}`)}
          >
            <div
              ref={trackRef}
              className="pr-carousel-track"
              onScroll={handleTrackScroll}
              role="region"
              aria-roledescription="carousel"
            >
              {category === 'Partnership' ? (
                <>
                  {[0, 1, 2].map((slideIdx) => (
                    <div
                      key={slideIdx}
                      ref={(el) => {
                        slideRefs.current[slideIdx] = el;
                      }}
                      className="pr-carousel-slide"
                    >
                      {slideIdx === 0 && (
                        <article className="pr-card is-featured pr-carousel-card">
                          <div className="pr-card-top">
                            <div className="pr-card-head">
                              <span className="pr-card-kicker">{t('Partnership', 'Parceria')}</span>
                              <span className="pr-card-badge">{t('Cohort', 'Ciclo')}</span>
                            </div>
                            <h2 className="pr-card-title">
                              {t('Equity & revenue-share', 'Participação & receita')}
                            </h2>
                            <p className="pr-card-note">
                              {t('For early-stage startups & growth brands', 'Startups & marcas em crescimento')}
                            </p>
                            <div className="pr-card-rule" />
                            <p className="pr-partner-slide-body">
                              {t(
                                'We invest our design, engineering, and storytelling power for shared upside. Only 2–3 partner brands per cohort.',
                                'Investimos design, engenharia e narrativa em troca de receita partilhada. Apenas 2 a 3 parceiros por ciclo.'
                              )}
                            </p>
                          </div>
                          <button
                            type="button"
                            className="pr-card-cta is-featured"
                            onClick={() => navigate('/contact?category=Partnership')}
                          >
                            <span>{t('Apply for partnership', 'Candidatar-se')}</span>
                            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                          </button>
                        </article>
                      )}
                      {slideIdx === 1 && (
                        <article className="pr-card pr-carousel-card">
                          <div className="pr-card-top">
                            <div className="pr-card-head">
                              <span className="pr-card-kicker">{t('Partnership · 02', 'Parceria · 02')}</span>
                            </div>
                            <h2 className="pr-card-title">{t('What we bring', 'O que trazemos')}</h2>
                            <div className="pr-card-rule" />
                            <ul className="pr-card-features">
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('Full digital design & branding', 'Design digital e branding completo')}</span></li>
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('Production-grade React/Next.js code', 'Código React/Next.js de produção')}</span></li>
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('AI content engine & video strategy', 'Motor de conteúdo IA e estratégia de vídeo')}</span></li>
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('Ongoing optimization & support', 'Otimização e acompanhamento contínuo')}</span></li>
                            </ul>
                          </div>
                          <button
                            type="button"
                            className="pr-card-cta"
                            onClick={() => navigate('/contact?category=Partnership')}
                          >
                            <span>{t('Apply for partnership', 'Candidatar-se')}</span>
                            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                          </button>
                        </article>
                      )}
                      {slideIdx === 2 && (
                        <article className="pr-card pr-carousel-card">
                          <div className="pr-card-top">
                            <div className="pr-card-head">
                              <span className="pr-card-kicker">{t('Partnership · 03', 'Parceria · 03')}</span>
                            </div>
                            <h2 className="pr-card-title">{t('Who qualifies', 'Quem se qualifica')}</h2>
                            <div className="pr-card-rule" />
                            <ul className="pr-card-features">
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('Clear validation or traction', 'Validação clara ou tração inicial')}</span></li>
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('Dedicated team in Angola or remote', 'Equipa dedicada em Angola ou remota')}</span></li>
                              <li><Check size={13} strokeWidth={2.2} /><span>{t('High-growth digital or consumer model', 'Modelo de alto crescimento')}</span></li>
                            </ul>
                          </div>
                          <button
                            type="button"
                            className="pr-card-cta"
                            onClick={() => navigate('/contact?category=Partnership')}
                          >
                            <span>{t('Apply for partnership', 'Candidatar-se')}</span>
                            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                          </button>
                        </article>
                      )}
                    </div>
                  ))}
                </>
              ) : (
                PRICING_DATA[category].map((plan, slideIdx) => {
                  const featured = Boolean(plan.isFeatured);
                  const formattedPrice = formatPrice(plan.priceUSD, currency);
                  const catDisplay = lang === 'pt' ? CATEGORY_PT[category] : category;
                  const badgeDisplay = lang === 'pt' ? plan.badgeLabelPt : plan.badgeLabel;
                  const noteDisplay = lang === 'pt' ? plan.notePt : plan.note;
                  const featuresList = lang === 'pt' ? plan.featuresPt : plan.features;
                  return (
                    <div
                      key={plan.name}
                      ref={(el) => {
                        slideRefs.current[slideIdx] = el;
                      }}
                      className="pr-carousel-slide"
                    >
                      <article className={cn('pr-card pr-carousel-card', featured && 'is-featured')}>
                        <div className="pr-card-top">
                          <div className="pr-card-head">
                            <span className="pr-card-kicker">
                              {catDisplay} · {t('Plan', 'Plano')}
                            </span>
                            {featured && badgeDisplay && (
                              <span className="pr-card-badge">{badgeDisplay}</span>
                            )}
                          </div>

                          <h2 className="pr-card-title">{plan.name}</h2>
                          <p className="pr-card-price">{formattedPrice}</p>
                          <p className="pr-card-note">{noteDisplay}</p>

                          <div className="pr-card-rule" />

                          <ul className="pr-card-features">
                            {featuresList.map((feature) => (
                              <li key={feature}>
                                <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          className={cn('pr-card-cta', featured && 'is-featured')}
                          onClick={() =>
                            navigate(
                              `/contact?plan=${encodeURIComponent(plan.name)}&category=${encodeURIComponent(category)}`
                            )
                          }
                        >
                          <span>{t('Start with this plan', 'Começar com este plano')}</span>
                          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                        </button>
                      </article>
                    </div>
                  );
                })
              )}
            </div>

            <div className="pr-carousel-controls" role="group" aria-label={t('Pricing slides', 'Navegação de planos')}>
              <button
                type="button"
                className="razlo-glass-control pr-carousel-arrow"
                aria-label={t('Previous plan', 'Plano anterior')}
                onClick={() => scrollToSlide(mobileSlideIdx - 1)}
              >
                <span><ChevronLeft size={17} strokeWidth={1.9} /></span>
              </button>

              <div className="pr-carousel-dots" aria-hidden="true">
                {Array.from({ length: mobileSlideCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    tabIndex={-1}
                    className={cn('pr-carousel-dot', idx === mobileSlideIdx && 'is-active')}
                    onClick={() => scrollToSlide(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="razlo-glass-control pr-carousel-arrow"
                aria-label={t('Next plan', 'Próximo plano')}
                onClick={() => scrollToSlide(mobileSlideIdx + 1)}
              >
                <span><ChevronRight size={17} strokeWidth={1.9} /></span>
              </button>
            </div>
          </section>
        ) : (
          <LazyMotion features={domAnimation} strict>
          <AnimatePresence mode="wait" initial={false}>
            {category === 'Partnership' ? (
            <m.section
              key="partnership"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pr-partner"
            >
              <div className="pr-partner-main">
                <div className="pr-partner-rule" />
                <h2>
                  {t(
                    'Equity & revenue-share partnerships.',
                    'Parcerias por participação ou partilha de receita.'
                  )}
                </h2>
                <p className="pr-partner-sub">
                  {t(
                    'For early-stage startups and high-growth brands',
                    'Para startups em fase inicial e marcas em rápido crescimento'
                  )}
                </p>
                <p className="pr-partner-body">
                  {t(
                    'We invest our design, engineering, and storytelling power in exchange for equity or shared upside. We only take 2–3 partner brands per cohort to ensure deep focus.',
                    'Investimos o nosso poder de design, engenharia e narrativa em troca de participação ou receita partilhada. Aceitamos apenas 2 a 3 marcas parceiras por ciclo para garantir foco total.'
                  )}
                </p>
                <Button variant="copper" size="lg" onClick={() => navigate('/contact?category=Partnership')}>
                  {t('Apply for partnership', 'Candidatar-se a parceria')} <ArrowUpRight size={15} />
                </Button>
              </div>

              <div className="pr-partner-cards">
                <div className="pr-partner-card">
                  <h3>{t('What we bring', 'O que trazemos')}</h3>
                  <ul>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('Full digital design & branding', 'Design digital e branding completo')}
                    </li>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('Production-grade React/Next.js code', 'Código React/Next.js pronto para produção')}
                    </li>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('AI content engine & video strategy', 'Motor de conteúdo IA e estratégia de vídeo')}
                    </li>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('Ongoing optimization & maintenance', 'Otimização e manutenção contínua')}
                    </li>
                  </ul>
                </div>
                <div className="pr-partner-card">
                  <h3>{t('Who qualifies', 'Quem se qualifica')}</h3>
                  <ul>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('Clear market validation or initial traction', 'Validação clara de mercado ou tração inicial')}
                    </li>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('Dedicated founding team in Angola or remote', 'Equipa fundadora dedicada em Angola ou remota')}
                    </li>
                    <li>
                      <span className="pr-partner-mark">✦</span>{' '}
                      {t('High-growth digital or consumer model', 'Modelo digital ou de consumo de alto crescimento')}
                    </li>
                  </ul>
                </div>
              </div>
            </m.section>
          ) : (
            <m.section
              key={category}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pr-grid"
              aria-label={t(`${category} pricing plans`, `Planos de ${CATEGORY_PT[category]}`)}
            >
              {PRICING_DATA[category].map((plan) => {
                const featured = Boolean(plan.isFeatured);
                const formattedPrice = formatPrice(plan.priceUSD, currency);
                const catDisplay = lang === 'pt' ? CATEGORY_PT[category] : category;
                const badgeDisplay = lang === 'pt' ? plan.badgeLabelPt : plan.badgeLabel;
                const noteDisplay = lang === 'pt' ? plan.notePt : plan.note;
                const featuresList = lang === 'pt' ? plan.featuresPt : plan.features;
                return (
                  <article
                    key={plan.name}
                    className={cn('pr-card', featured && 'is-featured')}
                  >
                    <div className="pr-card-top">
                      <div className="pr-card-head">
                        <span className="pr-card-kicker">
                          {catDisplay} · {t('Plan', 'Plano')}
                        </span>
                        {featured && badgeDisplay && (
                          <span className="pr-card-badge">{badgeDisplay}</span>
                        )}
                      </div>

                      <h2 className="pr-card-title">{plan.name}</h2>
                      <p className="pr-card-price">{formattedPrice}</p>
                      <p className="pr-card-note">{noteDisplay}</p>

                      <div className="pr-card-rule" />

                      <ul className="pr-card-features">
                        {featuresList.map((feature) => (
                          <li key={feature}>
                            <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      className={cn('pr-card-cta', featured && 'is-featured')}
                      onClick={() =>
                        navigate(
                          `/contact?plan=${encodeURIComponent(plan.name)}&category=${encodeURIComponent(category)}`
                        )
                      }
                    >
                      <span>{t('Start with this plan', 'Começar com este plano')}</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </m.section>
          )}
          </AnimatePresence>
          </LazyMotion>
        )}

        {/* ============ BOTTOM CONSULTATION BAND ============ */}
        <section className="pr-unsure">
          <div className="pr-unsure-orb" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill={`url(#${orbGradId})`} stroke={`url(#${orbRimId})`} strokeWidth="1.5" />
            </svg>
          </div>

          <div className="pr-unsure-copy">
            <p className="pr-unsure-k">{t('Not sure which tier?', 'Indeciso sobre o plano?')}</p>
            <h2 className="pr-unsure-h">
              {lang === 'pt' ? (
                <>
                  Vamos conversar <em>juntos.</em>
                </>
              ) : (
                <>
                  Let&apos;s talk it <em>through.</em>
                </>
              )}
            </h2>
            <p className="pr-unsure-lede">
              {t(
                "Book a free 15-minute discovery call. We'll help you pick the right plan.",
                'Agende uma chamada gratuita de 15 minutos. Ajudamos a escolher o plano certo.'
              )}
            </p>
          </div>

          <button
            type="button"
            className="pr-unsure-cta"
            onClick={() => navigate('/contact')}
          >
            <span>{t('Book a discovery call', 'Agendar chamada')}</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </section>
      </main>

      <SectionCompartment id="footer">
        <Footer />
      </SectionCompartment>
    </div>
  );
}
