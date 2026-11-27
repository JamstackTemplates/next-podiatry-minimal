'use client';

import { useEffect, useRef, type ReactNode } from 'react';

let hasInked = false;

export function InkOnView({ children, className }: { children: ReactNode; className: string }) {
  const plate = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = plate.current;
    if (!element || hasInked || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.setAttribute('data-inking', '');
      hasInked = true;
      observer.disconnect();
    }, { threshold: .1 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={plate} className={className}>{children}</div>;
}
