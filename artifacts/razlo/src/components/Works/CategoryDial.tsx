import { useMemo, useRef } from 'react';
import { Category } from '../../types/project';
import { CATEGORIES } from '../../data/projects';
import { useLanguage } from '../../i18n/LanguageContext';
import { cn } from '../../lib/utils';
import './CategoryDial.css';

interface CategoryDialProps {
  activeCategory: Category;
  onChange: (category: Category) => void;
  counts?: Partial<Record<Category, number>>;
  variant?: 'archive' | 'compact';
  className?: string;
}

const DIAL_ANGLES = [-60, -30, 0, 30, 60];

export default function CategoryDial({
  activeCategory,
  onChange,
  counts,
  variant = 'archive',
  className,
}: CategoryDialProps) {
  const { t, catLabel } = useLanguage();
  const wheelLockRef = useRef(0);

  const activeIdx = Math.max(0, CATEGORIES.indexOf(activeCategory));
  const dialAngle = useMemo(() => {
    if (CATEGORIES.length <= 1) return 0;
    return DIAL_ANGLES[activeIdx] ?? -60 + (activeIdx / (CATEGORIES.length - 1)) * 120;
  }, [activeIdx]);

  const stepCategory = (delta: number) => {
    const nextIdx = (activeIdx + delta + CATEGORIES.length) % CATEGORIES.length;
    onChange(CATEGORIES[nextIdx]);
  };

  const handleDialWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 10) return;
    e.stopPropagation();
    const now = performance.now();
    if (now < wheelLockRef.current) return;
    wheelLockRef.current = now + 220;
    stepCategory(delta > 0 ? 1 : -1);
  };

  return (
    <div
      className={cn('cd-dock', variant === 'compact' && 'cd-dock--compact', className)}
      onWheel={handleDialWheel}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Tactile Rotary Copper/Porcelain Dial Knob */}
      <button
        type="button"
        className="cd-knob-btn"
        aria-label={t(
          `Category dial: ${activeCategory}. Click to cycle next category`,
          `Seletor de categoria: ${catLabel(activeCategory)}. Clique para avançar`
        )}
        onClick={() => stepCategory(1)}
        title={t('Click or scroll to turn dial', 'Clique ou rode para girar o seletor')}
      >
        <span className="cd-ticks" aria-hidden="true">
          {[-60, -30, 0, 30, 60].map((deg, idx) => (
            <span
              key={deg}
              className={cn('cd-tick', idx === activeIdx && 'is-lit')}
              style={{ transform: `rotate(${deg}deg)` }}
            />
          ))}
        </span>

        <span
          className="cd-rotor"
          style={{ transform: `rotate(${dialAngle}deg)` }}
          aria-hidden="true"
        >
          <span className="cd-rotor-needle" />
          <span className="cd-rotor-cap" />
        </span>
      </button>

      <span className="cd-divider" aria-hidden="true" />

      {/* Category Detent Arc / Selector Tabs */}
      <div
        className="cd-detents"
        role="tablist"
        aria-label={t('Filter projects by category', 'Filtrar projetos por categoria')}
      >
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          const countVal = counts?.[category];
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(category)}
              className={cn('cd-detent', isActive && 'is-active')}
            >
              <span className="cd-detent-pip" aria-hidden="true" />
              <span className="cd-detent-label">{catLabel(category)}</span>
              {typeof countVal === 'number' && (
                <span className="cd-detent-count">{String(countVal).padStart(2, '0')}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
