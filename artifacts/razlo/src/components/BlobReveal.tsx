import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '../lib/utils';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NOISE_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.12'/%3E%3C/svg%3E\")";

interface BlobRevealProps {
  children: ReactNode;
  className?: string;
  /** seconds to wait after the section enters the viewport before the blob swells */
  delay?: number;
}

/**
 * Soft blob morph reveal.
 *
 * A glassy organic shape swells across the section headline and dissolves,
 * revealing the section beneath it — the same glass-over-content gesture as
 * the page shutter, at section scale. Plays once per section. Uses only
 * transform/opacity (plus a transient border-radius morph) and unmounts the
 * blob afterward — no persistent blur layers.
 */
export default function BlobReveal({ children, className, delay = 0 }: BlobRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.22 });
  const [played, setPlayed] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (inView && !played) setPlayed(true);
  }, [inView, played]);

  // Reduced motion: render content statically, no reveal at all.
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const active = played && !settled;

  return (
    <div ref={ref} className={cn('relative', className)}>
      {/* Section content — sits above the page background, below the blob */}
      <div className="relative z-[2]">{children}</div>

      {/* Glass blob sweeps over the section, then dissolves */}
      {active && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
          <motion.div
            className="absolute left-1/2 top-[5%] h-[52vh] w-[52vh] will-change-transform"
            initial={{
              x: '-50%',
              scale: 0.16,
              opacity: 0,
              borderRadius: '46% 54% 56% 44% / 52% 40% 60% 48%',
            }}
            animate={{
              x: '-50%',
              scale: 1,
              opacity: [0, 0.9, 0.55, 0],
              borderRadius: [
                '46% 54% 56% 44% / 52% 40% 60% 48%',
                '38% 62% 44% 56% / 56% 38% 62% 44%',
                '30% 70% 28% 72% / 64% 34% 66% 36%',
                '50% 50% 50% 50% / 50% 50% 50% 50%',
              ],
            }}
            transition={{ duration: 1.2, delay, ease: EASE, times: [0, 0.35, 0.7, 1] }}
            onAnimationComplete={() => setSettled(true)}
          >
            {/* glass rim */}
            <div className="absolute -inset-px rounded-full border border-white/30 dark:border-white/20" />
            {/* frosted fill — mostly clear in the middle so content reads through it */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.06),rgba(255,255,255,0.22)_55%,rgba(255,255,255,0.1)_78%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.04),rgba(255,255,255,0.16)_55%,rgba(255,255,255,0.12)_78%)]" />
            {/* amber accent glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_78%,rgba(177,93,46,0.22),transparent_58%)] dark:bg-[radial-gradient(circle_at_68%_78%,rgba(255,182,146,0.16),transparent_58%)]" />
            {/* film grain */}
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: NOISE_URI, backgroundSize: '128px 128px' }} />
          </motion.div>
        </div>
      )}
    </div>
  );
}
