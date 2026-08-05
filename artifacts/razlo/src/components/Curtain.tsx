import React, { createContext, useContext, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface CurtainContextValue {
  navigate: (path: string) => void;
}

const CurtainContext = createContext<CurtainContextValue | null>(null);

export function useCurtain() {
  const ctx = useContext(CurtainContext);
  if (!ctx) throw new Error('useCurtain must be used inside CurtainProvider');
  return ctx;
}

interface CurtainProviderProps {
  children: React.ReactNode;
}

// Signature easing used across the site + capsule shutter curve
const EASE: [number, number, number, number] = [0.77, 0, 0.18, 1];

const NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.12'/%3E%3C/svg%3E\")";

// Shared glass material for both capsule halves
const HALF_BASE =
  'will-change-transform overflow-hidden bg-white/[0.07] backdrop-blur-md backdrop-saturate-150 shadow-[0_8px_40px_rgba(0,0,0,0.35)]';

function CapsuleSheen() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/[0.04] via-40% to-transparent" />
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: NOISE_URI, backgroundSize: '128px 128px' }} />
    </div>
  );
}

export function CurtainProvider({ children }: CurtainProviderProps) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const navTarget = useRef<string>('');
  const routerNavigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const navigate = useCallback((path: string) => {
    navTarget.current = path;
    setPhase('in');
    setVisible(true);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    if (phase === 'in') {
      routerNavigate(navTarget.current);
      window.scrollTo(0, 0);
      setPhase('out');
    } else {
      setVisible(false);
    }
  }, [phase, routerNavigate]);

  // Expanding capsule split: two glass halves anchored at the center.
  // IN  — a thin central capsule swells to cover the viewport.
  // OUT — the two halves retract back into the capsule and vanish.
  const cover = phase === 'in';
  const leftScaleX = reduceMotion ? 1 : cover ? 1 : 0.05;
  const rightScaleX = reduceMotion ? 1 : cover ? 1 : 0.05;
  const leftRadius = reduceMotion ? '0rem 0rem 0rem 0rem' : cover ? '0rem 0rem 0rem 0rem' : '2.5rem 0rem 0rem 2.5rem';
  const rightRadius = reduceMotion ? '0rem 0rem 0rem 0rem' : cover ? '0rem 0rem 0rem 0rem' : '0rem 2.5rem 2.5rem 0rem';
  const duration = reduceMotion ? 0.2 : cover ? 0.62 : 0.55;
  const fadeDuration = reduceMotion ? 0.2 : 0.18;

  return (
    <CurtainContext.Provider value={{ navigate }}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="curtain"
            className="pointer-events-none fixed inset-0 z-[9000]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: fadeDuration }}
          >
            <motion.div
              className={`absolute inset-y-0 left-0 w-1/2 origin-right ${HALF_BASE}`}
              initial={{ scaleX: 0.05, opacity: 0, borderRadius: '2.5rem 0rem 0rem 2.5rem' }}
              animate={{ scaleX: leftScaleX, opacity: 1, borderRadius: leftRadius }}
              transition={{ duration, ease: EASE }}
            >
              <CapsuleSheen />
            </motion.div>
            <motion.div
              className={`absolute inset-y-0 right-0 w-1/2 origin-left ${HALF_BASE}`}
              initial={{ scaleX: 0.05, opacity: 0, borderRadius: '0rem 2.5rem 2.5rem 0rem' }}
              animate={{ scaleX: rightScaleX, opacity: 1, borderRadius: rightRadius }}
              transition={{ duration, ease: EASE }}
              onAnimationComplete={handleAnimationComplete}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </CurtainContext.Provider>
  );
}
