import { ReactNode, useCallback, useState } from 'react';
import { AnimatePresence, motion, PanInfo, useAnimationControls } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export interface SwipeStackItem {
  id: string;
  eyebrow: string;
  title: string;
  duration?: string;
  description: string;
  details: string[];
  accent?: string;
}

interface SwipeStackProps {
  items: SwipeStackItem[];
  className?: string;
  dark?: boolean;
  renderCard?: (item: SwipeStackItem, isActive: boolean) => ReactNode;
}

const SWIPE_DISTANCE = 72;

export default function SwipeStack({ items, className, dark = false, renderCard }: SwipeStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const controls = useAnimationControls();

  const goTo = useCallback((nextIndex: number, nextDirection: number) => {
    setDirection(nextDirection);
    setActiveIndex((nextIndex + items.length) % items.length);
  }, [items.length]);

  const handleDragEnd = async (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const travel = Math.abs(info.offset.x);
    const velocity = Math.abs(info.velocity.x);
    const shouldAdvance = travel > SWIPE_DISTANCE || velocity > 780;
    if (!shouldAdvance) {
      await controls.start({ x: 0, rotate: 0, transition: { type: 'spring', stiffness: 760, damping: 48, mass: 0.42 } });
      return;
    }
    const nextDirection = info.offset.x < 0 ? 1 : -1;
    await controls.start({ x: nextDirection * -220, opacity: 0, rotate: nextDirection * -3, transition: { duration: 0.16, ease: 'easeOut' } });
    goTo(activeIndex + nextDirection, nextDirection);
  };

  const active = items[activeIndex];

  return (
    <div className={cn('relative mx-auto w-full max-w-3xl', className)}>
      <div className="relative min-h-[430px] sm:min-h-[390px]">
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: direction * 72, rotate: direction * 1.25 }}
            animate={controls}
            exit={{ opacity: 0, transition: { duration: 0.01 } }}
            transition={{ type: 'spring', stiffness: 640, damping: 42, mass: 0.52 }}
            drag="x"
            dragConstraints={{ left: -110, right: 110 }}
            dragElastic={0.34}
            onDragEnd={handleDragEnd}
            whileDrag={{ cursor: 'grabbing', rotate: 0 }}
            className={cn(
              'razlo-glow-card is-active absolute inset-x-0 top-0 min-h-[390px] cursor-grab rounded-[1.5rem] border p-7 sm:p-10',
              dark ? 'razlo-glow-card--dark text-white' : 'bg-white/55 text-[#0E0E0E]',
            )}
            style={{ touchAction: 'pan-y' }}
          >
            <span className="razlo-glass-topline" />
            {renderCard ? renderCard(active, true) : (
                <div className="flex h-full min-h-[335px] flex-col justify-between">
                  <div>
                    <div className="mb-10 flex items-start justify-between gap-4">
                      <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B15D2E] dark:text-[#FFB692]">{active.eyebrow}</span>
                      <span className="font-mono text-[10px] tracking-[0.18em] opacity-35">{active.id}</span>
                    </div>
                    <div className="flex items-end justify-between gap-6">
                      <h3 className="max-w-md font-serif text-4xl leading-[0.92] tracking-tight sm:text-5xl">{active.title}</h3>
                      {active.duration && <span className="pb-1 text-right text-[10px] uppercase tracking-[0.18em] opacity-45">{active.duration}</span>}
                    </div>
                    <p className="mt-7 max-w-xl text-sm leading-relaxed opacity-60 sm:text-base">{active.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 border-t border-current/10 pt-5">
                    {active.details.map((detail: string) => <span key={detail} className="rounded-full border border-current/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] opacity-60">{detail}</span>)}
                  </div>
                </div>
              )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {items.map((item, index) => (
            <button key={item.id} type="button" onClick={() => goTo(index, index > activeIndex ? 1 : -1)} className={cn('h-1 rounded-full transition-all', index === activeIndex ? 'w-8 bg-[#B15D2E]' : 'w-2 bg-current/20')} aria-label={`Show card ${index + 1}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-2 text-[9px] uppercase tracking-[0.2em] opacity-40">Swipe left to continue</span>
          <button type="button" onClick={() => goTo(activeIndex - 1, -1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-current/15 opacity-60 transition hover:border-[#B15D2E] hover:text-[#B15D2E]" aria-label="Previous card"><ArrowLeft size={13} /></button>
          <button type="button" onClick={() => goTo(activeIndex + 1, 1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-current/15 opacity-60 transition hover:border-[#B15D2E] hover:text-[#B15D2E]" aria-label="Next card"><ArrowRight size={13} /></button>
        </div>
      </div>
    </div>
  );
}