import { useEffect } from 'react';
// Bug fix: was importing from 'framer-motion', corrected to 'motion/react'
import { motion, useMotionValue, useTransform } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Project } from '../../types/project';
import MediaGallery from '../MediaGallery';
import MediaCarousel from '../MediaCarousel';
import CustomVideo from '../CustomVideo';
import { YouTubeEmbed } from '../YouTubeEmbed';
import { isYouTubeUrl } from '../../data/projects';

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
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-200, 200], [4, -4]);
  const rotateY = useTransform(mouseX, [-200, 200], [-4, 4]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Bug fix: Correct arrow key navigation (left=prev, right=next)
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const hasVideo = !!project.videoUrl;
  const isYT = hasVideo && isYouTubeUrl(project.videoUrl!);
  const hasGallery = !!project.gallery?.length;

  return (
    <motion.div
      className="fixed inset-0 z-[800] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full md:max-w-4xl max-h-[95vh] md:max-h-[90vh] overflow-y-auto bg-[#F5F3EF] dark:bg-noir-surface rounded-t-3xl md:rounded-3xl shadow-2xl"
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        onMouseMove={handleMouseMove}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#0E0E0E]/10 dark:bg-white/10 flex items-center justify-center text-[#0E0E0E] dark:text-white hover:bg-[#0E0E0E]/20 dark:hover:bg-white/20 transition-colors"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* Media section */}
        <div className="w-full">
          {hasVideo ? (
            isYT ? (
              <YouTubeEmbed
                url={project.videoUrl!}
                title={project.title}
                className="rounded-t-3xl md:rounded-t-3xl overflow-hidden"
              />
            ) : (
              <CustomVideo
                src={project.videoUrl!}
                poster={project.image}
                className="rounded-t-3xl aspect-video"
              />
            )
          ) : hasGallery ? (
            <MediaCarousel
              images={project.gallery!}
              className="rounded-t-3xl aspect-video"
            />
          ) : (
            <div className="relative aspect-video rounded-t-3xl overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Category + Year */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-[#B15D2E] dark:text-[#FFB692]">
              {project.category}
            </span>
            <span className="text-[#0E0E0E]/20 dark:text-white/20">·</span>
            <span className="text-xs text-[#0E0E0E]/40 dark:text-white/40">{project.year}</span>
          </div>

          {/* Title */}
          <h2 className="font-serif text-3xl md:text-4xl text-[#0E0E0E] dark:text-white capitalize mb-5">
            {project.title}
          </h2>

          {/* Description */}
          <p className="text-[#0E0E0E]/65 dark:text-white/65 text-sm md:text-base leading-relaxed mb-8">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="mb-8">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-[#0E0E0E]/35 dark:text-white/35 mb-3">
              Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 rounded-full border border-[#0E0E0E]/12 dark:border-white/12 text-[#0E0E0E]/60 dark:text-white/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Gallery (if video project, show stills; if web project, shown as carousel above) */}
          {hasGallery && hasVideo && (
            <div className="mb-8">
              <h4 className="text-xs font-semibold tracking-widest uppercase text-[#0E0E0E]/35 dark:text-white/35 mb-4">
                Gallery
              </h4>
              <MediaGallery images={project.gallery!} />
            </div>
          )}

          {/* Live link */}
          {project.liveSiteUrl && (
            <a
              href={project.liveSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#B15D2E] dark:text-[#FFB692] hover:underline mb-6"
            >
              Visit Live Site <ExternalLink size={13} />
            </a>
          )}

          {/* Prev / Next navigation — Bug fix: ChevronLeft = prev, ChevronRight = next */}
          <div className="flex items-center justify-between pt-6 border-t border-[#0E0E0E]/8 dark:border-white/8">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="flex items-center gap-2 text-sm font-medium text-[#0E0E0E]/50 dark:text-white/50 hover:text-[#0E0E0E] dark:hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous project"
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <button
              onClick={onNext}
              disabled={!hasNext}
              className="flex items-center gap-2 text-sm font-medium text-[#0E0E0E]/50 dark:text-white/50 hover:text-[#0E0E0E] dark:hover:text-white disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
              aria-label="Next project"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectDetail;
