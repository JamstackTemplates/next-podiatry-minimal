import { serviceArea } from './business.ts';

export const appointmentCategories = {
  assessment: 'Assessment',
  treatment: 'Treatment',
  surgery: 'Surgery',
  orthotics: 'Orthotics',
} as const;
export type AppointmentCategory = keyof typeof appointmentCategories;

export interface AppointmentType {
  /** Stable fee row anchor and reference used by practitioners and checklist items. */
  id: string;
  name: string;
  category: AppointmentCategory;
  durationMinutes: number;
  /** Positive whole pounds. */
  priceGBP: number;
  priceFrom: boolean;
  summary: string;
  /** Suitable for a new patient to choose as their first appointment. */
  firstVisit: boolean;
  /** One of the five Home selections. Paused types are skipped on Home. */
  common: boolean;
  practitionerIds: readonly string[];
  /** Set false to hide the type from all pages without deleting its links or checklist details. */
  offered: boolean;
}

export interface Extra {
  id: string;
  name: string;
  priceGBP: number;
  practitionerIds: readonly string[];
  offered: boolean;
}

/** Calendar date (YYYY-MM-DD) printed with the fee schedule. */
export const feesEffectiveFrom = '2026-09-01';

export const appointmentTypes: readonly AppointmentType[] = [
  {
    id: 'new-patient-assessment',
    name: 'New patient assessment',
    category: 'assessment',
    durationMinutes: 45, priceGBP: 65, priceFrom: false,
    summary: 'History, a full foot and lower-limb check, any quick treatment you need and a written plan.',
    firstVisit: true, common: true, offered: true,
    practitionerIds: ['isla-moffat', 'rahul-desai', 'morag-lennie', 'theo-barclay'],
  },
  {
    id: 'general-treatment',
    name: 'General podiatry (nails, corns, hard skin)',
    category: 'treatment',
    durationMinutes: 30, priceGBP: 48, priceFrom: false,
    summary: 'Nail cutting and thinning, corns and hard skin removed, and advice to keep them away.',
    firstVisit: false, common: true, offered: true,
    practitionerIds: ['isla-moffat', 'rahul-desai', 'morag-lennie', 'theo-barclay'],
  },
  {
    id: 'biomechanical-assessment',
    name: 'Biomechanical and gait assessment',
    category: 'assessment',
    durationMinutes: 60, priceGBP: 95, priceFrom: false,
    summary: 'Joint and muscle tests, treadmill video and a pressure scan, then a clear explanation of what’s going on.',
    firstVisit: true, common: true, offered: true,
    practitionerIds: ['isla-moffat', 'theo-barclay'],
  },
  {
    id: 'diabetic-foot-check',
    name: 'Diabetic foot health check',
    category: 'assessment',
    durationMinutes: 40, priceGBP: 58, priceFrom: false,
    summary: 'Circulation, sensation and skin checked against your last visit, with a copy of the results for your GP.',
    firstVisit: true, common: false, offered: true,
    practitionerIds: ['morag-lennie', 'rahul-desai'],
  },
  {
    id: 'childrens-assessment',
    name: 'Children’s foot assessment (age 4–15)',
    category: 'assessment',
    durationMinutes: 40, priceGBP: 55, priceFrom: false,
    summary: 'We check walking, footwear and growth with a parent present, and reassurance is enough for most children.',
    firstVisit: true, common: false, offered: true,
    practitionerIds: ['theo-barclay', 'isla-moffat'],
  },
  {
    id: 'verruca-treatment',
    name: 'Verruca treatment, per session',
    category: 'treatment',
    durationMinutes: 20, priceGBP: 42, priceFrom: false,
    summary: 'Most verrucae need three to six sessions of paring with cryotherapy or acid treatment.',
    firstVisit: false, common: false, offered: true,
    practitionerIds: ['rahul-desai', 'theo-barclay'],
  },
  {
    id: 'ingrown-toenail-surgery',
    name: 'Ingrown toenail surgery, one toe',
    category: 'surgery',
    durationMinutes: 90, priceGBP: 395, priceFrom: false,
    summary: 'Partial or total nail removal under local anaesthetic, with two redressing appointments included.',
    firstVisit: false, common: true, offered: true,
    practitionerIds: ['rahul-desai'],
  },
  {
    id: 'custom-orthoses',
    name: 'Custom orthoses (3D scan, fitting and 6-week review)',
    category: 'orthotics',
    durationMinutes: 30, priceGBP: 240, priceFrom: true,
    summary: 'We make your orthoses from a 3D scan of your feet, and the price covers the pair, fitting and a review at six weeks.',
    firstVisit: false, common: true, offered: true,
    practitionerIds: ['isla-moffat', 'theo-barclay'],
  },
  {
    id: 'orthotic-review',
    name: 'Orthotic review or adjustment',
    category: 'orthotics',
    durationMinutes: 20, priceGBP: 35, priceFrom: false,
    summary: 'Comfort check, adjustment or refurbishment of insoles we’ve made, or ones from elsewhere.',
    firstVisit: false, common: false, offered: true,
    practitionerIds: ['isla-moffat', 'theo-barclay'],
  },
];

export const extras: readonly Extra[] = [
  {
    id: 'home-visit',
    name: serviceArea ? 'Home visit surcharge, within ' + serviceArea : 'Home visit surcharge',
    priceGBP: 25,
    practitionerIds: ['morag-lennie'],
    offered: true,
  },
];

export const pounds = new Intl.NumberFormat('en-GB', {
  style: 'currency', currency: 'GBP', maximumFractionDigits: 0,
});
