import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const optimizeCloudinaryUrl = (url: string, width: number = 1200): string => {
  if (!url || !url.includes('cloudinary.com') || !url.includes('/upload/')) return url;

  const cleanUrl = url.includes('?') ? url.split('?')[0] : url;
  const [before, after] = cleanUrl.split('/upload/');
  const parts = after.split('/');
  // Replace any existing transform block (non-version segment) so srcSet widths always apply cleanly
  const rest = /^v\d+$/.test(parts[0]) ? after : parts.slice(1).join('/');

  return `${before}/upload/q_auto:good,f_auto,w_${width},c_limit/${rest}`;
};

export const blurCloudinaryUrl = (url: string, width: number = 80): string => {
  if (!url || !url.includes('cloudinary.com') || !url.includes('/upload/')) return url;

  const cleanUrl = url.includes('?') ? url.split('?')[0] : url;
  const [before, after] = cleanUrl.split('/upload/');
  const parts = after.split('/');
  const rest = /^v\d+$/.test(parts[0]) ? after : parts.slice(1).join('/');

  return `${before}/upload/e_blur:800,q_auto:low,f_auto,w_${width},c_limit/${rest}`;
};

export function cloudinarySrcSet(
  url: string,
  widths: number[] = [400, 720, 1080, 1440]
): string {
  if (!url || !url.includes('cloudinary.com')) return '';
  return widths
    .map((w) => `${optimizeCloudinaryUrl(url, w)} ${w}w`)
    .join(', ');
}

export const SIZES = {
  thumbnail: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
  grid:      '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px',
  hero:      '100vw',
  detail:    '(max-width: 1024px) 100vw, 1200px',
} as const;
