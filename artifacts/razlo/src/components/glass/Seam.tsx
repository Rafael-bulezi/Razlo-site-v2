import type { ReactNode } from 'react';

export const SEAM_SLAT_COUNT = 5;
export const SEAM_EASE = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const SEAM_SLAT_BASE = 'relative overflow-hidden bg-[#121110]';

export function SeamFace({
  className = '',
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`relative w-full h-full bg-[#121110] border-x border-white/[0.06] ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 42%, rgba(0,0,0,0.28) 100%)',
      }}
    >
      {children}
    </div>
  );
}
