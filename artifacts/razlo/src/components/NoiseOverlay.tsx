import { useEffect, useState } from 'react';

let cachedGrainUrl: string | null = null;

function getGrainTileUrl(): string {
  if (cachedGrainUrl) return cachedGrainUrl;
  if (typeof document === 'undefined') return '';

  const size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const img = ctx.createImageData(size, size);
  const data = img.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.floor(Math.random() * 255);
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  cachedGrainUrl = canvas.toDataURL('image/png');
  return cachedGrainUrl;
}

const NoiseOverlay = () => {
  const [tileUrl, setTileUrl] = useState<string>(() => cachedGrainUrl || '');

  useEffect(() => {
    if (!tileUrl) {
      setTileUrl(getGrainTileUrl());
    }
  }, [tileUrl]);

  if (!tileUrl) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none select-none"
      aria-hidden="true"
      style={{
        backgroundImage: `url("${tileUrl}")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '96px 96px',
        opacity: 0.032,
      }}
    />
  );
};

export default NoiseOverlay;
