import { useId } from 'react';
import { cn } from '../lib/utils';

interface CrystalBubbleProps {
  className?: string;
  variant?: 'light' | 'dark';
  highlightSide?: 'left' | 'right';
}

export default function CrystalBubble({
  className,
  variant = 'light',
  highlightSide = 'left',
}: CrystalBubbleProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `cb-clip-${uid}`;
  const shadowId = `cb-sh-${uid}`;
  const bodyId = `cb-body-${uid}`;
  const copId = `cb-cop-${uid}`;
  const rimId = `cb-rim-${uid}`;

  const isDark = variant === 'dark';
  const copCx = highlightSide === 'left' ? '78%' : '22%';
  const copCy = highlightSide === 'left' ? '56%' : '54%';

  return (
    <span aria-hidden="true" className={cn('crystal-bubble pointer-events-none select-none block', className)}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block overflow-visible"
        shapeRendering="geometricPrecision"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="60" cy="56" r="44" />
          </clipPath>

          <radialGradient id={shadowId} cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isDark ? '#000000' : '#8F5530'}
              stopOpacity={isDark ? 0.42 : 0.28}
            />
            <stop offset="100%" stopColor={isDark ? '#000000' : '#A86E48'} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={bodyId} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? 0.24 : 0.36} />
            <stop
              offset="46%"
              stopColor={isDark ? '#FFE6D4' : '#F8EDE4'}
              stopOpacity={isDark ? 0.06 : 0.13}
            />
            <stop
              offset="84%"
              stopColor={isDark ? '#E07C42' : '#B9642E'}
              stopOpacity={isDark ? 0.16 : 0.22}
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#FFB692' : '#9A5325'}
              stopOpacity={isDark ? 0.34 : 0.36}
            />
          </radialGradient>

          <radialGradient id={copId} cx={copCx} cy={copCy} r="50%">
            <stop
              offset="0%"
              stopColor={isDark ? '#FFA673' : '#C86322'}
              stopOpacity={isDark ? 0.72 : 0.86}
            />
            <stop
              offset="52%"
              stopColor={isDark ? '#D97236' : '#D97E41'}
              stopOpacity={isDark ? 0.38 : 0.50}
            />
            <stop offset="100%" stopColor="#ECC09C" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={rimId} x1="16" y1="14" x2="102" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? 0.84 : 0.94} />
            <stop
              offset="58%"
              stopColor={isDark ? '#FFB692' : '#B9561C'}
              stopOpacity={isDark ? 0.72 : 0.88}
            />
            <stop offset="100%" stopColor="#FFFDF9" stopOpacity={isDark ? 0.82 : 0.95} />
          </linearGradient>
        </defs>

        <ellipse cx="56" cy="103.5" rx="34" ry="8.5" fill={`url(#${shadowId})`} />

        <g clipPath={`url(#${clipId})`}>
          <circle cx="60" cy="56" r="44" fill={`url(#${bodyId})`} />
          {highlightSide === 'left' ? (
            <path
              d="M84 20 C102 36 106 67 88 88 C77 98 63 101 52 99 C72 95 88 80 91 58 C93 42 89 30 82 21 Z"
              fill={`url(#${copId})`}
            />
          ) : (
            <path
              d="M36 20 C18 36 14 67 32 88 C43 98 57 101 68 99 C48 95 32 80 29 58 C27 42 31 30 38 21 Z"
              fill={`url(#${copId})`}
            />
          )}
          <path
            d="M40 93 C52 99 69 98 79 91"
            stroke="#FFFDF9"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity={isDark ? 0.72 : 0.92}
          />
          <ellipse
            cx={highlightSide === 'left' ? 38 : 82}
            cy="28"
            rx="9.5"
            ry="4.5"
            transform={highlightSide === 'left' ? 'rotate(-34 38 28)' : 'rotate(34 82 28)'}
            fill="#FFFFFF"
            fillOpacity={isDark ? 0.85 : 0.95}
          />
        </g>

        <circle cx="60" cy="56" r="43.35" stroke={`url(#${rimId})`} strokeWidth="1.25" />
      </svg>
    </span>
  );
}
