import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import SmoothImage from './SmoothImage';
import Lightbox from './Lightbox';
import { cn } from '../lib/utils';

interface MediaCarouselProps {
  images: string[];
  className?: string;
}

const MediaCarousel: React.FC<MediaCarouselProps> = ({ images, className = '' }) => {
  const [current, setCurrent] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  if (!images.length) return null;

  return (
    <>
      <div className={cn('relative group overflow-hidden rounded-xl', className)}>
        <SmoothImage
          src={images[current]}
          alt={`Gallery image ${current + 1}`}
          className="w-full h-full"
          containerClassName="w-full h-full"
        />
        {/* Controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    'w-1.5 h-1.5 rounded-full transition-all',
                    i === current ? 'bg-white w-4' : 'bg-white/50'
                  )}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
        {/* Expand button */}
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
          aria-label="Expand"
        >
          <Expand size={14} />
        </button>
      </div>
      {lightboxOpen && (
        <Lightbox
          images={images}
          currentIndex={current}
          onClose={() => setLightboxOpen(false)}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
};

export default MediaCarousel;
