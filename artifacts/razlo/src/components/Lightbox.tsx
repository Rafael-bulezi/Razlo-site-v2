import { useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SmoothImage from './SmoothImage';

interface LightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ images, currentIndex, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) < 60 && Math.abs(info.velocity.x) < 450) return;
    if (info.offset.x < 0) onNext();
    else onPrev();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[8000] flex items-center justify-center bg-black/95"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 text-white/70 hover:text-white transition-colors"
          aria-label="Close lightbox"
        >
          <X size={28} />
        </button>

        {/* Counter */}
        <span className="absolute top-5 left-5 text-white/50 text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </span>

        {/* Prev */}
        {images.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 text-white/70 hover:text-white transition-colors z-10 w-10 h-10 flex items-center justify-center"
            aria-label="Previous image"
          >
            <ChevronLeft size={32} />
          </button>
        )}

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="max-w-5xl max-h-[85vh] w-full mx-14 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
          drag={images.length > 1 ? 'x' : false}
          dragConstraints={{ left: -180, right: 180 }}
          dragElastic={0.72}
          onDragEnd={handleDragEnd}
          style={{ touchAction: 'pan-y' }}
          whileDrag={{ scale: 0.98, cursor: 'grabbing' }}
        >
          <SmoothImage
            src={images[currentIndex]}
            alt={`Image ${currentIndex + 1}`}
            className="max-h-[85vh] max-w-full w-auto h-auto rounded-lg"
            containerClassName="flex items-center justify-center"
            objectFit="contain"
            loading="eager"
          />
        </motion.div>

        {/* Next */}
        {images.length > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 text-white/70 hover:text-white transition-colors z-10 w-10 h-10 flex items-center justify-center"
            aria-label="Next image"
          >
            <ChevronRight size={32} />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
