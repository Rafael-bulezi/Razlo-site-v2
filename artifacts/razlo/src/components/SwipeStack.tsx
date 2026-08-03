import { ReactNode, useCallback, useState } from 'react';
import { motion, PanInfo } from 'motion/react';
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

const SWIPE_DISTANCE = 90;

export default function SwipeStack({ items, className, dark = false, renderCard }: SwipeStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((nextIndex: number, nextDirection: number) => {
    setDirection(nextDirection);
    setActiveIndex((nextIndex + items.length) % items.length);
  }, [items.length]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) < SWIPE_DISTANCE && Math.abs(info.velocity.x) < 500) return;
    goTo(activeIndex + (info.offset.x < 0 ? 1 : -1), info.offset.x < 0 ? 1 : -1);
  };

  const visibleItems = Array.from({ length: Math.min(items.length, 3) }, (_, layer) => items[(activeIndex + layer) % items.length]);
  const active = items[activeIndex];

  return (
    <div className={cn('relative mx-auto w-full max-w-3xl', className)}>
      <div className="relative min-h-[430px] sm:min-h-[390px]">
        {visibleItems.slice().reverse().map((item, reversedLayer) => {
          const layer = visibleItems.length - 1 - reversedLayer;
          const isActive = layer === 0;
          return (
            <motion.div
              key={`${item.id}-${activeIndex}-${layer}`}
              initial={isActive ? { opacity: 0, x: direction * 90, rotate: direction * 4 } : false}
              animate={{
                opacity: 1,
                x: layer * 14,
                y: layer * 14,
                rotate: layer * 1.2,
                scale: 1 - layer * 0.035,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              drag={isActive ? 'x' : false}
              dragConstraints={{ left: -220, right: 220 }}
              dragElastic={0.72}
              onDragEnd={isActive ? handleDragEnd : undefined}
              whileDrag={isActive ? { cursor: 'grabbing' } : undefined}
              className={cn(
                'razlo-glow-card absolute inset-x-0 top-0 min-h-[390px] origin-bottom cursor-grab rounded-[1.5rem] border p-7 shadow-[0_24px_70px_rgba(0,0,0,0.12)] sm:p-10',
                isActive
                  ? dark
                    ? 'border-white/15 bg-[#181818] text-white'
                    : 'border-black/10 bg-[#F7F5F0] text-[#0E0E0E]'
                  : dark
                    ? 'border-white/10 bg-[#242424] text-white'
                    : 'border-black/10 bg-[#E9E5DD] text-[#0E0E0E]',
                isActive && 'z-30',
                isActive && 'is-active',
                layer === 1 && 'z-20',
                layer === 2 && 'z-10',
              )}
              style={{ touchAction: isActive ? 'pan-y' : 'auto' }}
              aria-hidden={!isActive}
            >
              {renderCard ? renderCard(item, isActive) : (
                <div className="flex h-full min-h-[335px] flex-col justify-between">
                  <div>
                    <div className="mb-10 flex items-start justify-between gap-4">
                      <span className={cn('text-[10px] font-bold uppercase tracking-[0.28em]', isActive ? 'text-[#B15D2E] dark:text-[#FFB692]' : 'text-black/35 dark:text-white/35')}>{item.eyebrow}</span>
                      <span className="font-mono text-[10px] tracking-[0.18em] opacity-35">{item.id}</span>
                    </div>
                    <div className="flex items-end justify-between gap-6">
                      <h3 className="max-w-md font-serif text-4xl leading-[0.92] tracking-tight sm:text-5xl">{item.title}</h3>
                      {item.duration && <span className="pb-1 text-right text-[10px] uppercase tracking-[0.18em] opacity-45">{item.duration}</span>}
                    </div>
                    <p className="mt-7 max-w-xl text-sm leading-relaxed opacity-60 sm:text-base">{item.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 border-t border-current/10 pt-5">
                    {item.details.map((detail) => <span key={detail} className="rounded-full border border-current/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] opacity-60">{detail}</span>)}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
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