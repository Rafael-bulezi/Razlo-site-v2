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
          <div ref={interludeRef} className="pointer-events-none absolute inset-0 z-[5] overflow-hidden bg-[#EEEAE3] text-[#151515] opacity-0">
            <div className="absolute inset-0 bg-[radial-gradient(70%_30%_at_62%_97%,rgba(233,197,148,.35),transparent_70%),radial-gradient(50%_40%_at_90%_55%,rgba(210,185,150,.18),transparent_70%)]" />
            <div className="absolute left-[6%] top-[7%] z-[5] flex h-[10%] w-[42%] -rotate-2 items-center justify-center rounded-[2rem] border border-white/75 bg-white/45 px-4 shadow-[0_24px_50px_rgba(80,60,30,.1),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md">
              <span className="text-center text-[clamp(7px,1vw,13px)] font-medium uppercase tracking-[.13em]">The beliefs that shape us</span>
            </div>
            <span className="absolute left-[8%] top-[24%] z-[2] font-serif text-[clamp(4rem,10vw,9rem)] leading-[.78] tracking-[-.04em]">Clarity</span>
            <div className="absolute right-[9%] top-[9%] z-[3] flex h-[47%] w-[19%] rotate-3 items-start justify-center rounded-[3rem] border border-white/70 bg-white/25 pt-[9%] shadow-[0_24px_50px_rgba(80,60,30,.1),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md">
              <span className="text-center text-[clamp(7px,1vw,13px)] font-medium uppercase leading-[1.5] tracking-[.13em]">The trust you<br />deserve</span>
            </div>
            <div className="absolute left-[4%] top-[46%] z-[1] h-[22%] w-[58%] -rotate-3 rounded-[2rem] border border-white/70 bg-white/35 shadow-[0_24px_50px_rgba(80,60,30,.1),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md" />
            <span className="absolute left-[14%] top-[45%] z-[4] font-serif text-[clamp(3.8rem,9vw,8rem)] leading-[.78] tracking-[-.04em]">Craft</span>
            <span className="absolute left-[51%] top-[63%] z-[4] -translate-x-1/2 text-center text-[clamp(7px,1vw,13px)] font-medium uppercase tracking-[.13em]">The thing we love</span>
            <div className="absolute bottom-[9%] right-[7%] z-[3] h-[26%] w-[48%] -rotate-3 rounded-[50%] border border-white/70 bg-white/25 shadow-[0_24px_50px_rgba(80,60,30,.1),inset_0_1px_1px_rgba(255,255,255,.85)] backdrop-blur-md" />
            <span className="absolute left-[44%] top-[68%] z-[4] font-serif text-[clamp(4rem,10vw,9rem)] leading-[.78] tracking-[-.04em]">Care</span>
            <span className="absolute left-[8%] top-[78%] z-[4] text-[clamp(7px,1vw,13px)] font-medium uppercase leading-[1.5] tracking-[.13em]">The relationships<br />we build</span>
            <span className="absolute right-[8%] top-[35%] z-[4] text-2xl text-[#8A6F4D]">✦</span>
            <span className="absolute left-[29%] top-[60%] z-[4] text-xl text-[#8A6F4D]">✦</span>
            <div className="absolute bottom-[-2%] left-[7%] z-[4] flex h-[14%] w-[86%] items-start justify-center rounded-[4rem] border border-white/70 bg-white/45 pt-[3%] shadow-[0_24px_50px_rgba(80,60,30,.1)] backdrop-blur-md">
              <span className="text-[clamp(7px,1vw,13px)] font-medium uppercase tracking-[.13em]">Our values</span>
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
