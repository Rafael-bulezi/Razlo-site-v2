import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { Project } from '../types/project';
import { useCurtain } from './Curtain';
import { useLanguage } from '../i18n/LanguageContext';
import { preloadRoute } from '../lib/routePrefetch';
import ProjectDetail from './Works/ProjectDetail';
import './Hero.css';

const FEATURED_MODAL_IDS = ['25', '23', '18', '24', '19', '05', '17'];

export default function Hero() {
  const { navigate } = useCurtain();
  const { lang, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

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
                  <>Agência digital em <b>Luanda</b></>
                ) : (
                  <>Web development in <b>Luanda</b></>
                )}
              </p>

              <h1 className="hero-title">
                {lang === 'pt' ? (
                  <>
                    <span className="hero-title-line">Criação</span>{' '}
                    <span className="hero-title-line">de sites em</span>{' '}
                    <span className="hero-title-line">Luanda que</span>{' '}
                    <span className="hero-title-line">
                      <em className="hero-move-accent">movem</em> pessoas.
                    </span>
                  </>
                ) : (
                  <>
                    <span className="hero-title-line">Websites</span>{' '}
                    <span className="hero-title-line">&amp; SEO in</span>{' '}
                    <span className="hero-title-line">Angola that</span>{' '}
                    <span className="hero-title-line">
                      <em className="hero-move-accent">move</em> people.
                    </span>
                  </>
                )}
              </h1>
            </div>

            <div className="hero-copy-bottom">
              <p className="hero-lede">
                {t(
                  'Digital agency in Luanda for web development, SEO and film.',
                  'Desenvolvimento web e SEO em Angola, marcas e filmes que movem.'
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

          {/* Right Slanted 3-Panel Triptych: Motion Edit · Founder Center · Showreel */}
          <div className="hero-triptych-stage">
            <div className="hero-floating-orb" aria-hidden="true" />

            <div className="hero-triptych">
              {/* Panel 1 — Iman Gadzhi Motion Edit Showcase (Live Autoplay Video) */}
              <div className="ht-wrap ht-wrap--left">
                <button
                  type="button"
                  className="ht-card ht-card--left"
                  onClick={() => openProjectById('25')}
                  aria-label="Motion Edit — Iman Gadzhi: Scaling Systems"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/iman-gadzhi.webp"
                      alt="Iman Gadzhi scaling systems motion edit showcase"
                      width={540}
                      height={720}
                      loading="eager"
                      decoding="sync"
                    />
                    {!prefersReducedMotion && (
                      <video
                        src="/videos/iman-gadzhi-edit.mp4"
                        poster="/projects/covers/iman-gadzhi.webp"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="ht-reel-video"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="ht-hover-pill">
                    <span>{t('Motion Edit', 'Edição')}</span>
                    <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Panel 2 — Founder Portrait Centered (Static Photo) */}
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
                      src="/projects/covers/rafael-founder.webp"
                      alt="Rafael Bulezi — Founder of Razlo Digital Studio"
                      width={540}
                      height={720}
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

              {/* Panel 3 — Motion Showreel (Live Autoplay Video · Click Plays Full Showreel) */}
              <div className="ht-wrap ht-wrap--right">
                <button
                  type="button"
                  className="ht-card ht-card--right ht-card--showreel"
                  onClick={() => openProjectById('19')}
                  aria-label="Motion Showreel — Click to watch Razlo Showreel"
                >
                  <div className="ht-card-inner">
                    <img
                      src="/projects/covers/razlo-showreel.webp"
                      alt="Razlo Digital Studio Cinema Showreel cover"
                      width={540}
                      height={720}
                      loading="eager"
                      decoding="sync"
                    />
                    {!prefersReducedMotion && (
                      <video
                        src="/videos/razlo-motion-showcase.mp4"
                        poster="/projects/covers/razlo-showreel.webp"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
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
