'use client';

import { useEffect, useState } from 'react';
import type { AppointmentType } from '../content/appointments';
import type { ChecklistItem } from '../content/first-visit';
import { MatPrint } from './clinic-art';

export function FirstVisitChecklist({ items, options, label, general, conditional }: {
  items: readonly ChecklistItem[];
  options: readonly Pick<AppointmentType, 'id' | 'name'>[];
  label: string;
  general: string;
  conditional: string;
}) {
  const [enhanced, setEnhanced] = useState(false);
  const [selection, setSelection] = useState('all');
  useEffect(() => setEnhanced(true), []);
  const names = new Map(options.map(type => [type.id, type.name]));

  return <>
    {enhanced && options.length > 0 && <div className="print-hide my-6 max-w-[26rem]">
      <label className="mb-2 block font-semibold" htmlFor="tailor-checklist">{label}</label>
      <span className="relative block">
        <select id="tailor-checklist" aria-controls="visit-checklist" value={selection}
          onChange={event => setSelection(event.currentTarget.value)}
          className="min-h-12 w-full appearance-none border border-line bg-surface px-3 pr-8">
          <option value="all">{general}</option>
          {options.map(type => <option key={type.id} value={type.id}>{type.name}</option>)}
        </select>
        <svg aria-hidden="true" className="art-line pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"
          width="15" height="9" viewBox="0 0 15 9"><path d="m1 1 6.5 6L14 1" /></svg>
      </span>
    </div>}
    {enhanced && <p className="sr-only" role="status">
      {items.filter(item => item.appliesTo === 'all' || item.appliesTo === selection).length} checklist items
    </p>}
    <ul id="visit-checklist" className="mt-7 grid gap-3 md:mt-9 md:gap-4">
      {items.map((item, i) => {
        const extra = item.appliesTo !== 'all';
        return <li key={item.id} data-filtered-out={enhanced && extra && item.appliesTo !== selection ? '' : undefined}
          className={`checklist-row grid grid-cols-[2.5rem_1fr] items-center gap-3 border-y border-line px-2 py-3.5 md:grid-cols-[3.4rem_1fr] md:px-5 md:py-4 ${extra ? 'bg-pressure' : 'bg-surface'}`}
          style={{ '--stride-indent': `${Math.min(i, 6) * 4}%` } as React.CSSProperties}>
          <MatPrint size={51} foot={i % 2 ? 'right' : 'left'} className="print-hide justify-self-center rotate-[25deg]" />
          <div>
            {extra && <p className="mb-1 text-xs font-semibold text-accent-ink">{conditional} {names.get(item.appliesTo)}</p>}
            <h3 className="text-lg tracking-tight sm:text-2xl">{item.label}</h3>
            <p className="mt-1 text-muted">{item.detail}</p>
          </div>
        </li>;
      })}
    </ul>
  </>;
}
