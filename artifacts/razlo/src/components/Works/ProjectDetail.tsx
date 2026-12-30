import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  Layers,
  Monitor,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { Project } from '../../types/project';
import { blurCloudinaryUrl, optimizeCloudinaryUrl } from '../../lib/utils';
import CustomVideo from '../CustomVideo';
import { YouTubeEmbed } from '../YouTubeEmbed';
import { isYouTubeUrl, convertToGoogleDriveEmbed, isGoogleDriveUrl } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import { lockBodyScroll } from '../../lib/scrollLock';
import './ProjectDetail.css';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

const FEATURE_ICONS = [Monitor, Sparkles, Globe, Layers];

function splitTitleWithAccent(rawTitle: string): { prefix: string; accent: string } {
  const parts = rawTitle.trim().split(/\s+/);
  if (parts.length <= 1) return { prefix: '', accent: rawTitle };
  const accent = parts[parts.length - 1];
  const prefix = parts.slice(0, -1).join(' ');
  return { prefix, accent };
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) => {
  const { t, catLabel, localizeProject } = useLanguage();
  const localized = localizeProject(project);

  const hasVideo = !!project.videoUrl;
  const isYT = hasVideo && isYouTubeUrl(project.videoUrl!);
  const isGDrive = hasVideo && isGoogleDriveUrl(project.videoUrl!);
  const hasGallery = !!project.gallery?.length;

  const slides = useMemo(() => {
    if (hasGallery) return project.gallery!;
    return [project.image];
  }, [hasGallery, project.gallery, project.image]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [mediaMode, setMediaMode] = useState<'video' | 'stills'>(hasVideo ? 'video' : 'stills');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setMediaMode(hasVideo ? 'video' : 'stills');
    setCopied(false);
  }, [project.id, hasVideo]);

  useEffect(() => {
    const releaseScrollLock = lockBodyScroll('project-detail');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      releaseScrollLock();
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  const { prefix: titlePrefix, accent: titleAccent } = splitTitleWithAccent(localized.title);

  const prevSlide = () => setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % slides.length);

  const handleShare = async () => {
    const shareTarget = project.liveSiteUrl
      ? project.liveSiteUrl.startsWith('/')
        ? `${window.location.origin}${project.liveSiteUrl}`
        : project.liveSiteUrl
      : window.location.href;
    try {
      await navigator.clipboard.writeText(shareTarget);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const showVideoStage = hasVideo && mediaMode === 'video';
  const currentSlide = slides[slideIdx] ?? project.image;

  return (
    <motion.div
      className="pd-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={localized.title}
    >
      <motion.div
        className={`pd-card${hasVideo ? ' pd-card--video' : ''}`}
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.985 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Left Dark Media Stage */}
        <div className="pd-media-pane">
          <div
            aria-hidden="true"
            className={`pd-media-ambient${project.image.includes('cloudinary.com') ? ' is-preblurred' : ''}`}
            style={{ backgroundImage: `url(${blurCloudinaryUrl(project.image)})` }}
          />

          {hasVideo && hasGallery && (
            <div className="pd-mode-switch" role="tablist" aria-label={t('Media view', 'Vista de média')}>
              <button
                type="button"
                role="tab"
                aria-selected={mediaMode === 'video'}
                className={`pd-mode-tab${mediaMode === 'video' ? ' is-active' : ''}`}
                onClick={() => setMediaMode('video')}
              >
                {t('Film', 'Filme')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mediaMode === 'stills'}
                className={`pd-mode-tab${mediaMode === 'stills' ? ' is-active' : ''}`}
                onClick={() => setMediaMode('stills')}
              >
                {t('Stills', 'Fotogramas')}
              </button>
            </div>
          )}

          <div className="pd-media-stage">
            {showVideoStage ? (
              isYT ? (
                <YouTubeEmbed
                  url={project.videoUrl!}
                  title={project.title}
                  className="w-full h-full rounded-xl"
                />
              ) : isGDrive ? (
                <iframe
                  src={convertToGoogleDriveEmbed(project.videoUrl!)}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0 rounded-xl"
                />
              ) : (
                <CustomVideo
                  key={project.id}
                  src={project.videoUrl!}
                  poster={optimizeCloudinaryUrl(project.image, 1200)}
                  autoPlay
                  className="max-h-full"
                />
              )
            ) : (
              <>
                <img
                  src={optimizeCloudinaryUrl(currentSlide, 1400)}
                  alt={localized.title}
                  decoding="async"
                  className="pd-media-img"
                />

                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="pd-slide-btn pd-slide-btn--prev"
                      onClick={prevSlide}
                      aria-label={t('Previous media', 'Imagem anterior')}
                    >
                      <ChevronLeft size={18} strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      className="pd-slide-btn pd-slide-btn--next"
                      onClick={nextSlide}
                      aria-label={t('Next media', 'Próxima imagem')}
                    >
                      <ChevronRight size={18} strokeWidth={2} />
                    </button>
                    <div className="pd-slide-hud">
                      <span className="pd-slide-count">
                        {String(slideIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                      </span>
                      <div className="pd-slide-track">
                        <div
                          className="pd-slide-fill"
                          style={{ width: `${((slideIdx + 1) / slides.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Warm Porcelain Panel (no Razlo Studios top header, no top close X) */}
        <div className="pd-info-pane">
          <svg
            className="pd-info-waves"
            viewBox="0 0 460 650"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 320 0 C 310 110, 360 190, 460 225"
              fill="none"
              stroke="rgba(196, 82, 18, 0.20)"
              strokeWidth="1.2"
            />
            <path
              d="M 270 650 C 325 565, 390 545, 460 555"
              fill="none"
              stroke="rgba(196, 82, 18, 0.24)"
              strokeWidth="1.2"
            />
            <path
              d="M 245 650 C 310 580, 382 548, 460 540 L 460 650 Z"
              fill="rgba(222, 114, 46, 0.22)"
            />
            <path
              d="M 305 650 C 350 598, 404 574, 460 572 L 460 650 Z"
              fill="rgba(196, 82, 18, 0.72)"
            />
          </svg>

          <div className="pd-info-scroll hide-scrollbar">
            <div className="razlo-glass-pill pd-cat-pill">
              <span className="pd-cat-pill-inner">
                <span className="pd-cat-dot" aria-hidden="true" />
                <span className="pd-cat-text">{catLabel(localized.category as any)}</span>
                <span className="pd-year-tag">{localized.year}</span>
              </span>
            </div>

            <h2 className="pd-title">
              {titlePrefix ? <>{titlePrefix} </> : null}
              <span className="pd-title-accent">{titleAccent}</span>
            </h2>

            <span className="pd-rule" aria-hidden="true" />

            <p className="pd-desc">{localized.description}</p>

            <ul className="pd-feature-list" aria-label={t('Stack & Craft', 'Tecnologias e Ofício')}>
              {localized.techStack.slice(0, 4).map((tech, idx) => {
                const IconComp = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <li key={tech} className="pd-feature-item">
                    <span className="pd-feature-icon" aria-hidden="true">
                      <IconComp size={14} strokeWidth={1.8} />
                    </span>
                    <span>{tech}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pd-info-actions">
            {project.liveSiteUrl && (
              <a
                href={project.liveSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-website-btn"
              >
                <span>{t('View Website', 'Ver Website')}</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="razlo-glass-control pd-share-btn"
              aria-label={t('Copy project link', 'Copiar ligação do projeto')}
              title={t('Copy link', 'Copiar ligação')}
            >
              <span>
                {copied ? <Check size={16} strokeWidth={2.2} /> : <Share2 size={16} strokeWidth={1.9} />}
              </span>
            </button>
            {copied && <span className="pd-share-label">{t('Link copied', 'Ligação copiada')}</span>}
          </div>
        </div>
      </motion.div>

      {/* Bottom Unified Razlo Liquid-Glass Control Cluster (< | Close | >) */}
      <div className="razlo-glass-control pd-glass-dock" role="group" aria-label={t('Lightbox navigation', 'Navegação do projeto')}>
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="razlo-glass-control pd-glass-orb"
          aria-label={t('Previous project', 'Projeto anterior')}
        >
          <span><ChevronLeft size={18} strokeWidth={2} /></span>
        </button>

        <span className="pd-glass-sep" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          className="razlo-glass-control pd-glass-close"
          aria-label={t('Close project', 'Fechar projeto')}
        >
          <span>{t('Close', 'Fechar')}</span>
          <X size={14} strokeWidth={2.4} />
        </button>

        <span className="pd-glass-sep" aria-hidden="true" />

        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="razlo-glass-control pd-glass-orb"
          aria-label={t('Next project', 'Próximo projeto')}
        >
          <span><ChevronRight size={18} strokeWidth={2} /></span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
