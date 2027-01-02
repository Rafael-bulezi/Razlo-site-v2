const activeLocks = new Set<string>();
let lastLocked = false;

function syncBodyScroll() {
  if (typeof document === 'undefined') return;
  const isLocked = activeLocks.size > 0;
  if (isLocked === lastLocked) return;
  lastLocked = isLocked;
  document.body.style.overflow = isLocked ? 'hidden' : '';
  document.documentElement.style.overflow = isLocked ? 'hidden' : '';
  if (isLocked) {
    document.documentElement.dataset.modalOpen = 'true';
  } else {
    delete document.documentElement.dataset.modalOpen;
  }
  window.dispatchEvent(new CustomEvent('razlo:modal-lock', { detail: isLocked }));
}

export function isScrollLocked(): boolean {
  return activeLocks.size > 0;
}

export function lockBodyScroll(token: string): () => void {
  const prevSize = activeLocks.size;
  activeLocks.add(token);
  if (prevSize === 0) syncBodyScroll();
  return () => unlockBodyScroll(token);
}

export function unlockBodyScroll(token: string): void {
  if (activeLocks.delete(token) && activeLocks.size === 0) {
    syncBodyScroll();
  }
}

export function clearAllScrollLocks(): void {
  if (activeLocks.size === 0 && !lastLocked) return;
  activeLocks.clear();
  syncBodyScroll();
}
