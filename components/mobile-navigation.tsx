'use client';

import { useRef, type ReactNode } from 'react';

export function MobileNavigation({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return <details className="mobile-navigation" ref={menu}
    onClick={event => {
      if (event.target instanceof Element && event.target.closest('a') && menu.current) menu.current.open = false;
    }}
    onKeyDown={event => {
      if (event.key !== 'Escape' || !menu.current?.open) return;
      menu.current.open = false;
      trigger.current?.focus();
    }}>
    <summary ref={trigger} className="flex min-h-11 items-center gap-2 px-1 text-sm font-semibold">
      Menu <svg aria-hidden="true" width="15" height="14" viewBox="0 0 15 14" className="art-line"><path d="M1 4h13M1 10h13" /></svg>
    </summary>
    <div className="paper-texture absolute inset-x-0 top-full border-y border-line bg-surface px-[max(1.125rem,4.5vw)] pt-5 pb-6 shadow-sm">
      {children}
    </div>
  </details>;
}
