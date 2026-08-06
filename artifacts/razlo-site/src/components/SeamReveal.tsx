import { ReactNode, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';
import { SEAM_EASE, SEAM_SLAT_BASE, SEAM_SLAT_COUNT, SeamFace } from './glass/Seam';

const STAGGER = 0.07;
const TRANSITION_END = 0.7;

interface SeamRevealProps {
  from: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * One deliberate editorial handoff. Warm paper, large type and translucent
 * panes carry the eye from the hero into the first content section.
 * Used sparingly — once, not around every section.
 */
export default function SeamReveal({ from, children, className }: SeamRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const interludeRef = useRef<HTMLDivElement>(null);
  const slatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const root = rootRef.current;
      const scene = sceneRef.current;
      const interlude = interludeRef.current;
      if (!root || !scene || !interlude) return;

      const viewportHeight = window.innerHeight;
      const top = root.getBoundingClientRect().top + window.scrollY;
      const progress = Math.max(0, Math.min(1, (window.scrollY - top) / viewportHeight));
      const t = Math.max(0, Math.min(1, progress / TRANSITION_END));
      const swapAt = 0.42;

      // The scene switches while the panes overlap, never through a black
      // fade. The panes do the hiding; the content never fades in twice.
      scene.style.opacity = t >= swapAt ? '1' : '0';
      const interludeT = Math.max(0, Math.min(1, (t - 0.08) / 0.84));
      const interludeOpacity = interludeT < 0.12
        ? interludeT / 0.12
        : interludeT > 0.82
          ? (1 - interludeT) / 0.18
          : 1;
      interlude.style.opacity = String(interludeOpacity);

      slatRefs.current.forEach((slat, i) => {
        if (!slat) return;
        const phaseT = t < swapAt ? t / swapAt : (t - swapAt) / (1 - swapAt);
        const delay = i * STAGGER;
        const localT = SEAM_EASE(Math.max(0, Math.min(1, (phaseT - delay) / (1 - delay))));
        const fromLeft = i % 2 === 0;
        const travel = t < swapAt
          ? (fromLeft ? -112 + localT * 112 : 112 - localT * 112)
          : (fromLeft ? 0 + localT * 112 : 0 - localT * 112);
        const squeeze = 1 - 0.025 * Math.sin(localT * Math.PI);
        const rotate = fromLeft ? -0.6 + localT * 1.2 : 0.6 - localT * 1.2;
        slat.style.transform = `translateX(${travel}%) rotate(${rotate}deg) scaleY(${squeeze})`;
      });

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
        <div className="sticky top-0 h-svh overflow-hidden bg-[#EAE6DE] dark:bg-[#0E0E0E]">
          <div className="absolute inset-0 overflow-hidden">{from}</div>
          <div ref={sceneRef} className="absolute inset-0 overflow-hidden opacity-0">
            {children}
          </div>
          <div ref={interludeRef} className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center overflow-hidden opacity-0">
            <div className="absolute left-[8%] top-[12%] h-[16%] w-[44%] -rotate-2 rounded-[2rem] border border-white/70 bg-white/25 shadow-[0_24px_60px_rgba(80,60,30,.12),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md" />
            <div className="absolute right-[10%] top-[26%] h-[48%] w-[18%] rotate-2 rounded-[3rem] border border-white/65 bg-white/15 shadow-[0_24px_60px_rgba(80,60,30,.12),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md" />
            <div className="absolute bottom-[9%] left-[18%] h-[23%] w-[49%] -rotate-3 rounded-[3rem] border border-white/65 bg-white/20 shadow-[0_24px_60px_rgba(80,60,30,.1),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md" />
            <div className="relative mt-2 text-center transition-opacity duration-500" style={{ opacity: 1 }}>
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#B15D2E] dark:text-[#FFB692]">Our point of view</p>
              <p className="font-serif text-[clamp(3.5rem,9vw,9rem)] leading-[.78] tracking-[-.06em] text-[#151515] dark:text-white">
                FORM<br /><em className="text-[#B15D2E] dark:text-[#FFB692]">FOLLOWS</em><br />FEELING.
              </p>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {Array.from({ length: SEAM_SLAT_COUNT }).map((_, i) => (
              <div
                key={i}
                ref={(el) => { slatRefs.current[i] = el; }}
                className={SEAM_SLAT_BASE}
                style={{ top: `${(i * 100) / SEAM_SLAT_COUNT}%`, height: `${100 / SEAM_SLAT_COUNT}%` }}
              >
                <SeamFace />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
