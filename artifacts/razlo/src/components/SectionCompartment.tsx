import { useEffect, useRef, type ReactNode } from 'react';

interface SectionCompartmentProps {
  id: string;
  children: ReactNode;
  className?: string;
  navDark?: boolean;
  containPaint?: boolean;
  initialInView?: boolean;
  rootMargin?: string;
}

export default function SectionCompartment({
  id,
  children,
  className = '',
  navDark = false,
  initialInView = false,
  rootMargin = '280px 0px 280px 0px',
}: SectionCompartmentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.inView = 'true';
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const next = entry.isIntersecting ? 'true' : 'false';
        if (el.dataset.inView !== next) {
          el.dataset.inView = next;
        }
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div
      ref={ref}
      data-section={id}
      data-in-view={initialInView ? 'true' : 'false'}
      data-nav-dark={navDark ? 'true' : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
