import React, { createContext, useContext, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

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

export function CurtainProvider({ children }: CurtainProviderProps) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const navTarget = useRef<string>('');
  const routerNavigate = useNavigate();

  const navigate = useCallback(
    (path: string) => {
      navTarget.current = path;
      setPhase('in');
      setVisible(true);
    },
    []
  );

  const handleAnimationComplete = useCallback(() => {
    if (phase === 'in') {
      routerNavigate(navTarget.current);
      window.scrollTo(0, 0);
      setPhase('out');
    } else {
      setVisible(false);
    }
  }, [phase, routerNavigate]);

  return (
    <CurtainContext.Provider value={{ navigate }}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            key="curtain"
            className="fixed inset-0 z-[9000] bg-[#0E0E0E] pointer-events-none"
            initial={{ scaleY: phase === 'in' ? 0 : 1, originY: phase === 'in' ? 0 : 1 }}
            animate={{ scaleY: phase === 'in' ? 1 : 0, originY: phase === 'in' ? 0 : 1 }}
            transition={{ duration: 0.55, ease: [0.77, 0, 0.18, 1] }}
            onAnimationComplete={handleAnimationComplete}
          />
        )}
      </AnimatePresence>
    </CurtainContext.Provider>
  );
}
