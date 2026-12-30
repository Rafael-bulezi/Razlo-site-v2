import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight, Film, Play, Volume2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionCompartment from '../components/SectionCompartment';
import ProjectDetail from '../components/Works/ProjectDetail';
import VideoMarquee from '../components/Videos/VideoMarquee';
import { useCurtain } from '../components/Curtain';
import {
  MARQUEE_ROW_1_IDS,
  MARQUEE_ROW_2_IDS,
  VIDEO_CATEGORIES,
  VIDEO_PROJECTS,
  isDirectVideoUrl,
  isYouTubeUrl,
} from '../data/projects';
import { Project, VideoCategory } from '../types/project';
import { optimizeCloudinaryUrl } from '../lib/utils';
import { useDocumentMeta } from '../lib/useDocumentMeta';
import { isScrollLocked, lockBodyScroll } from '../lib/scrollLock';
import { useLanguage } from '../i18n/LanguageContext';
import './Videos.css';

interface ArchiveCardProps {
  project: Project;
  prefersReducedMotion: boolean;
  onSelect: (project: Project) => void;
}

function VideoArchiveCard({ project, prefersReducedMotion, onSelect }: ArchiveCardProps) {
  const { localizeProject, videoCatLabel, t } = useLanguage();
  const localized = localizeProject(project);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const isDirect = isDirectVideoUrl(project.videoUrl);
  const isYT = Boolean(project.videoUrl && isYouTubeUrl(project.videoUrl));

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !isDirect) return;
    if (hovered && !prefersReducedMotion && !isScrollLocked()) {
      if (!vid.getAttribute('src') && project.videoUrl) {
        vid.setAttribute('src', project.videoUrl);
        vid.load();
      }
      vid.play().catch(() => {});
    } else {
      if (!vid.paused) vid.pause();
      if (vid.getAttribute('src')) {
        vid.removeAttribute('src');
        vid.load();
      }
    }
  }, [hovered, isDirect, prefersReducedMotion, project.videoUrl]);

  const badgeText = isDirect
    ? project.videoSubcategory
      ? videoCatLabel(project.videoSubcategory)
      : t('Reel', 'Reel')
    : isYT
      ? 'YouTube'
      : t('Film', 'Filme');

  return (
    <button
      type="button"
      className={`vd-arch-card${isDirect ? ' is-direct' : ' is-external'}`}
      aria-label={t(`Open ${localized.title}`, `Abrir ${localized.title}`)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => onSelect(project)}
    >
      <div className="vd-arch-media">
        {!isDirect && (
          <img
            src={optimizeCloudinaryUrl(project.image, 720)}
            alt=""
            aria-hidden="true"
            className="vd-arch-bg"
            loading="lazy"
            decoding="async"
          />
        )}
        <img
          src={optimizeCloudinaryUrl(project.image, 720)}
          alt={`${localized.title} — ${badgeText}`}
          className="vd-arch-fg"
          loading="lazy"
          decoding="async"
        />
        {isDirect && !prefersReducedMotion && (
          <video
            ref={videoRef}
            poster={optimizeCloudinaryUrl(project.image, 720)}
            muted
            loop
            playsInline
            preload="none"
            className={`vd-arch-video${hovered ? ' is-playing' : ''}`}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="vd-arch-scrim" aria-hidden="true" />

      <div className="vd-arch-top">
        <span className="vd-arch-badge">
          {!isDirect && <Film size={10} strokeWidth={2} aria-hidden="true" />}
          <span>{badgeText}</span>
        </span>
        <span className="vd-arch-year">{project.year}</span>
      </div>

      <span className="vd-arch-center-play" aria-hidden="true">
        <Play size={18} fill="currentColor" strokeWidth={0} />
      </span>

      <div className="vd-arch-meta">
        <h3>{localized.title}</h3>
        <span className="vd-arch-sub">
          {project.videoSubcategory ? videoCatLabel(project.videoSubcategory) : t('Film', 'Filme')}
        </span>
      </div>
    </button>
  );
}

export default function Videos() {
  const { lang, t, videoCatLabel, localizeProject } = useLanguage();
  const { navigate } = useCurtain();

  useDocumentMeta(
    t(
      'Videos & Reels — Motion Graphics, Edits & Films | Razlo.digital',
      'Vídeos e Reels — Motion Graphics, Edições e Filmes | Razlo.digital'
    ),
    t(
      'Watch all of Rafael Bulezi’s edits, commercial reels, and AI cinema produced in Luanda, Angola.',
      'Veja todas as edições, reels comerciais e cinema com IA produzidos por Rafael Bulezi em Luanda, Angola.'
    ),
    '/videos'
  );

  const [activeCategory, setActiveCategory] = useState<VideoCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalScope, setModalScope] = useState<Project[]>(VIDEO_PROJECTS);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const centerVideoRef = useRef<HTMLVideoElement | null>(null);
  const centerInViewRef = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const byId = useMemo(() => new Map(VIDEO_PROJECTS.map((p) => [p.id, p])), []);

  /* Fixed best-three hero trio: Will of Champions · Leila Hormozi · Joseph Green (Rule of Thumb) */
  const heroLeft = useMemo(() => byId.get('05') ?? VIDEO_PROJECTS[0], [byId]);
  const heroCenter = useMemo(() => byId.get('29') ?? VIDEO_PROJECTS[1], [byId]);
  const heroRight = useMemo(() => byId.get('27') ?? VIDEO_PROJECTS[2], [byId]);
  const heroCenterLoc = localizeProject(heroCenter);
  const heroLeftLoc = localizeProject(heroLeft);
  const heroRightLoc = localizeProject(heroRight);
  const heroBestThree = useMemo(
    () => [heroLeft, heroCenter, heroRight],
    [heroLeft, heroCenter, heroRight]
  );

  const marqueeRow1 = useMemo(
    () => MARQUEE_ROW_1_IDS.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p)),
    [byId]
  );
  const marqueeRow2 = useMemo(
    () => MARQUEE_ROW_2_IDS.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p)),
    [byId]
  );

  const categoryCounts = useMemo<Record<VideoCategory, number>>(() => {
    const counts: Record<VideoCategory, number> = {
      All: VIDEO_PROJECTS.length,
      'Short-Form': 0,
      Commercial: 0,
      'Cinema & AI': 0,
      Stories: 0,
    };
    VIDEO_PROJECTS.forEach((p) => {
      if (p.videoSubcategory) {
        counts[p.videoSubcategory] += 1;
      }
    });
    return counts;
  }, []);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') {
      const leadIds = ['29', '27', '05', '25', '19', '22', '26', '15', '28', '16', '14'];
      const lead = leadIds.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p));
      const seen = new Set(lead.map((p) => p.id));
      return [...lead, ...VIDEO_PROJECTS.filter((p) => !seen.has(p.id))];
    }
    return VIDEO_PROJECTS.filter((p) => p.videoSubcategory === activeCategory);
  }, [activeCategory, byId]);

  useEffect(() => {
    if (!selectedProject) return;
    return lockBodyScroll('project-detail');
  }, [selectedProject]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const syncCenterVideo = () => {
      const vid = centerVideoRef.current;
      if (!vid) return;
      const shouldPlay =
        centerInViewRef.current &&
        !selectedProject &&
        !isScrollLocked() &&
        document.visibilityState !== 'hidden';
      if (shouldPlay) {
        vid.play().catch(() => {});
      } else if (!vid.paused) {
        vid.pause();
      }
    };

    const el = stageRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          centerInViewRef.current = entry.isIntersecting;
          syncCenterVideo();
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    window.addEventListener('razlo:modal-lock', syncCenterVideo);
    document.addEventListener('visibilitychange', syncCenterVideo);
    syncCenterVideo();

    return () => {
      observer?.disconnect();
      window.removeEventListener('razlo:modal-lock', syncCenterVideo);
      document.removeEventListener('visibilitychange', syncCenterVideo);
    };
  }, [prefersReducedMotion, selectedProject]);

  const openFromList = (project: Project, scope: Project[]) => {
    setModalScope(scope);
    setSelectedProject(project);
  };

  const selectedIndex = selectedProject
    ? modalScope.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const resolveWorksPath = () => {
    const isPt = typeof window !== 'undefined' && window.location.pathname.startsWith('/pt');
    return isPt ? '/pt/works' : '/works';
  };

  return (
    <div className="vd-page">
      <Navbar />

      {/* Starts straight on the dark obsidian-espresso cinema stage & best three cards */}
      <SectionCompartment id="videos-cinema" navDark initialInView>
        <section className="vd-cinema">
          <div ref={stageRef} className="vd-stage-wrap">
            <div className="vd-stage-glow" aria-hidden="true" />

            <header className="vd-hero-head">
              <h1 className="vd-hero-line">
                {lang === 'pt' ? (
                  <>
                    Aqui estão todas as minhas edições —{' '}
                    <em className="vd-hero-accent">começa pelas minhas três melhores.</em>
                  </>
                ) : (
                  <>
                    Here are all my edits —{' '}
                    <em className="vd-hero-accent">start by viewing my best three.</em>
                  </>
                )}
              </h1>
            </header>

            <div className="vd-stage-grid">
              {/* Left Director Slate */}
              <div className="vd-slate vd-slate--left">
                <span className="vd-slate-kicker">{t('My Best Three', 'As Três Melhores')}</span>
                <h2 className="vd-slate-title">{heroCenterLoc.title}</h2>
                <p className="vd-slate-copy">
                  {t(
                    'Alongside Will of Champions and the Rule of Thumb green edit — click any card to watch with sound.',
                    'Ao lado de Vontade de Campeões e da edição esmeralda Regra de Ouro — clica em qualquer uma para ver com som.'
                  )}
                </p>
                <button
                  type="button"
                  className="vd-slate-cta"
                  onClick={() => openFromList(heroCenter, heroBestThree)}
                >
                  <Volume2 size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{t('Watch with sound', 'Ver com som')}</span>
                </button>
              </div>

              {/* Center Hero Trio — Fixed: Will of Champions · Leila Hormozi · Joseph Green */}
              <div className="vd-trio">
                <button
                  type="button"
                  className="vd-wing vd-wing--left"
                  aria-label={t(`Open ${heroLeftLoc.title}`, `Abrir ${heroLeftLoc.title}`)}
                  onClick={() => openFromList(heroLeft, heroBestThree)}
                >
                  <img
                    src={heroLeft.image}
                    alt={heroLeftLoc.title}
                    loading="eager"
                    decoding="async"
                  />
                </button>

                <button
                  type="button"
                  className="vd-screen"
                  aria-label={t(`Play ${heroCenterLoc.title} with sound`, `Ver ${heroCenterLoc.title} com som`)}
                  onClick={() => openFromList(heroCenter, heroBestThree)}
                >
                  <div className="vd-screen-inner">
                    <img
                      src={heroCenter.image}
                      alt={heroCenterLoc.title}
                      className="vd-screen-poster"
                      width={540}
                      height={960}
                      loading="eager"
                      decoding="sync"
                    />
                    {!prefersReducedMotion && heroCenter.videoUrl && (
                      <video
                        ref={centerVideoRef}
                        src={heroCenter.videoUrl}
                        poster={heroCenter.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="vd-screen-video"
                        aria-hidden="true"
                      />
                    )}
                    <div className="vd-screen-scrim" aria-hidden="true" />
                    <span className="vd-screen-pill">
                      <Play size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      <span>{t('Tap for sound', 'Ativar som')}</span>
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  className="vd-wing vd-wing--right"
                  aria-label={t(`Open ${heroRightLoc.title}`, `Abrir ${heroRightLoc.title}`)}
                  onClick={() => openFromList(heroRight, heroBestThree)}
                >
                  <img
                    src={heroRight.image}
                    alt={heroRightLoc.title}
                    loading="eager"
                    decoding="async"
                  />
                </button>
              </div>

              {/* Right Truthful Stats Column */}
              <div className="vd-slate vd-slate--right">
                <div className="vd-stat">
                  <span className="vd-stat-num">{String(VIDEO_PROJECTS.length).padStart(2, '0')}</span>
                  <span className="vd-stat-label">{t('Edits & films', 'Edições e filmes')}</span>
                </div>
                <div className="vd-stat-rule" aria-hidden="true" />
                <div className="vd-stat">
                  <span className="vd-stat-num vd-stat-num--word">{t('Global', 'Global')}</span>
                  <span className="vd-stat-label">{t('Clients worldwide', 'Clientes pelo mundo')}</span>
                </div>
                <div className="vd-stat-rule" aria-hidden="true" />
                <div className="vd-stat">
                  <span className="vd-stat-num">{String(VIDEO_CATEGORIES.length - 1).padStart(2, '0')}</span>
                  <span className="vd-stat-label">{t('Formats', 'Formatos')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dual-Row Infinite Marquee (strictly capped to 4 concurrent video decoders) */}
          <VideoMarquee
            row1={marqueeRow1}
            row2={marqueeRow2}
            modalOpen={Boolean(selectedProject)}
            prefersReducedMotion={prefersReducedMotion}
            onSelect={(project) => openFromList(project, VIDEO_PROJECTS)}
          />

          {/* Curated Full Archive of All 17 Videos */}
          <div className="vd-archive" id="video-archive">
            <header className="vd-archive-head">
              <p className="vd-archive-kicker">{t('Full Collection', 'Coleção Completa')}</p>
              <h2 className="vd-archive-title">
                {t('Every edit & film.', 'Todas as edições e filmes.')}
              </h2>

              <nav
                className="vd-filter-wrap"
                aria-label={t('Filter videos by type', 'Filtrar vídeos por tipo')}
              >
                <div className="vd-filter-bar" role="tablist">
                  {VIDEO_CATEGORIES.map((category) => {
                    const isActive = category === activeCategory;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`vd-filter-tab${isActive ? ' is-active' : ''}`}
                        onClick={() => setActiveCategory(category)}
                      >
                        <span className="vd-filter-pip" aria-hidden="true" />
                        <span>{videoCatLabel(category)}</span>
                        <span className="vd-filter-count">
                          {String(categoryCounts[category]).padStart(2, '0')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </nav>
            </header>

            <div className="vd-arch-grid">
              {filteredVideos.map((project) => (
                <VideoArchiveCard
                  key={`${activeCategory}-${project.id}`}
                  project={project}
                  prefersReducedMotion={prefersReducedMotion}
                  onSelect={(p) => openFromList(p, filteredVideos)}
                />
              ))}
            </div>

            <div className="vd-bridge">
              <a
                href={resolveWorksPath()}
                className="vd-bridge-btn"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(resolveWorksPath());
                }}
              >
                <span>
                  {t(
                    'Looking for websites, apps & design?',
                    'Procura websites, apps e design?'
                  )}
                </span>
                <strong>{t('Explore Works', 'Ver Trabalhos')}</strong>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </SectionCompartment>

      <SectionCompartment id="footer">
        <Footer />
      </SectionCompartment>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onPrev={() =>
              selectedIndex > 0 && setSelectedProject(modalScope[selectedIndex - 1])
            }
            onNext={() =>
              selectedIndex < modalScope.length - 1 &&
              setSelectedProject(modalScope[selectedIndex + 1])
            }
            hasPrev={selectedIndex > 0}
            hasNext={selectedIndex < modalScope.length - 1}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
