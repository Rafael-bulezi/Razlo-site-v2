import { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Project } from '../../types/project';
import { optimizeCloudinaryUrl } from '../../lib/utils';
import MediaGallery from '../MediaGallery';
import MediaCarousel from '../MediaCarousel';
import CustomVideo from '../CustomVideo';
import { YouTubeEmbed } from '../YouTubeEmbed';
import { isYouTubeUrl, convertToGoogleDriveEmbed, isGoogleDriveUrl } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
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
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  const hasVideo = !!project.videoUrl;
  const isYT = hasVideo && isYouTubeUrl(project.videoUrl!);
  const isGDrive = hasVideo && isGoogleDriveUrl(project.videoUrl!);
  const hasGallery = !!project.gallery?.length;

  return (
    <motion.div
      className="fixed inset-0 z-[1000] flex flex-col md:flex-row bg-[#14100E]/45 backdrop-blur-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Media Area - tightly fits content against a blurred ambient backdrop */}
      <div className="relative w-full h-[50vh] md:h-full md:w-[62%] lg:w-[65%] bg-[#14100E]/55 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 scale-125 bg-cover bg-center opacity-35 blur-3xl saturate-125"
          style={{ backgroundImage: `url(${optimizeCloudinaryUrl(project.image, 600)})` }}
        />
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {hasVideo ? (
            isYT ? (
              <YouTubeEmbed
                url={project.videoUrl!}
                title={project.title}
                className="w-full h-full"
              />
            ) : isGDrive ? (
              <div className="relative w-full h-full">
                <iframe
                  src={convertToGoogleDriveEmbed(project.videoUrl!)}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <CustomVideo
                key={project.id}
                src={project.videoUrl!}
                poster={optimizeCloudinaryUrl(project.image, 1200)}
                autoPlay
                className="max-h-full"
              />
            )
          ) : hasGallery ? (
            <MediaCarousel
              key={project.id}
              images={project.gallery!}
              className="w-full h-full rounded-xl bg-black/40"
              objectFit="contain"
            />
          ) : (
            <img
              src={optimizeCloudinaryUrl(project.image, 1400)}
              alt={project.title}
              decoding="async"
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl shadow-2xl"
            />
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="relative w-full h-[50vh] md:h-full md:w-[38%] lg:w-[35%] flex flex-col bg-[#F5F3EF] dark:bg-noir-surface shadow-[-20px_0_40px_rgba(0,0,0,0.05)] dark:shadow-[-20px_0_40px_rgba(0,0,0,0.3)]">
        <div className="flex-1 overflow-y-auto px-6 py-8 md:p-10 lg:p-12 pb-32 hide-scrollbar">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="text-[0.65rem] font-bold tracking-[0.25em] uppercase text-[#B15D2E] dark:text-[#FFB692]">
                {catLabel(localized.category as any)}
              </span>
              <span className="text-black/20 dark:text-white/20">·</span>
              <span className="text-xs font-medium text-black/40 dark:text-white/40 tracking-wider">
                {localized.year}
              </span>
            </div>

            <h2 className="font-serif text-4xl lg:text-5xl leading-[0.9] text-black dark:text-white capitalize tracking-tight">
              {localized.title}
            </h2>

            <p className="text-black/70 dark:text-white/70 text-sm leading-relaxed mt-2">
              {localized.description}
            </p>

            <div className="mt-4">
              <h4 className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-black/40 dark:text-white/40 mb-3">
                {t('Stack', 'Tecnologias')}
              </h4>
              <div className="flex flex-wrap gap-2">
                {localized.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[0.65rem] font-medium tracking-wider px-3 py-1.5 rounded-full border border-black/10 dark:border-white/10 text-black/60 dark:text-white/60 uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {hasGallery && hasVideo && (
              <div className="mt-6">
                <h4 className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-black/40 dark:text-white/40 mb-4">
                  {t('Stills', 'Fotogramas')}
                </h4>
                <MediaGallery images={project.gallery!} />
              </div>
            )}

            {project.liveSiteUrl && (
              <a
                href={project.liveSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#B15D2E] dark:text-[#FFB692] hover:text-black dark:hover:text-white transition-colors"
              >
                {t('Visit Site', 'Visitar Site')} <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Floating Control Cluster at bottom */}
        <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center pointer-events-none">
          <div className="razlo-glass-control rounded-full flex items-center p-1.5 gap-1 pointer-events-auto bg-white/70 dark:bg-[#121212]/70 shadow-xl">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="flex h-10 w-12 items-center justify-center rounded-full text-black/60 hover:text-black hover:bg-black/5 disabled:opacity-30 disabled:cursor-not-allowed dark:text-white/60 dark:hover:text-white dark:hover:bg-white/5 transition-all"
              aria-label={t('Previous project', 'Projeto anterior')}
            >
              <ChevronLeft size={18} strokeWidth={2} />
            </button>

            <div className="w-px h-6 bg-black/10 dark:bg-white/10 mx-1" />

            <button
              onClick={onClose}
              className="flex h-10 px-5 items-center justify-center rounded-full text-[10px] font-bold tracking-[0.2em] uppercase text-black hover:bg-black/5 dark:text-white dark:hover:bg-white/5 transition-all gap-2"
              aria-label={t('Close project', 'Fechar projeto')}
            >
              {t('Close', 'Fechar')} <X size={14} strokeWidth={2.5} />
            </button>

            <div className="w-px h-6 bg-black/10 dark:bg-white/10 mx-1" />

            <button
              onClick={onNext}
              disabled={!hasNext}
              className="flex h-10 w-12 items-center justify-center rounded-full text-black/60 hover:text-black hover:bg-black/5 disabled:opacity-30 disabled:cursor-not-allowed dark:text-white/60 dark:hover:text-white dark:hover:bg-white/5 transition-all"
              aria-label={t('Next project', 'Próximo projeto')}
            >
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
