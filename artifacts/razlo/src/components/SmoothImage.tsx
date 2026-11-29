import { useEffect, useRef, useState } from 'react';
import { cn, cloudinarySrcSet, optimizeCloudinaryUrl, SIZES } from '../lib/utils';

interface SmoothImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  loading?: 'eager' | 'lazy';
  onLoad?: () => void;
}

const SmoothImage: React.FC<SmoothImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  sizes = SIZES.grid,
  objectFit = 'cover',
  loading = 'lazy',
  onLoad,
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  const optimizedSrc = optimizeCloudinaryUrl(src, 900);
  const srcSet = cloudinarySrcSet(src);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [optimizedSrc]);

  const handleLoad = () => {
    setLoaded(true);
    onLoad?.();
  };

  return (
    <div className={cn('relative overflow-hidden', containerClassName)}>
      {!loaded && (
        <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
      )}
      <img
        ref={imgRef}
        src={optimizedSrc}
        srcSet={srcSet || undefined}
        sizes={srcSet ? sizes : undefined}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={handleLoad}
        onError={() => setLoaded(true)}
        className={cn(
          'transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
          `object-${objectFit}`,
          className
        )}
        style={{ objectFit }}
      />
    </div>
  );
};

export default SmoothImage;
