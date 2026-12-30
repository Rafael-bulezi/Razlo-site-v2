const routeLoaders: Record<string, () => Promise<unknown>> = {
  '/': () => Promise.resolve(),
  '/works': () => import('../pages/Works'),
  '/videos': () => import('../pages/Videos'),
  '/about': () => import('../pages/About'),
  '/contact': () => import('../pages/Contact'),
  '/pricing': () => import('../pages/Pricing'),
};

const prefetched = new Set<string>(['/']);

export function preloadRoute(path: string): Promise<void> {
  const clean = path.split('?')[0].split('#')[0] || '/';
  if (prefetched.has(clean)) return Promise.resolve();
  const loader = routeLoaders[clean];
  if (!loader) return Promise.resolve();
  prefetched.add(clean);
  return loader().then(
    () => undefined,
    () => {
      prefetched.delete(clean);
    }
  );
}
