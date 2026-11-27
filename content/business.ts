import type { OpeningHours } from '../lib/hours.ts';

export const business = {
  /** Public display name. Update site.config.json when renaming the clinic. */
  name: 'Willowstep Podiatry',
  wordmark: 'Willowstep',
  discipline: 'Podiatry',
  /** Public contact values used in the shell, Contact and search metadata. */
  email: 'hello@willowsteppodiatry.example',
  phone: '0131 496 0482',
  address: {
    street: '21 Links Row',
    neighbourhood: 'Bruntsfield',
    city: 'Edinburgh',
    postcode: 'EH10 4AB',
    country: 'GB',
  },
  /** Public search destination for directions to the fictitious clinic's neighbourhood. */
  landmark: 'Bruntsfield Links, Edinburgh',
  /** Inclusive opening and exclusive closing, in the zone set in site.config.json. */
  hours: [
    { day: 'Monday', opens: '08:30', closes: '18:00' },
    { day: 'Tuesday', opens: '08:30', closes: '19:30' },
    { day: 'Wednesday', opens: '08:30', closes: '18:00' },
    { day: 'Thursday', opens: '10:00', closes: '19:30' },
    { day: 'Friday', opens: '08:30', closes: '16:30' },
    { day: 'Saturday', opens: '09:00', closes: '13:00' },
    { day: 'Sunday' },
  ] satisfies OpeningHours[] as readonly OpeningHours[],
} as const;

export const phoneHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`;
export const emailHref = `mailto:${business.email}`;
