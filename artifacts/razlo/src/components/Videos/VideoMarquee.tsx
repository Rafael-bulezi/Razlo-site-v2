import { useCallback, useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { Project } from '../../types/project';
import { useLanguage } from '../../i18n/LanguageContext';
import { isScrollLocked } from '../../lib/scrollLock';
import { optimizeCloudinaryUrl } from '../../lib/utils';

/* Keep concurrent video decoders strictly bounded (3 desktop / 2 mobile) so non-GPU laptops stay silky smooth. */
function getMaxActiveDecoders(): number {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(max-width: 640px)').matches ? 2 : 3;
  }
  return 3;
}

interface DecoderPool {
  active: Set<string>;
  visible: Map<string, { el: HTMLVideoElement; src: string; score: number }>;
  reconcile: () => void;
}

function createDecoderPool(): DecoderPool {
  const pool: DecoderPool = {
    active: new Set(),
    visible: new Map(),
    reconcile() {
      const cap = getMaxActiveDecoders();
      const ranked = Array.from(pool.visible.entries()).sort((a, b) => b[1].score - a[1].score);
      const nextActive = new Set(ranked.slice(0, cap).map(([id]) => id));
      for (const [id, entry] of pool.visible.entries()) {
        if (nextActive.has(id)) {
          if (!entry.el.getAttribute('src')) {
            entry.el.setAttribute('src', entry.src);
            entry.el.load();
          }
          entry.el.play().catch(() => {});
        } else {
          if (!entry.el.paused) entry.el.pause();
          if (entry.el.getAttribute('src')) {
            entry.el.removeAttribute('src');
            entry.el.load();
          }
        }
      }
      pool.active = nextActive;
    },
  };
  return pool;
}

interface MarqueeCardProps {
  instanceKey: string;
  project: Project;
  isClone: boolean;
  sectionActive: boolean;
  prefersReducedMotion: boolean;
  modalOpen: boolean;
  rowRef: React.RefObject<HTMLDivElement | null>;
  pool: DecoderPool;
  onSelect: (project: Project) => void;
}

function MarqueeVideoCard({
  instanceKey,
  project,
  isClone,
  sectionActive,
  prefersReducedMotion,
  modalOpen,
  rowRef,
  pool,
  onSelect,
}: MarqueeCardProps) {
  const { localizeProject, videoCatLabel, t } = useLanguage();
  const localized = localizeProject(project);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const unregister = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      if (!vid.paused) vid.pause();
      if (vid.getAttribute('src')) {
        vid.removeAttribute('src');
        vid.load();
      }
    }
    pool.visible.delete(instanceKey);
    pool.active.delete(instanceKey);
  }, [instanceKey, pool]);

  useEffect(() => {
    const canPlay =
      sectionActive &&
      !prefersReducedMotion &&
      !modalOpen &&
      !isScrollLocked() &&
      document.visibilityState !== 'hidden' &&
      Boolean(project.videoUrl);

    if (!canPlay) {
      unregister();
      pool.reconcile();
      return;
    }

    const btn = btnRef.current;
    const vid = videoRef.current;
    const root = rowRef.current;
    if (!btn || !vid || !root || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25 && project.videoUrl) {
          pool.visible.set(instanceKey, {
            el: vid,
            src: project.videoUrl,
            score: entry.intersectionRatio + (isClone ? 0 : 0.1),
          });
        } else {
          if (!vid.paused) vid.pause();
          if (vid.getAttribute('src')) {
            vid.removeAttribute('src');
            vid.load();
          }
          pool.visible.delete(instanceKey);
        }
        pool.reconcile();
      },
      { root, rootMargin: '0px', threshold: [0, 0.25, 0.6, 0.95] }
    );
    observer.observe(btn);

    return () => {
      observer.disconnect();
      unregister();
      pool.reconcile();
    };
  }, [
    sectionActive,
    prefersReducedMotion,
    modalOpen,
    project.videoUrl,
    rowRef,
    pool,
    instanceKey,
    isClone,
    unregister,
  ]);

  const tagText = project.videoSubcategory
    ? videoCatLabel(project.videoSubcategory)
    : t('Film', 'Filme');

  return (
    <button
      ref={btnRef}
      type="button"
      className="vd-mq-card"
      tabIndex={isClone ? -1 : 0}
      aria-hidden={isClone ? 'true' : undefined}
      aria-label={
        isClone
          ? undefined
          : t(`Play ${localized.title}`, `Reproduzir ${localized.title}`)
      }
      onClick={() => onSelect(project)}
    >
      <img
        src={optimizeCloudinaryUrl(project.image, 540)}
        alt={isClone ? '' : localized.title}
        className="vd-mq-poster"
        width={540}
        height={960}
        loading="lazy"
        decoding="async"
      />
      {!prefersReducedMotion && project.videoUrl && (
        <video
          ref={videoRef}
          poster={optimizeCloudinaryUrl(project.image, 540)}
          muted
          loop
          playsInline
          preload="none"
          className="vd-mq-video"
          aria-hidden="true"
        />
      )}
      <div className="vd-mq-scrim" aria-hidden="true" />
      <div className="vd-mq-meta">
        <span className="vd-mq-tag">{tagText}</span>
        <div className="vd-mq-title-row">
          <span className="vd-mq-title">{localized.title}</span>
          <span className="vd-mq-play" aria-hidden="true">
            <Play size={11} fill="currentColor" strokeWidth={0} />
          </span>
        </div>
      </div>
    </button>
  );
}

interface VideoMarqueeProps {
  row1: Project[];
  row2: Project[];
  modalOpen: boolean;
  prefersReducedMotion: boolean;
  onSelect: (project: Project) => void;
}

export default function VideoMarquee({
  row1,
  row2,
  modalOpen,
  prefersReducedMotion,
  onSelect,
}: VideoMarqueeProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);
  const poolRef = useRef<DecoderPool | null>(null);
  if (!poolRef.current) poolRef.current = createDecoderPool();
  const pool = poolRef.current;

  const [sectionActive, setSectionActive] = useState(false);

  useEffect(() => {
    const sync = (intersecting: boolean) => {
      setSectionActive(
        intersecting && !modalOpen && !isScrollLocked() && document.visibilityState !== 'hidden'
      );
    };

    const el = sectionRef.current;
    let isVisible = false;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          sync(isVisible);
        },
        { threshold: 0.28, rootMargin: '0px' }
      );
      observer.observe(el);
    } else {
      isVisible = true;
      sync(true);
    }

    const onVisibility = () => sync(isVisible);
    const onModalLock = () => sync(isVisible);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('razlo:modal-lock', onModalLock);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('razlo:modal-lock', onModalLock);
      pool.visible.clear();
      pool.active.clear();
    };
  }, [modalOpen, pool]);

  return (
    <div
      ref={sectionRef}
      className={`vd-marquee-zone${prefersReducedMotion ? ' is-reduced' : ''}`}
      aria-label={t('Video reels marquee', 'Galeria contínua de vídeos')}
    >
      <div className="vd-marquee-head">
        <span className="vd-live-pill">
          <span className="vd-live-dot" aria-hidden="true" />
          <span>{t('Now playing · Selected edits', 'Em exibição · Edições')}</span>
        </span>
      </div>

      <div ref={row1Ref} className="vd-mq-viewport">
        <div className="vd-mq-track vd-mq-track--left">
          {row1.map((project) => (
            <MarqueeVideoCard
              key={`r1-a-${project.id}`}
              instanceKey={`r1-a-${project.id}`}
              project={project}
              isClone={false}
              sectionActive={sectionActive}
              prefersReducedMotion={prefersReducedMotion}
              modalOpen={modalOpen}
              rowRef={row1Ref}
              pool={pool}
              onSelect={onSelect}
            />
          ))}
          {!prefersReducedMotion &&
            row1.map((project) => (
              <MarqueeVideoCard
                key={`r1-b-${project.id}`}
                instanceKey={`r1-b-${project.id}`}
                project={project}
                isClone
                sectionActive={sectionActive}
                prefersReducedMotion={prefersReducedMotion}
                modalOpen={modalOpen}
                rowRef={row1Ref}
                pool={pool}
                onSelect={onSelect}
              />
            ))}
        </div>
      </div>

      <div ref={row2Ref} className="vd-mq-viewport">
        <div className="vd-mq-track vd-mq-track--right">
          {row2.map((project) => (
            <MarqueeVideoCard
              key={`r2-a-${project.id}`}
              instanceKey={`r2-a-${project.id}`}
              project={project}
              isClone={false}
              sectionActive={sectionActive}
              prefersReducedMotion={prefersReducedMotion}
              modalOpen={modalOpen}
              rowRef={row2Ref}
              pool={pool}
              onSelect={onSelect}
            />
          ))}
          {!prefersReducedMotion &&
            row2.map((project) => (
              <MarqueeVideoCard
                key={`r2-b-${project.id}`}
                instanceKey={`r2-b-${project.id}`}
                project={project}
                isClone
                sectionActive={sectionActive}
                prefersReducedMotion={prefersReducedMotion}
                modalOpen={modalOpen}
                rowRef={row2Ref}
                pool={pool}
                onSelect={onSelect}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
