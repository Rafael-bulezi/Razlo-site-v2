import { ReactNode, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

const PILL_WIDTH = 8;
const PILL_HEIGHT = 24;
const PILL_RADIUS = 12;
const EASE = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

interface PillRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * One deliberate scroll handoff. A centered pill expands into the next section,
 * holds while its content enters, then contracts away so normal page scrolling
 * continues. It is deliberately used sparingly, not around every section.
 */
export default function PillReveal({ children, className }: PillRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const root = rootRef.current;
      const frame = frameRef.current;
      if (!root || !frame) return;

      const viewportHeight = window.innerHeight;
      const top = root.getBoundingClientRect().top + window.scrollY;
      const progress = Math.max(0, Math.min(1, (window.scrollY - top) / viewportHeight));
      const rawExpand =
        progress < 0.35 ? progress / 0.35 : progress < 0.7 ? 1 : 1 - (progress - 0.7) / 0.3;
      const expansion = EASE(Math.max(0, Math.min(1, rawExpand)));
      const insetX = (1 - expansion) * 50;
      const insetY = (1 - expansion) * 50;
      const radius = PILL_RADIUS * (1 - expansion);

      frame.style.clipPath =
        expansion < 0.01
          ? `inset(calc(50% - ${PILL_HEIGHT / 2}px) calc(50% - ${PILL_WIDTH / 2}px) round ${PILL_RADIUS}px)`
          : `inset(${insetY}% ${insetX}% round ${radius}px)`;

      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      {/* This short track owns only the transition; the actual long-form section follows normally. */}
      <div className="relative h-svh">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div
            ref={frameRef}
            className="absolute inset-0 overflow-hidden bg-[#EAE6DE] will-change-[clip-path]"
            style={{
              clipPath: `inset(calc(50% - ${PILL_HEIGHT / 2}px) calc(50% - ${PILL_WIDTH / 2}px) round ${PILL_RADIUS}px)`,
            }}
          >
            <div className="absolute inset-0 overflow-hidden">{children}</div>
          </div>
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}