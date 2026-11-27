'use client';

import type { CSSProperties } from 'react';
import { clockMinutes, type OpeningHours } from '../lib/hours';
import { OpenBadge, useClinicClock } from './open-badge';

function Times({ entry }: { entry: OpeningHours }) {
  return entry.opens ? <>{entry.opens}–{entry.closes}</> : <>Closed</>;
}

export function CompactHours({ hours }: { hours: readonly OpeningHours[] }) {
  return <dl className="grid gap-1 text-sm tabular-nums">
    {hours.map(entry => <div key={entry.day} className="flex items-baseline justify-between gap-3">
      <dt>{entry.day}</dt><dd className="whitespace-nowrap text-muted"><Times entry={entry} /></dd>
    </div>)}
  </dl>;
}

export function ClinicHours({ hours, compact = false }: { hours: readonly OpeningHours[]; compact?: boolean }) {
  const time = useClinicClock(hours);
  const [start, end] = hours.reduce(([first, last], entry) => [
    entry.opens ? Math.min(first, Math.floor(clockMinutes(entry.opens) / 60)) : first,
    entry.closes ? Math.max(last, Math.ceil(clockMinutes(entry.closes) / 60)) : last,
  ], [8, 20]);
  const scale = end - start;
  const marks = [start, Math.round(start + scale / 3), Math.round(start + 2 * scale / 3), end];

  return <div>
    <div className="mb-4 flex min-h-6 items-center text-muted">
      {time && <OpenBadge time={time} />}
    </div>
    {compact ? <CompactHours hours={hours} /> : <div className="overflow-hidden tabular-nums">
      <div aria-hidden="true" className="hours-grid grid items-end gap-2 px-1.5 pb-2 text-[.6875rem] text-muted">
        <div className="col-start-2 flex justify-between border-b border-line pb-1">
          {marks.map(hour => <span key={hour}>{String(hour).padStart(2, '0')}:00</span>)}
        </div>
      </div>
      <dl>
        {hours.map(entry => {
          const today = entry.day === time?.today;
          return <div key={entry.day} className="hours-grid grid items-center gap-2 border-b border-line px-1.5 text-sm data-[today=true]:bg-pressure"
            data-today={today || undefined}>
            <dt className="py-2.5 font-semibold">
              <abbr className="no-underline md:hidden" title={entry.day}>{entry.day.slice(0, 3)}</abbr>
              <span className="hidden md:inline">{entry.day}</span>
              {today && <span className="sr-only"> (today)</span>}
            </dt>
            <dd aria-hidden="true" className="relative h-3 border-x border-line">
              <span className="absolute inset-x-0 top-1/2 border-t border-dotted border-line" />
              {entry.opens && entry.closes && <span className="absolute top-1/2 h-1 -translate-y-1/2 bg-accent-ink" style={{
                left: `${(clockMinutes(entry.opens) / 60 - start) / scale * 100}%`,
                width: `${(clockMinutes(entry.closes) - clockMinutes(entry.opens)) / 60 / scale * 100}%`,
              } satisfies CSSProperties} />}
            </dd>
            <dd className="text-right whitespace-nowrap text-muted"><Times entry={entry} /></dd>
          </div>;
        })}
      </dl>
    </div>}
  </div>;
}
