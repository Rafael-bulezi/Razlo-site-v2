import { useEffect, useRef, useState, useCallback } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { optimizeCloudinaryUrl } from '../../lib/utils';
import { lockBodyScroll } from '../../lib/scrollLock';
import './StudioCoversFan.css';

const COVERS = [
  {
    id: 1,
    title: 'Vector Collapse',
    category: 'Editorial Cover',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785376/file_00000000a0dc71f4a74b40b4cd6102a9_helsph.png',
  },
  {
    id: 2,
    title: 'Chronos Monolith',
    category: 'Creative Direction',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785344/file_000000001408720a9863b53a9ed83b51_yqjlpn.png',
  },
  {
    id: 3,
    title: 'Neon Odyssey',
    category: 'Visual Concept',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785349/file_00000000259871f4bb61673811cd2f1f_wncdiu.png',
  },
  {
    id: 4,
    title: 'Solar Eclipse',
    category: 'Digital Cover',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785361/file_00000000d0e0724399bbd96dafb507bf_jomstw.png',
  },
  {
    id: 5,
    title: 'Sovereign Realm',
    category: 'Brand Poster',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785375/file_0000000006ec71f49ecefccd3c3e96d3_lr3kz3.png',
  },
  {
    id: 6,
    title: 'Aura Horizon',
    category: 'Editorial Visual',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785334/file_00000000561c71f490506870429048f0_geaybe.png',
  },
  {
    id: 7,
    title: 'Hyper Prism',
    category: 'Graphic Art',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785304/file_000000001bbc71f4baa9595f025ff973_hfpre9.png',
  },
  {
    id: 8,
    title: 'Cyber Genesis',
    category: 'Creative Poster',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785303/file_0000000032047243b1cb90ce317b8b06_amrqgg.png',
  },
  {
    id: 9,
    title: 'Astral Echo',
    category: 'Visual Identity',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1786785301/file_00000000dd2071f4b0fc8f0d1fbf30ce_i7qm0r.png',
  },
];

/* Desktop: wide U-shaped 9-card spread. Mobile: U-shaped 5 center cards */
const FAN_ALL = [
  { tx: -312, ty: -32, a: 15, d: 0.04 },
  { tx: -234, ty: -10, a: 11, d: 0.08 },
  { tx: -156, ty: 8, a: 7, d: 0.12 },
  { tx: -78, ty: 20, a: 3.5, d: 0.16 },
  { tx: 0, ty: 26, a: 0, d: 0.20 },
  { tx: 78, ty: 20, a: -3.5, d: 0.24 },
  { tx: 156, ty: 8, a: -7, d: 0.28 },
  { tx: 234, ty: -10, a: -11, d: 0.32 },
  { tx: 312, ty: -32, a: -15, d: 0.36 },
];

const MOBILE_INDICES = [1, 3, 4, 5, 7]; // 5 cards for mobile
const FAN_MOBILE = [
  { tx: -136, ty: -12, a: 11, d: 0.04 },
  { tx: -68, ty: 6, a: 5.5, d: 0.1 },
  { tx: 0, ty: 16, a: 0, d: 0.16 },
  { tx: 68, ty: 6, a: -5.5, d: 0.22 },
  { tx: 136, ty: -12, a: -11, d: 0.28 },
];

export default function StudioCoversFan() {
  const fanRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);

  // Responsive breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Intersection reveal
  useEffect(() => {
    const fan = fanRef.current;
    if (!fan) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          fan.classList.remove('pre');
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(fan);
    return () => io.disconnect();
  }, []);

  // Gallery keyboard
  useEffect(() => {
    if (!galleryOpen) return;
    const releaseScrollLock = lockBodyScroll('covers-vault-gallery');
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGalleryOpen(false);
      if (e.key === 'ArrowLeft') setGalleryIdx((p) => (p - 1 + COVERS.length) % COVERS.length);
      if (e.key === 'ArrowRight') setGalleryIdx((p) => (p + 1) % COVERS.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      releaseScrollLock();
      window.removeEventListener('keydown', handleKey);
    };
  }, [galleryOpen]);

  const pad = (n: number) => String(n + 1).padStart(2, '0');

  const openGallery = useCallback((coverIndex: number) => {
    setGalleryIdx(coverIndex);
    setGalleryOpen(true);
  }, []);

  const visibleCovers = isMobile
    ? MOBILE_INDICES.map((i) => ({ cover: COVERS[i], originalIndex: i }))
    : COVERS.map((c, i) => ({ cover: c, originalIndex: i }));

  const fanConfig = isMobile ? FAN_MOBILE : FAN_ALL;

  return (
    <section className="scv-sec" id="studio-covers">
      <div className="scv-head">
        <p className="scv-k">Razlo Studio / Editorial Archive</p>
        <h2 className="scv-h2">
          Studio covers &amp;<br />
          <span className="scv-pill razlo-glass-pill"><span>posters vault.</span></span>
        </h2>
        <p className="scv-lede">
          A curated collection of editorial covers, creative direction posters, and visual concepts.
        </p>
      </div>

      <div className="scv-fan-wrap">
        <div className="scv-fan pre" ref={fanRef}>
          {visibleCovers.map(({ cover, originalIndex }, i) => {
            const cfg = fanConfig[i];
            return (
              <button
                key={cover.id}
                type="button"
                className="scv-card"
                style={
                  {
                    '--tx': `${cfg.tx}%`,
                    '--a': `${cfg.a}deg`,
                    '--ty': `${cfg.ty}px`,
                    '--d': `${cfg.d}s`,
                  } as React.CSSProperties
                }
                aria-label={`Open cover ${pad(originalIndex)}: ${cover.title}`}
                onClick={() => openGallery(originalIndex)}
              >
                <img
                  src={optimizeCloudinaryUrl(cover.image, 520)}
                  alt={cover.title}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="scv-scrim" />
                <span className="scv-num">{pad(originalIndex)}</span>
                <span className="scv-nm">{cover.title}</span>
                <span className="scv-ct">{cover.category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* "See All" button */}
      <button
        type="button"
        className="scv-see-all"
        onClick={() => openGallery(0)}
      >
        {isMobile ? `See all ${COVERS.length} covers` : 'Full screen'}
        <span className="scv-see-arrow">↗</span>
      </button>

      {/* Fullscreen Gallery Overlay */}
      <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {galleryOpen && (
          <m.div
            className="scv-gallery-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              className="scv-gal-close"
              onClick={() => setGalleryOpen(false)}
              aria-label="Close gallery"
            >
              <X size={18} />
            </button>

            <span className="scv-gal-counter">
              {galleryIdx + 1} / {COVERS.length}
            </span>

            <button
              type="button"
              className="scv-gal-nav scv-gal-prev"
              onClick={() => setGalleryIdx((p) => (p - 1 + COVERS.length) % COVERS.length)}
              aria-label="Previous cover"
            >
              <ChevronLeft size={28} />
            </button>

            <m.div
              key={galleryIdx}
              className="scv-gal-stage"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <img
                src={optimizeCloudinaryUrl(COVERS[galleryIdx].image, 1400)}
                alt={COVERS[galleryIdx].title}
                decoding="async"
                className="scv-gal-img"
              />
              <div className="scv-gal-caption">
                <span className="scv-gal-title">{COVERS[galleryIdx].title}</span>
                <span className="scv-gal-cat">{COVERS[galleryIdx].category}</span>
              </div>
            </m.div>

            <button
              type="button"
              className="scv-gal-nav scv-gal-next"
              onClick={() => setGalleryIdx((p) => (p + 1) % COVERS.length)}
              aria-label="Next cover"
            >
              <ChevronRight size={28} />
            </button>

            <div className="scv-gal-dots">
              {COVERS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`scv-dot ${i === galleryIdx ? 'active' : ''}`}
                  onClick={() => setGalleryIdx(i)}
                  aria-label={`Go to cover ${i + 1}`}
                />
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
      </LazyMotion>

    </section>
  );
}
