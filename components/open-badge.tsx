'use client';

import { useEffect, useState } from 'react';
import { clinicTime, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';
import { Icon } from './clinic-art';

export function useClinicClock(hours: readonly OpeningHours[]) {
  const [time, setTime] = useState<ReturnType<typeof clinicTime>>(null);
  useEffect(() => {
    const update = () => setTime(clinicTime(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);
  return time;
}

export function OpenBadge({ time, fallback }: { time: ReturnType<typeof clinicTime>; fallback?: string }) {
  return <span className="inline-flex min-h-6 items-center gap-2 text-sm font-semibold tabular-nums">
    <Icon name={time?.open ? 'clock' : 'calendar'} size={17} className={time?.open ? 'text-accent-ink' : 'text-muted'} />
    {time?.label ?? fallback}
  </span>;
}

export function LiveOpenBadge({ hours, fallback }: { hours: readonly OpeningHours[]; fallback: string }) {
  return <OpenBadge time={useClinicClock(hours)} fallback={fallback} />;
}
