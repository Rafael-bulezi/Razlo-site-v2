import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { Project } from '../../types/project';
import { useLanguage } from '../../i18n/LanguageContext';
import { isScrollLocked } from '../../lib/scrollLock';
import { optimizeCloudinaryUrl } from '../../lib/utils';

/* Keep concurrent video decoders strictly bounded (3 desktop / 2 mobile) so non-GPU laptops stay silky smooth. */
function readMaxActiveDecoders(): number {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(max-width: 640px)').matches ? 2 : 3;
  }
  return 3;
}

function evictVideo(el: HTMLVideoElement): void {
  if (!el.paused) el.pause();
  if (el.hasAttribute('src')) {
    el.removeAttribute('src');
    el.load();
  }
}

interface CardRegistration {
  el: HTMLVideoElement;
  src: string;
  isClone: boolean;
}

interface DecoderPool {
  maxDecoders: number;
  active: Map<string, HTMLVideoElement>;
  visible: Map<string, { el: HTMLVideoElement; src: string; score: number }>;
  registered: Map<string, CardRegistration>;
  byElement: WeakMap<Element, string>;
  rafId: number;
  enabled: boolean;
  scheduleReconcile: () => void;
  cancelScheduled: () => void;
  reconcile: () => void;
  evictAll: () => void;
}

function createDecoderPool(): DecoderPool {
  const pool: DecoderPool = {
    maxDecoders: readMaxActiveDecoders(),
    active: new Map(),
    visible: new Map(),
    registered: new Map(),
    byElement: new WeakMap(),
    rafId: 0,
    enabled: false,
    cancelScheduled() {
      if (pool.rafId) {
        window.cancelAnimationFrame(pool.rafId);
        pool.rafId = 0;
      }
    },
    scheduleReconcile() {
      if (!pool.enabled || pool.rafId) return;
      pool.rafId = window.requestAnimationFrame(() => {
        pool.rafId = 0;
        pool.reconcile();
      });
    },
    reconcile() {
      if (!pool.enabled) {
        pool.evictAll();
        return;
      }
      const cap = pool.maxDecoders;
      const ranked = Array.from(pool.visible.entries()).sort((a, b) => b[1].score - a[1].score);
      const nextActive = new Map<string, HTMLVideoElement>();
      for (let i = 0; i < Math.min(cap, ranked.length); i++) {
        nextActive.set(ranked[i][0], ranked[i][1].el);
      }

      /* Evict departing decoders BEFORE activating incoming ones so concurrency never spikes above cap */
      for (const [id, el] of pool.active.entries()) {
        if (!nextActive.has(id)) {
          evictVideo(el);
        }
      }

      for (const [id, el] of nextActive.entries()) {
        const entry = pool.visible.get(id);
        if (!entry) continue;
        if (el.getAttribute('src') !== entry.src) {
          el.setAttribute('src', entry.src);
          el.load();
        }
        if (el.paused) {
          el.play().catch(() => {});
        }
      }

      pool.active = nextActive;
    },
    evictAll() {
      pool.cancelScheduled();
      const seen = new Set<HTMLVideoElement>();
      for (const el of pool.active.values()) {
        seen.add(el);
        evictVideo(el);
      }
      for (const reg of pool.registered.values()) {
        if (!seen.has(reg.el)) {
          seen.add(reg.el);
          evictVideo(reg.el);
        }
      }
      pool.active.clear();
      pool.visible.clear();
    },
  };
  return pool;
}

interface MarqueeCardProps {
  instanceKey: string;
  project: Project;
  isClone: boolean;
  prefersReducedMotion: boolean;
  registerCard: (
    instanceKey: string,
    rowIndex: 0 | 1,
    btn: HTMLButtonElement | null,
    vid: HTMLVideoElement | null,
    src: string | undefined,
    isClone: boolean
  ) => void;
  rowIndex: 0 | 1;
  onSelect: (project: Project) => void;
}

const MarqueeVideoCard = memo(function MarqueeVideoCard({
  instanceKey,
  project,
  isClone,
  prefersReducedMotion,
  registerCard,
  rowIndex,
  onSelect,
}: MarqueeCardProps) {
  const { localizeProject, videoCatLabel, t } = useLanguage();
  const localized = localizeProject(project);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    registerCard(instanceKey, rowIndex, btnRef.current, videoRef.current, project.videoUrl, isClone);
    return () => {
      registerCard(instanceKey, rowIndex, null, null, undefined, isClone);
    };
  }, [instanceKey, rowIndex, project.videoUrl, isClone, registerCard, prefersReducedMotion]);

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
});

interface VideoMarqueeProps {
  row1: Project[];
  row2: Project[];
  modalOpen: boolean;
  prefersReducedMotion: boolean;
  onSelect: (project: Project) => void;
}

const VideoMarquee = memo(function VideoMarquee({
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
  const observersRef = useRef<[IntersectionObserver | null, IntersectionObserver | null]>([
    null,
    null,
  ]);
  const elementsRef = useRef<[Map<string, Element>, Map<string, Element>]>([
    new Map(),
    new Map(),
  ]);
  const poolRef = useRef<DecoderPool | null>(null);
  if (!poolRef.current) poolRef.current = createDecoderPool();
  const pool = poolRef.current;

  const [sectionActive, setSectionActive] = useState(false);

  const registerCard = useCallback(
    (
      instanceKey: string,
      rowIndex: 0 | 1,
      btn: HTMLButtonElement | null,
      vid: HTMLVideoElement | null,
      src: string | undefined,
      isClone: boolean
    ) => {
      const rowMap = elementsRef.current[rowIndex];
      const prevEl = rowMap.get(instanceKey);
      const observer = observersRef.current[rowIndex];

      if (!btn || !vid || !src) {
        if (prevEl) {
          observer?.unobserve(prevEl);
          pool.byElement.delete(prevEl);
          rowMap.delete(instanceKey);
        }
        const prevReg = pool.registered.get(instanceKey);
        if (prevReg) evictVideo(prevReg.el);
        pool.registered.delete(instanceKey);
        pool.visible.delete(instanceKey);
        pool.active.delete(instanceKey);
        if (pool.enabled) pool.scheduleReconcile();
        return;
      }

      if (prevEl && prevEl !== btn) {
        observer?.unobserve(prevEl);
        pool.byElement.delete(prevEl);
      }

      rowMap.set(instanceKey, btn);
      pool.byElement.set(btn, instanceKey);
      pool.registered.set(instanceKey, { el: vid, src, isClone });
      observer?.observe(btn);
    },
    [pool]
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 640px)');
    const syncCap = () => {
      pool.maxDecoders = mq.matches ? 2 : 3;
      if (pool.enabled) pool.scheduleReconcile();
    };
    syncCap();
    mq.addEventListener?.('change', syncCap);
    return () => mq.removeEventListener?.('change', syncCap);
  }, [pool]);

  useEffect(() => {
    let isVisible = false;
    const sync = () => {
      const bootActive =
        document.documentElement.classList.contains('rz-boot-active') ||
        document.getElementById('rz-boot') !== null;
      const next =
        isVisible &&
        !prefersReducedMotion &&
        !modalOpen &&
        !bootActive &&
        !isScrollLocked() &&
        document.visibilityState !== 'hidden';
      setSectionActive((prev) => (prev === next ? prev : next));
    };

    const el = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          const visibleNow = entry.isIntersecting && entry.intersectionRatio >= 0.01;
          const nextInView = visibleNow ? 'true' : 'false';
          if (el.dataset.inView !== nextInView) {
            el.dataset.inView = nextInView;
          }
          isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.28;
          sync();
        },
        { threshold: [0, 0.01, 0.28], rootMargin: '0px' }
      );
      observer.observe(el);
    } else {
      if (el) el.dataset.inView = 'true';
      isVisible = true;
      sync();
    }

    document.addEventListener('visibilitychange', sync);
    window.addEventListener('razlo:modal-lock', sync);
    window.addEventListener('razlo:boot-done', sync);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('razlo:modal-lock', sync);
      window.removeEventListener('razlo:boot-done', sync);
      pool.enabled = false;
      pool.evictAll();
    };
  }, [modalOpen, prefersReducedMotion, pool]);

  useEffect(() => {
    if (!sectionActive || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      pool.enabled = false;
      observersRef.current[0]?.disconnect();
      observersRef.current[1]?.disconnect();
      observersRef.current = [null, null];
      pool.evictAll();
      return;
    }

    pool.enabled = true;

    const createRowObserver = (rootEl: HTMLDivElement | null, rowIndex: 0 | 1) => {
      if (!rootEl) return null;
      const obs = new IntersectionObserver(
        (entries) => {
          let changed = false;
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            const key = pool.byElement.get(entry.target);
            if (!key) continue;
            const reg = pool.registered.get(key);
            if (!reg) continue;
            if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
              pool.visible.set(key, {
                el: reg.el,
                src: reg.src,
                score: entry.intersectionRatio + (reg.isClone ? 0 : 0.1),
              });
              changed = true;
            } else if (pool.visible.delete(key)) {
              changed = true;
            }
          }
          if (changed) pool.scheduleReconcile();
        },
        { root: rootEl, rootMargin: '0px', threshold: [0, 0.25, 0.6, 0.95] }
      );
      for (const el of elementsRef.current[rowIndex].values()) {
        obs.observe(el);
      }
      return obs;
    };

    const obs0 = createRowObserver(row1Ref.current, 0);
    const obs1 = createRowObserver(row2Ref.current, 1);
    observersRef.current = [obs0, obs1];

    return () => {
      pool.enabled = false;
      obs0?.disconnect();
      obs1?.disconnect();
      observersRef.current = [null, null];
      pool.evictAll();
    };
  }, [sectionActive, prefersReducedMotion, pool]);

  return (
    <div
      ref={sectionRef}
      data-section="videos-marquee"
      data-in-view="false"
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
              prefersReducedMotion={prefersReducedMotion}
              registerCard={registerCard}
              rowIndex={0}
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
                prefersReducedMotion={prefersReducedMotion}
                registerCard={registerCard}
                rowIndex={0}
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
              prefersReducedMotion={prefersReducedMotion}
              registerCard={registerCard}
              rowIndex={1}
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
                prefersReducedMotion={prefersReducedMotion}
                registerCard={registerCard}
                rowIndex={1}
                onSelect={onSelect}
              />
            ))}
        </div>
      </div>
    </div>
  );
});

export default VideoMarquee;
