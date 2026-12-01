/** Optional weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];
export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}
export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule.trim()) return [];
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const entry of schedule.split(';')) {
    const match = /^(Mo|Tu|We|Th|Fr|Sa|Su) (\d{2}:\d{2})[–-](\d{2}:\d{2})$/.exec(entry.trim());
    if (!match) throw new Error(`Invalid opening hours: ${entry.trim()}`);
    const [, code, opens, closes] = match;
    const index = DAYS.findIndex(day => day.startsWith(code));
    if (hours[index].opens) throw new Error(`Opening hours repeat ${hours[index].day}`);
    hours[index] = { day: hours[index].day, opens, closes };
  }
  validateHours(hours);
  return hours;
}

const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
export const clockMinutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || clockMinutes(opens) >= clockMinutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}
/** Browser callers supply the clock; static views never compute current availability. */
export function clinicTime(hours: readonly OpeningHours[], timeZone: string, now = new Date()) {
  if (!timeZone || !hours.length) return null;
  validateHours(hours);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-GB', {
      timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(now);
  } catch { return null; }

  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return null;
  const today = DAYS[index];
  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const { opens, closes } = hours.find(entry => entry.day === today)!;
  if (opens && closes && current >= clockMinutes(opens) && current < clockMinutes(closes)) {
    return { today, open: true, label: `Open now, until ${closes}` };
  }

  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || current < clockMinutes(entry.opens))) {
      return { today, open: false, label: `Closed, opens ${offset === 0 ? 'today' : day} ${entry.opens}` };
    }
  }

  return { today, open: false, label: 'Closed, see opening hours' };
}

export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  return clinicTime(hours, timeZone, now)?.label ?? 'See opening hours';
}
