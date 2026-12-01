'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { fullClinicDay, type ClinicDay } from '../content/practitioners';
import { MeasureRule } from './clinic-art';

export function PractitionerFilter({ children, any, label, days }: { children: ReactNode; any: string; label: string; days: readonly ClinicDay[] }) {
  const list = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [day, setDay] = useState<ClinicDay | 'any'>('any');
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => setEnhanced(true), []);
  useEffect(() => {
    const profiles = Array.from(list.current?.querySelectorAll<HTMLElement>('[data-days]') ?? []);
    let onDuty = 0;
    for (const profile of profiles) {
      const matches = day === 'any' || profile.dataset.days?.split(' ').includes(day);
      if (matches) onDuty++;
      profile.toggleAttribute('data-off-duty', !matches);
      const note = profile.querySelector<HTMLElement>('[data-off-day]');
      if (note) note.hidden = !!matches;
    }
    setCount(onDuty);
  }, [day]);

  const result = count === null ? '' : `${count} ${count === 1 ? 'practitioner' : 'practitioners'}${day === 'any' ? '' : ` on ${fullClinicDay[day]}`}`;

  return <>
    {enhanced && <div className="print-hide mb-6 md:mb-8">
      <h2 className="mb-3 font-sans text-lg font-semibold tracking-normal" id="clinic-day-filter">{label}</h2>
      <div role="group" aria-labelledby="clinic-day-filter" className="flex flex-wrap gap-1.5 sm:gap-2">
        <button type="button" className="toggle-choice" aria-pressed={day === 'any'} onClick={() => setDay('any')}>{any}</button>
        {days.map(value => <button key={value} type="button" className="toggle-choice capitalize"
          aria-label={fullClinicDay[value]} aria-pressed={day === value} onClick={() => setDay(value)}>{value}</button>)}
      </div>
      <MeasureRule className="mt-3 opacity-75" />
      <p className="mt-2 min-h-6 text-sm text-muted" role="status">{result}</p>
    </div>}
    <div ref={list}>{children}</div>
  </>;
}
