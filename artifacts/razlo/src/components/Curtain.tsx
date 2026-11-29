import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  startTransition,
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

const COVER_MS = 460;
const POST_MOUNT_HOLD_MS = 220;
const REVEAL_MS = 495;

export function CurtainProvider({ children }: { children: ReactNode }) {
  const routerNavigate = useNavigate();
  const location = useLocation();
  const [phase, setPhase] = useState<CurtainPhase>('idle');
  const lockRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const rafsRef = useRef<number[]>([]);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    rafsRef.current.forEach((id) => cancelAnimationFrame(id));
    rafsRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
    };
  }, [clearScheduled]);

  const navigate = useCallback(
    (path: string) => {
      const normalized = path.split('#')[0] || '/';
      if (normalized === location.pathname && !path.includes('#')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (lockRef.current) return;
      lockRef.current = true;
      clearScheduled();
      setPhase('covering');

      const prefetchPromise = preloadRoute(normalized);

      const coverTimer = window.setTimeout(async () => {
        setPhase('holding');
        await prefetchPromise;

        startTransition(() => {
          routerNavigate(path);
        });
        scrollToTopImmediate();

        const raf1 = requestAnimationFrame(() => {
          const raf2 = requestAnimationFrame(() => {
            const holdTimer = window.setTimeout(() => {
              setPhase('revealing');
              const revealTimer = window.setTimeout(() => {
                setPhase('idle');
                lockRef.current = false;
              }, REVEAL_MS);
              timersRef.current.push(revealTimer);
            }, POST_MOUNT_HOLD_MS);
            timersRef.current.push(holdTimer);
          });
          rafsRef.current.push(raf2);
        });
        rafsRef.current.push(raf1);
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
