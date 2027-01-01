import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { scrollToTopImmediate } from '../lib/lenis';
import { preloadRoute } from '../lib/routePrefetch';
import { clearAllScrollLocks } from '../lib/scrollLock';
import RazloLogo from './RazloLogo';

interface CurtainContextType {
  navigate: (path: string) => void;
}

type CurtainPhase = 'idle' | 'covering' | 'holding' | 'revealing';

const CurtainContext = createContext<CurtainContextType>({
  navigate: () => {},
});

export function useCurtain() {
  return useContext(CurtainContext);
}

const BOOT_HOLD_MS = 1750;
const BOOT_LIFT_FALLBACK_MS = 1400;
const BOOT_REDUCED_FADE_MS = 260;
const COVER_MS = 260;
const POST_MOUNT_HOLD_MS = 90;
const REVEAL_MS = 380;
const PREFETCH_TIMEOUT_MS = 650;
const HARD_FAILSAFE_MS = 1250;

const CURTAIN_STYLES = `
.razlo-curtain-porcelain {
  position: fixed;
  inset: 0;
  z-index: 9999;
  overflow: hidden;
  pointer-events: none;
}

.razlo-curtain-porcelain[data-phase="covering"],
.razlo-curtain-porcelain[data-phase="holding"] {
  pointer-events: auto;
}

.razlo-curtain-porcelain[data-phase="revealing"] {
  pointer-events: none !important;
}

.razlo-curtain-veil {
  position: absolute;
  inset: 0;
  background: #100d0b;
  will-change: transform, opacity;
  transform: translate3d(0, 100%, 0);
}

.razlo-curtain-sheet {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #0a0908;
  box-shadow: 0 -20px 52px rgba(0, 0, 0, 0.45);
  will-change: transform, opacity;
  transform: translate3d(0, 100%, 0);
}

.razlo-curtain-edge {
  display: block;
  width: 100%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(196, 92, 46, 0.65) 22%,
    rgba(250, 240, 230, 0.85) 50%,
    rgba(196, 92, 46, 0.65) 78%,
    transparent 100%
  );
  pointer-events: none;
}

.razlo-curtain-crest {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 24px;
  pointer-events: none;
  will-change: transform, opacity;
  opacity: 0;
}

.razlo-curtain-crest .razlo-logo {
  max-width: 48vw;
  max-height: 48vw;
}

.razlo-curtain-wordmark {
  font-family: var(--font-serif);
  font-weight: 500;
  font-size: clamp(2rem, 3.8vw, 2.75rem);
  letter-spacing: -0.02em;
  line-height: 1;
  color: #faf0e6;
}

.razlo-curtain-dot {
  color: #C45A1A;
}

.razlo-curtain-sub {
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: rgba(250, 240, 230, 0.64);
}

/* Cover: porcelain sheet rises cleanly from bottom */
.razlo-curtain-porcelain[data-phase="covering"] .razlo-curtain-veil {
  animation: rc-up-in 240ms cubic-bezier(0.76, 0, 0.24, 1) 0ms both;
}

.razlo-curtain-porcelain[data-phase="covering"] .razlo-curtain-sheet {
  animation: rc-up-in 260ms cubic-bezier(0.76, 0, 0.24, 1) 24ms both;
}

.razlo-curtain-porcelain[data-phase="covering"] .razlo-curtain-crest {
  animation: rc-crest-in 220ms cubic-bezier(0.22, 1, 0.36, 1) 70ms both;
}

/* Hold: solid curtain sits fully covering the viewport with the crest shown */
.razlo-curtain-porcelain[data-phase="holding"] .razlo-curtain-veil,
.razlo-curtain-porcelain[data-phase="holding"] .razlo-curtain-sheet {
  transform: translate3d(0, 0%, 0);
}

.razlo-curtain-porcelain[data-phase="holding"] .razlo-curtain-crest {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* Reveal: curtain lifts smoothly upward to expose the new route */
.razlo-curtain-porcelain[data-phase="revealing"] .razlo-curtain-crest {
  animation: rc-crest-out 180ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.razlo-curtain-porcelain[data-phase="revealing"] .razlo-curtain-sheet {
  animation: rc-up-out 360ms cubic-bezier(0.76, 0, 0.24, 1) 20ms both;
}

.razlo-curtain-porcelain[data-phase="revealing"] .razlo-curtain-veil {
  animation: rc-up-out 360ms cubic-bezier(0.76, 0, 0.24, 1) 60ms both;
}

@keyframes rc-up-in {
  from {
    transform: translate3d(0, 100%, 0);
  }
  to {
    transform: translate3d(0, 0%, 0);
  }
}

@keyframes rc-up-out {
  from {
    transform: translate3d(0, 0%, 0);
    opacity: 1;
  }
  to {
    transform: translate3d(0, -100%, 0);
    opacity: 0.96;
  }
}

@keyframes rc-crest-in {
  from {
    opacity: 0;
    transform: translate3d(0, 12px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes rc-crest-out {
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
  to {
    opacity: 0;
    transform: translate3d(0, -10px, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .razlo-curtain-porcelain[data-phase="covering"] .razlo-curtain-veil,
  .razlo-curtain-porcelain[data-phase="covering"] .razlo-curtain-sheet,
  .razlo-curtain-porcelain[data-phase="revealing"] .razlo-curtain-sheet,
  .razlo-curtain-porcelain[data-phase="revealing"] .razlo-curtain-veil,
  .razlo-curtain-porcelain[data-phase="covering"] .razlo-curtain-crest,
  .razlo-curtain-porcelain[data-phase="revealing"] .razlo-curtain-crest {
    animation-duration: 120ms;
    animation-delay: 0ms;
  }
}
`;

/**
 * Lifts the inline first-visit boot curtain once the route is committed.
 * The curtain in index.html starts animating at first paint and holds for
 * ~1.75s from that paint before lifting, so JS download/hydration time is
 * absorbed into the hold instead of skipping the animation.
 */
export function BootLift() {
  useEffect(() => {
    const boot = document.getElementById('rz-boot');
    if (!boot) {
      document.documentElement.classList.remove('rz-boot-active');
      window.dispatchEvent(new Event('razlo:boot-done'));
      return;
    }
    const bootEl = boot;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const veil = bootEl.querySelector<HTMLElement>('.rz-boot-veil');

    let holdTimer = 0;
    let raf1 = 0;
    let raf2 = 0;
    let fallbackTimer = 0;
    let finished = false;

    const cleanup = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallbackTimer);
      veil?.removeEventListener('animationend', onVeilEnd);
      document.documentElement.classList.remove('rz-boot-active');
      bootEl.remove();
      window.dispatchEvent(new Event('razlo:boot-done'));
    };

    function onVeilEnd(event: AnimationEvent) {
      if (event.target === veil && event.animationName === 'rz-boot-up-out') cleanup();
    }

    const startLift = () => {
      if (finished) return;

      if (reducedMotion) {
        document.documentElement.classList.remove('rz-boot-active');
        bootEl.classList.add('is-fading');
        fallbackTimer = window.setTimeout(cleanup, BOOT_REDUCED_FADE_MS);
        return;
      }

      // Double-rAF lets React hydration/paint yield before starting the compositor lift.
      raf1 = window.requestAnimationFrame(() => {
        if (finished) return;
        raf2 = window.requestAnimationFrame(() => {
          if (finished) return;
          // Release scroll lock and page background in the same frame the curtain starts lifting.
          document.documentElement.classList.remove('rz-boot-active');
          veil?.addEventListener('animationend', onVeilEnd);
          bootEl.classList.add('is-lifting');
          fallbackTimer = window.setTimeout(cleanup, BOOT_LIFT_FALLBACK_MS);
        });
      });
    };

    const scheduleFromPaint = () => {
      const paintT0 = (window as Window & { __RAZLO_PAINT_T0?: number | null }).__RAZLO_PAINT_T0;
      if (typeof paintT0 === 'number') {
        const remaining = Math.max(0, BOOT_HOLD_MS - (performance.now() - paintT0));
        holdTimer = window.setTimeout(startLift, remaining);
      } else {
        // First paint has not completed yet; anchor the hold to the next painted frame.
        raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => {
            if (!finished) {
              holdTimer = window.setTimeout(startLift, BOOT_HOLD_MS);
            }
          });
        });
      }
    };

    scheduleFromPaint();

    return () => {
      finished = true;
      window.clearTimeout(holdTimer);
      window.clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      veil?.removeEventListener('animationend', onVeilEnd);
    };
  }, []);

  return null;
}

export function CurtainProvider({ children }: { children: ReactNode }) {
  const routerNavigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<CurtainPhase>('idle');
  const [navCycle, setNavCycle] = useState(0);
  const phaseRef = useRef<CurtainPhase>('idle');
  const seqRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const failsafeRef = useRef<number | null>(null);
  const internalNavRef = useRef(false);

  phaseRef.current = phase;

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const clearFailsafe = useCallback(() => {
    if (failsafeRef.current !== null) {
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
  }, []);

  const resetToIdle = useCallback(() => {
    clearScheduled();
    clearFailsafe();
    internalNavRef.current = false;
    clearAllScrollLocks();
    setPhase('idle');
  }, [clearScheduled, clearFailsafe]);

  useEffect(() => {
    return () => {
      clearScheduled();
      clearFailsafe();
    };
  }, [clearScheduled, clearFailsafe]);

  /* Cancel stale curtain transitions if browser Back/Forward changes the route externally */
  useEffect(() => {
    if (internalNavRef.current) {
      internalNavRef.current = false;
      return;
    }
    if (phaseRef.current === 'covering' || phaseRef.current === 'holding') {
      seqRef.current += 1;
      resetToIdle();
    }
  }, [location.pathname, location.search, location.hash, resetToIdle]);

  const navigate = useCallback(
    (path: string) => {
      const normalized = path.split('?')[0].split('#')[0] || '/';
      const currentClean = location.pathname || '/';
      const currentFull = `${location.pathname}${location.search}${location.hash}`;

      if (normalized === currentClean && !path.includes('#') && !path.includes('?')) {
        seqRef.current += 1;
        resetToIdle();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (path === currentFull) {
        seqRef.current += 1;
        resetToIdle();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const seq = ++seqRef.current;
      const alreadyCovered = phaseRef.current === 'holding';
      clearScheduled();
      clearFailsafe();

      /* Single wall-clock failsafe from navigation start: never resets across phases */
      failsafeRef.current = window.setTimeout(() => {
        if (seq === seqRef.current) {
          resetToIdle();
        }
      }, HARD_FAILSAFE_MS);

      /* Kick off lazy chunk prefetch immediately (strip /pt prefix to match lazy route map) */
      const prefetchTarget = normalized.replace(/^\/pt(?=\/|$)/, '') || '/';
      const prefetchWithTimeout = Promise.race([
        preloadRoute(prefetchTarget).catch(() => undefined),
        new Promise<void>((resolve) => {
          const t = window.setTimeout(resolve, PREFETCH_TIMEOUT_MS);
          timersRef.current.push(t);
        }),
      ]);

      const performSwapAndReveal = async () => {
        if (seq !== seqRef.current) return;
        setPhase('holding');

        try {
          await prefetchWithTimeout;
        } finally {
          if (seq !== seqRef.current) return;
          clearAllScrollLocks();
          internalNavRef.current = true;
          routerNavigate(path);
          scrollToTopImmediate();

          const holdTimer = window.setTimeout(() => {
            if (seq !== seqRef.current) return;
            setPhase('revealing');

            const revealTimer = window.setTimeout(() => {
              if (seq !== seqRef.current) return;
              resetToIdle();
            }, REVEAL_MS);
            timersRef.current.push(revealTimer);
          }, POST_MOUNT_HOLD_MS);
          timersRef.current.push(holdTimer);
        }
      };

      if (alreadyCovered) {
        void performSwapAndReveal();
        return;
      }

      setNavCycle((c) => c + 1);
      setPhase('covering');

      const coverTimer = window.setTimeout(() => {
        void performSwapAndReveal();
      }, COVER_MS);

      timersRef.current.push(coverTimer);
    },
    [location.pathname, location.search, location.hash, routerNavigate, clearScheduled, clearFailsafe, resetToIdle]
  );

  const contextValue = useMemo(() => ({ navigate }), [navigate]);

  return (
    <CurtainContext.Provider value={contextValue}>
      {children}
      {phase !== 'idle' && (
        <>
          <style>{CURTAIN_STYLES}</style>
          <div
            key={navCycle}
            className="razlo-curtain-porcelain"
            data-phase={phase}
            aria-hidden="true"
          >
            <div className="razlo-curtain-veil" />
            <div className="razlo-curtain-sheet">
              <span className="razlo-curtain-edge" />
              <span className="razlo-curtain-edge" />
            </div>
            <div className="razlo-curtain-crest">
              <RazloLogo size={228} mode="shutter" />
              <span className="razlo-curtain-wordmark">
                RAZLO<span className="razlo-curtain-dot">.</span>
              </span>
              <span className="razlo-curtain-sub">DIGITAL STUDIO</span>
            </div>
          </div>
        </>
      )}
    </CurtainContext.Provider>
  );
}
