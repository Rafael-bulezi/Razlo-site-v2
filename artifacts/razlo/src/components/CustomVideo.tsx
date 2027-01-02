import { useRef, useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  Volume1,
  VolumeX,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface CustomVideoProps {
  src: string;
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

const CustomVideo: React.FC<CustomVideoProps> = ({
  src,
  poster,
  className = '',
  autoPlay = false,
  loop = true,
  muted = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);

  const [playing, setPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(muted);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExpandedFallback, setIsExpandedFallback] = useState(false);
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const [isTouchDevice] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(hover: none)').matches
      : false
  );

  const bumpControls = useCallback(() => {
    setShowControls(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    if (isTouchDevice) return;
    hideTimerRef.current = window.setTimeout(() => {
      if (videoRef.current && !videoRef.current.paused) {
        setShowControls(false);
      }
    }, 3400);
  }, [isTouchDevice]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const onTimeUpdate = () => {
      setCurrentTime(vid.currentTime || 0);
      if (vid.duration && Number.isFinite(vid.duration)) {
        setDuration((prev) => (prev === vid.duration ? prev : vid.duration));
      }
    };
    const onPlay = () => setPlaying(true);
    const onPause = () => {
      setPlaying(false);
      setShowControls(true);
    };
    const onVolumeChange = () => {
      setIsMuted(vid.muted || vid.volume === 0);
      if (vid.volume > 0) setVolume(vid.volume);
    };

    vid.addEventListener('timeupdate', onTimeUpdate);
    vid.addEventListener('play', onPlay);
    vid.addEventListener('pause', onPause);
    vid.addEventListener('volumechange', onVolumeChange);

    if (autoPlay) {
      vid.play().catch(() => {
        vid.muted = true;
        setIsMuted(true);
        vid.play().catch(() => {});
      });
    }

    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      vid.removeEventListener('timeupdate', onTimeUpdate);
      vid.removeEventListener('play', onPlay);
      vid.removeEventListener('pause', onPause);
      vid.removeEventListener('volumechange', onVolumeChange);
    };
  }, [autoPlay, src]);

  useEffect(() => {
    const vid = videoRef.current;
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      if (vid) {
        if (!vid.paused) vid.pause();
        if (vid.hasAttribute('src')) {
          vid.removeAttribute('src');
          vid.load();
        }
      }
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      const active =
        document.fullscreenElement === containerRef.current ||
        document.fullscreenElement === videoRef.current;
      setIsFullscreen(Boolean(active));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isExpandedFallback) {
        setIsExpandedFallback(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKey);
    };
  }, [isExpandedFallback]);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPlaying(true);
      bumpControls();
    } else {
      vid.pause();
      setPlaying(false);
      setShowControls(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.muted || vid.volume === 0) {
      const nextVol = volume > 0.05 ? volume : 0.8;
      vid.muted = false;
      vid.volume = nextVol;
      setVolume(nextVol);
      setIsMuted(false);
    } else {
      vid.muted = true;
      setIsMuted(true);
    }
    bumpControls();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextVol = parseFloat(e.target.value);
    vid.volume = nextVol;
    vid.muted = nextVol === 0;
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
    bumpControls();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid || !duration) return;
    const target = parseFloat(e.target.value);
    vid.currentTime = target;
    setCurrentTime(target);
    bumpControls();
  };

  const toggleFullView = async (e: React.MouseEvent) => {
    e.stopPropagation();
    bumpControls();
    const container = containerRef.current;
    const vid = videoRef.current as (HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    }) | null;

    if (isFullscreen) {
      await document.exitFullscreen?.().catch(() => {});
      return;
    }
    if (isExpandedFallback) {
      setIsExpandedFallback(false);
      return;
    }

    if (container?.requestFullscreen) {
      try {
        await container.requestFullscreen();
        return;
      } catch {
        // Fall through to inline full-viewport expand or Safari webkitEnterFullscreen
      }
    }
    if (vid?.webkitEnterFullscreen) {
      try {
        vid.webkitEnterFullscreen();
        return;
      } catch {
        // Fall through to inline full-viewport expand
      }
    }
    setIsExpandedFallback(true);
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const fullViewActive = isFullscreen || isExpandedFallback;
  const isPortrait = dims ? dims.h > dims.w : false;
  const aspectStyle =
    !fullViewActive && dims ? { aspectRatio: `${dims.w} / ${dims.h}` } : undefined;

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      ref={containerRef}
      style={aspectStyle}
      className={cn(
        'group overflow-hidden ring-1 ring-white/15',
        fullViewActive
          ? 'fixed inset-0 z-[1200] w-screen h-[100dvh] rounded-none flex items-center justify-center bg-black shadow-[0_24px_70px_rgba(0,0,0,0.45)]'
          : cn(
              'relative rounded-2xl bg-[#0b0806] shadow-[0_24px_70px_rgba(0,0,0,0.45)]',
              dims
                ? isPortrait
                  ? 'h-full w-auto max-w-full max-h-full'
                  : 'w-full h-auto max-w-full max-h-full'
                : 'w-full h-full',
              className
            )
      )}
      onMouseEnter={bumpControls}
      onMouseMove={bumpControls}
      onMouseLeave={() => {
        if (hideTimerRef.current) {
          window.clearTimeout(hideTimerRef.current);
          hideTimerRef.current = null;
        }
        if (playing) setShowControls(false);
      }}
      onClick={() => {
        if (!playing) {
          togglePlay();
        } else {
          bumpControls();
        }
      }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        loop={loop}
        muted={isMuted}
        playsInline
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth > 0 && v.videoHeight > 0) {
            setDims({ w: v.videoWidth, h: v.videoHeight });
          }
          if (v.duration && Number.isFinite(v.duration)) {
            setDuration(v.duration);
          }
        }}
        className={cn(
          'block w-full h-full',
          fullViewActive ? 'object-contain' : 'object-cover'
        )}
      />

      {/* Big Play Overlay when paused */}
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/15"
          aria-label="Play video"
        >
          <span className="razlo-glass-control razlo-glass-control--dark flex h-16 w-16 items-center justify-center rounded-full transition-transform hover:scale-105">
            <Play size={24} className="text-white ml-1" fill="currentColor" />
          </span>
        </button>
      )}

      {/* Full Bottom Controls Overlay */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pb-3 pt-8 transition-opacity duration-300',
          showControls || !playing || isTouchDevice ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
      >
        {/* Interactive Seek Bar */}
        <div className="relative flex h-4 items-center">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f08b49] to-[#df5b18]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label="Seek video"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>

        {/* Control Row: Play, Volume + Slider, Timecode, Full View */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-[#FFB692] transition-colors"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>

            <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-1">
              <button
                type="button"
                onClick={toggleMute}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white hover:text-[#FFB692] transition-colors"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                <VolumeIcon size={16} />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Adjust volume"
                className="w-14 sm:w-20 h-1 cursor-pointer accent-[#e86a24]"
              />
            </div>

            <span className="text-[11px] font-medium tabular-nums text-white/80 select-none">
              {formatDuration(currentTime)} / {formatDuration(duration)}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullView}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:text-[#FFB692] transition-colors"
            aria-label={fullViewActive ? 'Exit full view' : 'Full view'}
            title={fullViewActive ? 'Exit full view' : 'Full view'}
          >
            {fullViewActive ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomVideo;
