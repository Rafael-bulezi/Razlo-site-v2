import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { scrollToTopImmediate } from '../lib/lenis';
import { preloadRoute } from '../lib/routePrefetch';
import RazloLogo from './RazloLogo';
import './Curtain.css';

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

const COVER_MS = 420;
const POST_MOUNT_HOLD_MS = 220;
const REVEAL_MS = 480;
const PREFETCH_TIMEOUT_MS = 1400;
const FAILSAFE_RESET_MS = 2400;

export function CurtainProvider({ children }: { children: ReactNode }) {
  const routerNavigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<CurtainPhase>('idle');
  const seqRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
    };
  }, [clearScheduled]);

  /* Hard failsafe: guarantee browser Back/Forward or unexpected stalls never trap the overlay */
  useEffect(() => {
    if (phase === 'idle') return;
    const failsafe = window.setTimeout(() => {
      setPhase('idle');
    }, FAILSAFE_RESET_MS);
    return () => window.clearTimeout(failsafe);
  }, [phase]);

  const navigate = useCallback(
    (path: string) => {
      const normalized = path.split('?')[0].split('#')[0] || '/';
      const currentClean = location.pathname || '/';
      if (normalized === currentClean && !path.includes('#')) {
        clearScheduled();
        seqRef.current += 1;
        setPhase('idle');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const seq = ++seqRef.current;
      clearScheduled();
      setPhase('covering');

      const prefetchWithTimeout = Promise.race([
        preloadRoute(normalized).catch(() => undefined),
        new Promise<void>((resolve) => {
          const t = window.setTimeout(resolve, PREFETCH_TIMEOUT_MS);
          timersRef.current.push(t);
        }),
      ]);

      const coverTimer = window.setTimeout(async () => {
        if (seq !== seqRef.current) return;
        setPhase('holding');

        try {
          await prefetchWithTimeout;
        } finally {
          if (seq === seqRef.current) {
            document.body.style.overflow = '';
            routerNavigate(path);
            scrollToTopImmediate();

            const holdTimer = window.setTimeout(() => {
              if (seq !== seqRef.current) return;
              setPhase('revealing');

              const revealTimer = window.setTimeout(() => {
                if (seq !== seqRef.current) return;
                setPhase('idle');
              }, REVEAL_MS);
              timersRef.current.push(revealTimer);
            }, POST_MOUNT_HOLD_MS);
            timersRef.current.push(holdTimer);
          }
        }
      }, COVER_MS);

      timersRef.current.push(coverTimer);
    },
    [location.pathname, routerNavigate, clearScheduled]
  );

  return (
    <CurtainContext.Provider value={{ navigate }}>
      {children}
      {phase !== 'idle' && (
        <div
          className="razlo-curtain"
          data-phase={phase}
          aria-hidden="true"
        >
          <div className="razlo-curtain-back" />
          <div className="razlo-curtain-front">
            <span className="razlo-curtain-line" />
            <span className="razlo-curtain-line" />
          </div>
          <div className="razlo-curtain-crest">
            <RazloLogo size={96} mode="cinema" />
            <span className="razlo-curtain-wordmark">
              RAZLO<span className="razlo-curtain-dot">.</span>
            </span>
            <span className="razlo-curtain-sub">DIGITAL STUDIO</span>
          </div>
        </div>
      )}
    </CurtainContext.Provider>
  );
}
