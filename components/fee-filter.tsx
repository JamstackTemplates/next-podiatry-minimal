'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { appointmentCategories, type AppointmentCategory } from '../content/appointments';
import { Icon } from './clinic-art';

type FeeTab = AppointmentCategory | 'all';
const tabId = (key: FeeTab) => `fee-tab-${key}`;

export function FeeFilter({ children, all, label, categories }: {
  children: ReactNode;
  all: string;
  label: string;
  categories: readonly AppointmentCategory[];
}) {
  const groups = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [selected, setSelected] = useState<FeeTab>('all');
  const tabs: FeeTab[] = ['all', ...categories];

  useEffect(() => {
    setEnhanced(true);
    const revealAnchor = () => {
      const target = document.getElementById(location.hash.slice(1));
      const group = target?.closest<HTMLElement>('[data-category]');
      if (group && groups.current?.contains(group)) {
        setSelected(current => current === group.dataset.category ? current : 'all');
      }
    };
    window.addEventListener('hashchange', revealAnchor);
    return () => window.removeEventListener('hashchange', revealAnchor);
  }, []);

  useEffect(() => {
    groups.current?.querySelectorAll<HTMLElement>('[data-category]').forEach(group => {
      group.toggleAttribute('data-filtered-out', selected !== 'all' && selected !== group.dataset.category);
    });
  }, [selected]);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(tabs[next]);
    document.getElementById(tabId(tabs[next]))?.focus();
  }

  return <>
    {enhanced && categories.length > 0 && <div className="print-hide mb-8 flex flex-wrap gap-2 border-b border-line pb-5"
      role="tablist" aria-label={label}>
      {tabs.map((key, index) => <button key={key} type="button" role="tab" id={tabId(key)}
        className="toggle-choice flex items-center gap-2" aria-selected={selected === key}
        aria-controls="fee-groups" tabIndex={selected === key ? 0 : -1}
        onClick={() => setSelected(key)} onKeyDown={event => moveTab(event, index)}>
        {key === 'all' ? all : <><Icon name={key} size={19} className="text-accent-ink" />{appointmentCategories[key]}</>}
      </button>)}
    </div>}
    <div ref={groups} id="fee-groups" role={enhanced && categories.length ? 'tabpanel' : undefined}
      aria-labelledby={enhanced && categories.length ? tabId(selected) : undefined}
      tabIndex={enhanced && categories.length ? 0 : undefined}>{children}</div>
  </>;
}
