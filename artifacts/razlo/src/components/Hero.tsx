import { useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadRoute } from '../lib/routePrefetch';
import ProjectDetail from './Works/ProjectDetail';
import './Hero.css';

const FEATURED_MODAL_IDS = ['01', '23', '18', '24', '19', '05', '17'];

export default function Hero() {
  const { navigate } = useCurtain();
  const { lang, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [reelHovered, setReelHovered] = useState(false);
  const reelVideoRef = useRef<HTMLVideoElement>(null);

  const modalProjects = FEATURED_MODAL_IDS
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter(Boolean) as Project[];
  const selectedIndex = selectedProject
    ? modalProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const openProjectById = (id: string) => {
    const proj = PROJECTS.find((p) => p.id === id);
    if (proj) setSelectedProject(proj);
  };

  const handleReelPreview = (active: boolean) => {
    setReelHovered(active);
    const vid = reelVideoRef.current;
    if (!vid) return;
    if (active) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  return (
    <>
      <section className="hero-bento-sec">
        {/* Subtle Decorative Curves & Terracotta Orbit Behind Hero Triptych */}
        <svg
          className="hero-curves"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M520 -40 C690 120, 990 185, 1320 40"
            stroke="#E8CEB8"
            strokeWidth="1.2"
            opacity="0.65"
          />
          <path
            d="M290 0 C430 220, 390 420, 270 610"
            stroke="#ECD7C5"
            strokeWidth="1.1"
            opacity="0.5"
          />
          <ellipse
            cx="955"
            cy="705"
            rx="345"
            ry="128"
            transform="rotate(-17 955 705)"
            stroke="#DF7D4C"
            strokeWidth="1.35"
            opacity="0.72"
          />
          <path
            d="M520 890 C680 790, 940 740, 1420 510"
            stroke="#E5B997"
            strokeWidth="1"
            opacity="0.55"
          />
        </svg>

        <div className="hero-bento-inner">
          {/* Left Editorial Copy Column — Split into Top/Bottom for Mobile Sandwich Layout */}
          <div className="hero-copy">
            <div className="hero-copy-top">
              <p className="hero-kicker">
                {lang === 'pt' ? (
                  <>Com sede em <b>Luanda</b></>
                ) : (
                  <>Based in <b>Luanda</b></>
                )}
              </p>

              <h1 className="hero-title">
                {lang === 'pt' ? (
                  <>
                    <span className="hero-title-line">Experiências</span>
                    <span className="hero-title-line">digitais</span>
                    <span className="hero-title-line">
                      que <em className="hero-move-accent">movem</em>
                    </span>
                    <span className="hero-title-line">pessoas.</span>
                  </>
                ) : (
                  <>
                    <span className="hero-title-line">Digital</span>
                    <span className="hero-title-line">experiences</span>
                    <span className="hero-title-line">
                      that <em className="hero-move-accent">move</em>
                    </span>
                    <span className="hero-title-line">people.</span>
                  </>
                )}
              </h1>
            </div>

            <div className="hero-copy-bottom">
              <p className="hero-lede">
                {t(
                  'Websites, brands and films made to move people.',
                  'Websites, marcas e filmes feitos para mover pessoas.'
                )}
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="hero-reel-btn"
                  onClick={() => openProjectById('19')}
                >
                  <span className="hero-reel-orb" aria-hidden="true">
                    <Play size={13} fill="#FFFFFF" strokeWidth={0} />
                  </span>
                  <span>{t('Watch Showreel', 'Ver Showreel')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Slanted 3-Panel Triptych: Architecture / Sites · Founder Center · Showreel */}
          <div className="hero-triptych-stage">
            <div className="hero-floating-orb" aria-hidden="true" />

            <div className="hero-triptych">
              {/* Panel 1 — Architectural & Websites Showcase */}
              <div className="ht-wrap ht-wrap--left">
                <button
                  type="button"
                  className="ht-card ht-card--left"
                  onClick={() => openProjectById('01')}
                  aria-label="Websites — Veloria coastal dining experience"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/veloria.jpg"
                      alt="Veloria coastal architecture and website showcase"
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                  <div className="ht-hover-pill">
                    <span>{t('Websites', 'Sites')}</span>
                    <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Panel 2 — Founder Portrait Centered */}
              <div className="ht-wrap ht-wrap--center">
                <button
                  type="button"
                  className="ht-card ht-card--center ht-card--founder"
                  onPointerEnter={() => preloadRoute('/about')}
                  onClick={() => navigate('/about')}
                  aria-label="Rafael Bulezi — Razlo Digital Studio"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/rafael-founder.jpg"
                      alt="Rafael Bulezi — Founder of Razlo Digital Studio"
                      loading="eager"
                      decoding="sync"
                    />
                  </div>
                  <div className="ht-hover-pill">
                    <span>{t('The Studio', 'O Estúdio')}</span>
                    <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Panel 3 — Motion Showreel (Hover Previews Video · Click Plays Full Showreel) */}
              <div className="ht-wrap ht-wrap--right">
                <button
                  type="button"
                  className={`ht-card ht-card--right ht-card--showreel${reelHovered ? ' is-playing' : ''}`}
                  onMouseEnter={() => handleReelPreview(true)}
                  onMouseLeave={() => handleReelPreview(false)}
                  onFocus={() => handleReelPreview(true)}
                  onBlur={() => handleReelPreview(false)}
                  onClick={() => openProjectById('19')}
                  aria-label="Motion Showreel — Click to watch Razlo Showreel"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/razlo-showreel.jpg?v=2"
                      alt="Razlo Digital Studio Cinema Showreel cover"
                      loading="eager"
                      decoding="sync"
                    />
                    {reelHovered && !selectedProject && (
                      <video
                        ref={reelVideoRef}
                        src="/videos/razlo-motion-showcase.mp4"
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="ht-reel-video"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="ht-hover-pill">
                    <Play size={10} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    <span>Showreel</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            hasPrev={modalProjects.length > 1}
            hasNext={modalProjects.length > 1}
            onNext={() => {
              const base = selectedIndex >= 0 ? selectedIndex : 0;
              setSelectedProject(modalProjects[(base + 1) % modalProjects.length]);
            }}
            onPrev={() => {
              const base = selectedIndex >= 0 ? selectedIndex : 0;
              setSelectedProject(
                modalProjects[(base - 1 + modalProjects.length) % modalProjects.length]
              );
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
