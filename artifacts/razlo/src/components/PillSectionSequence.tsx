import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../lib/utils';

const PILL_WIDTH = 8;
const PILL_HEIGHT = 24;
const PILL_RADIUS = 12;
const SEGMENT_VH = 2;
const EASE = (value: number) =>
  value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

export interface PillSection {
  id: string;
  mode: 'light' | 'dark';
  children: ReactNode;
}

interface PillSectionSequenceProps {
  sections: PillSection[];
}

/**
 * A deliberate scroll story: every section is revealed by one centered pill.
 * The long scroll track drives expand → hold → contract, while the visual
 * stage remains pinned. This is intentionally structural, not decorative.
 */
export default function PillSectionSequence({ sections }: PillSectionSequenceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    let raf = 0;
    let lastIndex = 0;
    const update = () => {
      const root = rootRef.current;
      const frame = frameRef.current;
      if (!root || !frame) return;

      const viewportHeight = window.innerHeight;
      const start = root.getBoundingClientRect().top + window.scrollY;
      const rawSegment = (window.scrollY - start) / (viewportHeight * SEGMENT_VH);
      const index = Math.max(0, Math.min(sections.length - 1, Math.floor(rawSegment)));
      const local = Math.max(0, Math.min(1, rawSegment - index));
      const isLast = index === sections.length - 1;
      const rawExpand =
        local < 0.35 ? local / 0.35 : local < 0.65 || isLast ? 1 : 1 - (local - 0.65) / 0.35;
      const expansion = EASE(Math.max(0, Math.min(1, rawExpand)));

      const insetX = (1 - expansion) * 50;
      const insetY = (1 - expansion) * 50;
      const radius = Math.max(0, PILL_RADIUS * (1 - expansion));
      frame.style.clipPath =
        expansion < 0.01
          ? `inset(calc(50% - ${PILL_HEIGHT / 2}px) calc(50% - ${PILL_WIDTH / 2}px) round ${PILL_RADIUS}px)`
          : `inset(${insetY}% ${insetX}% round ${radius}px)`;
      frame.style.setProperty('--pill-content-opacity', String(Math.max(0, Math.min(1, (expansion - 0.48) / 0.52))));

      if (index !== lastIndex) {
        lastIndex = index;
        setActiveIndex(index);
      }
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion, sections.length]);

  if (reducedMotion) {
    return (
      <>
        {sections.map((section) => (
          <div key={section.id} className={section.mode === 'dark' ? 'dark' : undefined}>
            {section.children}
          </div>
        ))}
      </>
    );
  }

  const active = sections[activeIndex];
  return (
    <div
      ref={rootRef}
      className="relative"
      style={{ height: `${sections.length * SEGMENT_VH * 100 + 40}vh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-[#F5F3EF]">
        <div
          ref={frameRef}
          className="absolute inset-0 overflow-hidden will-change-[clip-path]"
          style={{
            clipPath: `inset(calc(50% - ${PILL_HEIGHT / 2}px) calc(50% - ${PILL_WIDTH / 2}px) round ${PILL_RADIUS}px)`,
          }}
        >
          <motion.div
            key={active.id}
            initial={{ opacity: 0.82 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: 'linear' }}
            className={cn('absolute inset-0 overflow-hidden', active.mode === 'dark' && 'dark')}
            style={{ opacity: 'var(--pill-content-opacity)' }}
          >
            {active.children}
          </motion.div>
        </div>

        <p className="absolute bottom-7 right-8 z-10 text-[9px] font-bold uppercase tracking-[0.22em] text-black/35">
          {String(activeIndex + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')} — scroll to continue
        </p>
      </div>
    </div>
  );
}