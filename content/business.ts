import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Feet, looked after properly.";
export const introduction = "Private podiatry on Bruntsfield Links. Know who you’ll see, what it costs and what to bring before you walk in.";
export const publicEmail = "hello@willowsteppodiatry.example";
export const publicPhone: string = "0131 496 0482";
export const clinicAddress: string = "21 Links Row, Bruntsfield\nEdinburgh\nScotland\nEH10 4AB\nGB";
export const openingSchedule = "Mo 08:30–18:00; Tu 08:30–19:30; We 08:30–18:00; Th 10:00–19:30; Fr 08:30–16:30; Sa 09:00–13:00";
export const serviceArea: string = "EH9, EH10 and EH11";

// Local details for the gallery address are cleared by setup when the address changes.
const landmark: string = "Bruntsfield Links";
const locationNote: string = "On the west side of Bruntsfield Links, with a step-free ground-floor entrance and one accessible treatment room.";
const [street = '', city = '', region = '', postcode = '', country = ''] = clinicAddress.split('\n');
const locality = [city, region, postcode].filter(Boolean).join(' ');
const wordmark = /^(.+)\s+(Podiatry)$/i.exec(config.name);

export const business = {
  name: config.name,
  wordmark: wordmark?.[1] ?? config.name,
  discipline: wordmark?.[2] ?? '',
  email: publicEmail,
  phone: publicPhone,
  address: street ? { street, city, region, postcode, country } : null,
  locality,
  locationLabel: [landmark, city].filter(Boolean).join(', '),
  directionsLabel: landmark ? `Directions to ${landmark}` : 'Get directions',
  mapQuery: street ? [landmark || street, locality, country].filter(Boolean).join(', ') : '',
  demoLocation: Boolean(landmark),
  locationNote,
  hours: parseOpeningHours(openingSchedule),
} as const;

export const phoneHref = publicPhone ? `tel:${publicPhone.replace(/[^\d+]/g, '')}` : '';
export const emailHref = `mailto:${publicEmail}`;
