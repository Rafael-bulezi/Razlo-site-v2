import { useId } from 'react';
import { cn } from '../lib/utils';
import './RazloLogo.css';

interface RazloLogoProps {
  size?: number;
  mode?: 'interactive' | 'shutter' | 'cinema' | 'static';
  framed?: boolean;
  className?: string;
}

export default function RazloLogo({
  size = 36,
  mode = 'interactive',
  framed = false,
  className = '',
}: RazloLogoProps) {
  const uid = useId().replace(/:/g, '');
  const stemId = `razlo-stem-${uid}`;
  const bowlId = `razlo-bowl-${uid}`;
  const bladeId = `razlo-blade-${uid}`;
  const clipId = `razlo-iris-clip-${uid}`;

  return (
    <span
      className={cn(
        'razlo-logo',
        framed && 'razlo-logo--framed',
        mode === 'interactive' && 'razlo-logo--interactive',
        mode === 'shutter' && 'razlo-logo--shutter',
        mode === 'cinema' && 'razlo-logo--cinema',
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={stemId} x1="28" y1="20" x2="92" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6B892" />
            <stop offset="38%" stopColor="#C86D3B" />
            <stop offset="72%" stopColor="#8A3E18" />
            <stop offset="100%" stopColor="#EAA176" />
          </linearGradient>
          <linearGradient id={bowlId} x1="28" y1="22" x2="80" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD9C0" />
            <stop offset="50%" stopColor="#D47B49" />
            <stop offset="100%" stopColor="#9A481E" />
          </linearGradient>
          <linearGradient id={bladeId} x1="0" y1="0" x2="14" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5B48D" />
            <stop offset="55%" stopColor="#C26434" />
            <stop offset="100%" stopColor="#8C3E18" />
          </linearGradient>
          <clipPath id={clipId}>
            <circle cx="63" cy="45" r="16.2" />
          </clipPath>
        </defs>

        {/* Left beveled vertical stem & detached diagonal foot */}
        <path d="M28 24 L42 38 L42 74 L28 88 Z" fill={`url(#${stemId})`} />
        <path d="M28 91.5 L42 77.5 L42 99 L28 99 Z" fill={`url(#${bowlId})`} />

        {/* Upper horizontal rail & circular copper bowl */}
        <path
          d="M31 20.5 L63 20.5 C79.5 20.5 91.5 31.2 91.5 45 C91.5 55.4 85 64 75.5 67.6 L70 59.5 C76.8 56.8 81.5 51.4 81.5 45 C81.5 35.8 73.2 29.2 63 29.2 L44.5 29.2 L31 20.5 Z"
          fill={`url(#${bowlId})`}
        />
        <path
          d="M44.5 31.5 C46.8 29.8 54 27 63 27 C73.2 27 81.5 34.8 81.5 45 C81.5 55.2 73.2 63 63 63 C55.6 63 49.4 58.6 46.6 52.4 L51 50.2 C53.1 54.8 57.7 57.8 63 57.8 C70.3 57.8 76.2 52.1 76.2 45 C76.2 37.9 70.3 32.2 63 32.2 C57.2 32.2 52.3 35.8 50.6 41 Z"
          fill={`url(#${stemId})`}
          opacity="0.92"
        />

        {/* Lower-right diagonal leg */}
        <path d="M45 64.5 L59 64.5 L92 99 L73.5 99 L45 70 Z" fill={`url(#${stemId})`} />

        {/* 6-blade aperture iris inside bowl center (63, 45) */}
        <g clipPath={`url(#${clipId})`}>
          <g className="razlo-logo-iris">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M6.18 0.54 L3.99 4.75 L-0.55 15.79 A15.8 15.8 0 0 0 10.78 11.56 Z"
                fill={`url(#${deg % 120 === 0 ? bowlId : bladeId})`}
                transform={`translate(63 45) rotate(${deg})`}
              />
            ))}
          </g>
        </g>

        {mode === 'cinema' && (
          <circle
            className="razlo-logo-ring"
            cx="63"
            cy="45"
            r="18.2"
            stroke="#F6B892"
            strokeWidth="1.4"
            fill="none"
          />
        )}
      </svg>
    </span>
  );
}
