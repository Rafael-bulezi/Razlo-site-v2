import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, Pause, Play, Volume2, VolumeX } from 'lucide-react';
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
import { blurCloudinaryUrl, optimizeCloudinaryUrl } from '../lib/utils';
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
            src={blurCloudinaryUrl(project.image)}
            alt=""
            aria-hidden="true"
            className={`vd-arch-bg${project.image.includes('cloudinary.com') ? ' is-preblurred' : ''}`}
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
  const [heroIdx, setHeroIdx] = useState(1); /* 0 = Will of Champions · 1 = Leila Hormozi · 2 = Rule of Thumb */
  const [heroDir, setHeroDir] = useState<1 | -1>(1);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const [heroTime, setHeroTime] = useState(0);
  const [heroDuration, setHeroDuration] = useState(0);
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
  const trioDragRef = useRef({ active: false, startX: 0, moved: false, suppressClick: false });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const byId = useMemo(() => new Map(VIDEO_PROJECTS.map((p) => [p.id, p])), []);

  /* Interactive best-three hero trio: Will of Champions · Leila Hormozi · Joseph Green (Rule of Thumb) */
  const heroBestThree = useMemo(
    () =>
      (['05', '29', '27'] as const)
        .map((id) => byId.get(id))
        .filter((p): p is Project => Boolean(p)),
    [byId]
  );
  const trioLen = heroBestThree.length || 1;
  const safeHeroIdx = ((heroIdx % trioLen) + trioLen) % trioLen;
  const heroLeft = heroBestThree[(safeHeroIdx + trioLen - 1) % trioLen] ?? VIDEO_PROJECTS[0];
  const heroCenter = heroBestThree[safeHeroIdx] ?? VIDEO_PROJECTS[1];
  const heroRight = heroBestThree[(safeHeroIdx + 1) % trioLen] ?? VIDEO_PROJECTS[2];
  const heroCenterLoc = localizeProject(heroCenter);
  const heroLeftLoc = localizeProject(heroLeft);
  const heroRightLoc = localizeProject(heroRight);

  const stepHero = (delta: number) => {
    if (delta === 0) return;
    setHeroDir(delta > 0 ? 1 : -1);
    setHeroIdx((prev) => ((prev + delta) % trioLen + trioLen) % trioLen);
    setHeroPaused(false);
    setHeroTime(0);
    setHeroDuration(0);
  };

  const selectHeroIdx = (idx: number) => {
    if (idx === safeHeroIdx || idx < 0 || idx >= trioLen) return;
    const forward = (idx - safeHeroIdx + trioLen) % trioLen;
    setHeroDir(forward <= trioLen - forward ? 1 : -1);
    setHeroIdx(idx);
    setHeroPaused(false);
    setHeroTime(0);
    setHeroDuration(0);
  };

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const whole = Math.floor(sec);
    const m = Math.floor(whole / 60);
    const s = whole % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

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
    };
    VIDEO_PROJECTS.forEach((p) => {
      if (p.videoSubcategory) {
        counts[p.videoSubcategory] += 1;
      }
    });
    return counts;
  }, []);

  /* Curated order: flagship edits first, low-res Iman Gadzhi edit tucked at the very bottom */
  const orderedVideos = useMemo(() => {
    const leadIds = ['29', '27', '05', '19', '22', '26', '15', '28', '16', '14', '13', '25'];
    const lead = leadIds.map((id) => byId.get(id)).filter((p): p is Project => Boolean(p));
    const seen = new Set(lead.map((p) => p.id));
    return [...lead, ...VIDEO_PROJECTS.filter((p) => !seen.has(p.id))];
  }, [byId]);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return orderedVideos;
    return orderedVideos.filter((p) => p.videoSubcategory === activeCategory);
  }, [activeCategory, orderedVideos]);

  useEffect(() => {
    if (!selectedProject) return;
    return lockBodyScroll('project-detail');
  }, [selectedProject]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const syncCenterVideo = () => {
      const vid = centerVideoRef.current;
      if (!vid) return;
      vid.muted = heroMuted;
      const bootActive =
        document.documentElement.classList.contains('rz-boot-active') ||
        document.getElementById('rz-boot') !== null;
      const shouldPlay =
        centerInViewRef.current &&
        !heroPaused &&
        !selectedProject &&
        !bootActive &&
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
        { threshold: 0.45 }
      );
      observer.observe(el);
    }

    window.addEventListener('razlo:modal-lock', syncCenterVideo);
    window.addEventListener('razlo:boot-done', syncCenterVideo);
    document.addEventListener('visibilitychange', syncCenterVideo);
    syncCenterVideo();

    return () => {
      observer?.disconnect();
      window.removeEventListener('razlo:modal-lock', syncCenterVideo);
      window.removeEventListener('razlo:boot-done', syncCenterVideo);
      document.removeEventListener('visibilitychange', syncCenterVideo);
    };
  }, [prefersReducedMotion, selectedProject, heroPaused, heroMuted, heroCenter.id]);

  const toggleHeroPlay = () => {
    const vid = centerVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setHeroPaused(false);
      vid.play().catch(() => {});
    } else {
      setHeroPaused(true);
      vid.pause();
    }
  };

  const toggleHeroMute = () => {
    const next = !heroMuted;
    setHeroMuted(next);
    const vid = centerVideoRef.current;
    if (vid) {
      vid.muted = next;
      if (!next && vid.paused) {
        setHeroPaused(false);
        vid.play().catch(() => {});
      }
    }
  };

  const handleHeroSeek = (value: number) => {
    setHeroTime(value);
    const vid = centerVideoRef.current;
    if (vid && Number.isFinite(value)) {
      vid.currentTime = value;
    }
  };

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

            <div className="vd-stage-grid" data-dir={heroDir > 0 ? 'next' : 'prev'}>
              {/* Left Director Slate */}
              <div className="vd-slate vd-slate--left">
                <div key={heroCenter.id} className="vd-slate-swap">
                  <span className="vd-slate-kicker">
                    {t('My Best Three', 'As Três Melhores')} · {String(safeHeroIdx + 1).padStart(2, '0')} / {String(trioLen).padStart(2, '0')}
                  </span>
                  <h2 className="vd-slate-title">{heroCenterLoc.title}</h2>
                  <p className="vd-slate-copy">{heroCenterLoc.description}</p>
                </div>
                <div className="vd-trio-controls" role="group" aria-label={t('Switch featured video', 'Mudar vídeo em destaque')}>
                  <button
                    type="button"
                    className="vd-ctrl-btn"
                    aria-label={t('Previous hero video', 'Vídeo anterior')}
                    onClick={() => stepHero(-1)}
                  >
                    <ChevronLeft size={18} strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    className="vd-ctrl-btn"
                    aria-label={t('Next hero video', 'Próximo vídeo')}
                    onClick={() => stepHero(1)}
                  >
                    <ChevronRight size={18} strokeWidth={2} />
                  </button>
                </div>
              </div>

              {/* Center Hero Trio — Interactive Controls + Scrubbing across best three edits */}
              <div className="vd-trio-shell">
                <div
                  className="vd-trio"
                  role="region"
                  aria-roledescription="carousel"
                  aria-label={t('Best three video edits', 'As três melhores edições de vídeo')}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      stepHero(-1);
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      stepHero(1);
                    }
                  }}
                  onPointerDown={(e) => {
                    if ((e.target as HTMLElement).closest('.vd-player-bar')) return;
                    trioDragRef.current = { active: true, startX: e.clientX, moved: false, suppressClick: false };
                  }}
                  onPointerMove={(e) => {
                    if (!trioDragRef.current.active) return;
                    if (Math.abs(e.clientX - trioDragRef.current.startX) > 20) {
                      trioDragRef.current.moved = true;
                    }
                  }}
                  onPointerUp={(e) => {
                    if (!trioDragRef.current.active) return;
                    const dx = e.clientX - trioDragRef.current.startX;
                    const moved = trioDragRef.current.moved;
                    trioDragRef.current.active = false;
                    if (moved && Math.abs(dx) >= 42) {
                      trioDragRef.current.suppressClick = true;
                      window.setTimeout(() => {
                        trioDragRef.current.suppressClick = false;
                      }, 80);
                      stepHero(dx < 0 ? 1 : -1);
                    }
                  }}
                  onPointerCancel={() => {
                    trioDragRef.current.active = false;
                  }}
                >
                  <button
                    type="button"
                    className="vd-wing vd-wing--left"
                    aria-label={t(`Preview ${heroLeftLoc.title}`, `Ver prévia de ${heroLeftLoc.title}`)}
                    onClick={() => stepHero(-1)}
                  >
                    <img
                      key={heroLeft.id}
                      src={heroLeft.image}
                      alt={heroLeftLoc.title}
                      loading="eager"
                      decoding="async"
                    />
                  </button>

                  <div className="vd-screen">
                    <div key={heroCenter.id} className="vd-screen-inner vd-screen-swap">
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
                          key={heroCenter.id}
                          ref={centerVideoRef}
                          src={heroCenter.videoUrl}
                          poster={heroCenter.image}
                          muted={heroMuted}
                          loop
                          playsInline
                          preload="none"
                          onLoadedMetadata={(e) => setHeroDuration(e.currentTarget.duration || 0)}
                          onTimeUpdate={(e) => setHeroTime(e.currentTarget.currentTime || 0)}
                          onPlay={() => setHeroPaused(false)}
                          onPause={() => {
                            if (centerInViewRef.current && !selectedProject && !isScrollLocked() && document.visibilityState !== 'hidden') {
                              setHeroPaused(true);
                            }
                          }}
                          className="vd-screen-video"
                          aria-hidden="true"
                        />
                      )}
                      <div className="vd-screen-scrim" aria-hidden="true" />
                      <button
                        type="button"
                        className="vd-screen-hit"
                        aria-label={t(`Open ${heroCenterLoc.title} fullscreen`, `Abrir ${heroCenterLoc.title} em ecrã inteiro`)}
                        onClick={() => {
                          if (trioDragRef.current.suppressClick) return;
                          openFromList(heroCenter, heroBestThree);
                        }}
                      />

                      {!prefersReducedMotion && heroCenter.videoUrl && (
                        <div className="vd-player-bar" role="group" aria-label={t('Hero video controls', 'Controlos do vídeo')}>
                          <button
                            type="button"
                            className="vd-pb-btn"
                            aria-label={heroPaused ? t('Play video', 'Reproduzir vídeo') : t('Pause video', 'Pausar vídeo')}
                            onClick={toggleHeroPlay}
                          >
                            {heroPaused ? (
                              <Play size={12} fill="currentColor" strokeWidth={0} />
                            ) : (
                              <Pause size={12} fill="currentColor" strokeWidth={0} />
                            )}
                          </button>

                          <input
                            type="range"
                            min={0}
                            max={heroDuration > 0 ? heroDuration : 1}
                            step={0.1}
                            value={Math.min(heroTime, heroDuration > 0 ? heroDuration : 1)}
                            aria-label={t('Seek video timeline', 'Avançar ou recuar no vídeo')}
                            className="vd-pb-scrub"
                            style={{
                              ['--vd-progress' as string]: `${heroDuration > 0 ? (heroTime / heroDuration) * 100 : 0}%`,
                            }}
                            onChange={(e) => handleHeroSeek(parseFloat(e.target.value))}
                          />

                          <span className="vd-pb-time" aria-hidden="true">
                            {formatTime(heroTime)}
                          </span>

                          <button
                            type="button"
                            className="vd-pb-btn"
                            aria-label={heroMuted ? t('Unmute video', 'Ativar som') : t('Mute video', 'Silenciar vídeo')}
                            onClick={toggleHeroMute}
                          >
                            {heroMuted ? <VolumeX size={13} strokeWidth={2} /> : <Volume2 size={13} strokeWidth={2} />}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="vd-wing vd-wing--right"
                    aria-label={t(`Preview ${heroRightLoc.title}`, `Ver prévia de ${heroRightLoc.title}`)}
                    onClick={() => stepHero(1)}
                  >
                    <img
                      key={heroRight.id}
                      src={heroRight.image}
                      alt={heroRightLoc.title}
                      loading="eager"
                      decoding="async"
                    />
                  </button>
                </div>

                <div className="vd-trio-dots" role="tablist" aria-label={t('Select featured video', 'Escolher vídeo em destaque')}>
                  {heroBestThree.map((item, idx) => {
                    const active = idx === safeHeroIdx;
                    const itemLoc = localizeProject(item);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={itemLoc.title}
                        className={`vd-trio-dot${active ? ' is-active' : ''}`}
                        onClick={() => selectHeroIdx(idx)}
                      />
                    );
                  })}
                </div>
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

          {/* Curated Full Archive of All Videos */}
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

          {/* Sculpted warm porcelain arch transition into the Footer */}
          <div className="vd-footer-curve" aria-hidden="true">
            <svg viewBox="0 0 1440 96" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,96 L 0,68 Q 720,-24 1440,68 L 1440,96 Z" fill="#faf1e8" />
              <path
                d="M 0,68 Q 720,-24 1440,68"
                fill="none"
                stroke="rgba(214, 126, 68, 0.48)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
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
