export function setLenisInstance(_instance: unknown) {
  // Native browser scrolling is used; retained as no-op for caller compatibility.
}

export function scrollToTopImmediate() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}
