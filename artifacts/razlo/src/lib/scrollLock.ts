const activeLocks = new Set<string>();

function syncBodyScroll() {
  if (typeof document === 'undefined') return;
  const isLocked = activeLocks.size > 0;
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
  activeLocks.add(token);
  syncBodyScroll();
  return () => unlockBodyScroll(token);
}

export function unlockBodyScroll(token: string): void {
  if (activeLocks.delete(token)) {
    syncBodyScroll();
  }
}

export function clearAllScrollLocks(): void {
  activeLocks.clear();
  syncBodyScroll();
}
