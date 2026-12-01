import { business } from './business.ts';

/** Clinic-day codes are listed in display order. */
export const clinicDays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
export type ClinicDay = typeof clinicDays[number];
export const fullClinicDay = {
  mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday',
} satisfies Record<ClinicDay, string>;

export const practitionerMotifs = ['goniometer', 'nail-nippers', 'monofilament', 'small-shoe'] as const;
export type PractitionerMotif = typeof practitionerMotifs[number];

export interface Practitioner {
  /** Stable profile anchor and reference used in appointment types. */
  id: string;
  name: string;
  role: string;
  qualifications: string;
  focus: readonly string[];
  /** Days this practitioner is in clinic. Update these when their rota changes. */
  clinicDays: readonly ClinicDay[];
  /** Drives the availability note and its matching bio sentence. */
  acceptingNewPatients: boolean;
  bio: string;
  /** Replaces the bio while the practitioner serves existing patients only. */
  existingPatientsBio?: string;
  /** May include paused appointments so that resuming an offering restores its links. */
  appointmentTypeIds: readonly string[];
  motif: PractitionerMotif;
}

export const practitioners: readonly Practitioner[] = [
  {
    id: 'isla-moffat',
    name: 'Isla Moffat',
    role: 'Clinical lead podiatrist',
    qualifications: 'BSc (Hons) Podiatry, MSc Sports & Exercise Medicine, HCPC registered',
    focus: ['Running and walking injuries', 'Heel and arch pain', 'Gait analysis', 'Custom orthoses'],
    clinicDays: ['mon', 'tue', 'thu'],
    acceptingNewPatients: true,
    bio: "Isla opened the clinic after eight years in sports clinics. She watches you walk and run before she looks at a single X-ray, and she'll tell you when insoles won't help.",
    appointmentTypeIds: ['new-patient-assessment', 'general-treatment', 'biomechanical-assessment', 'childrens-assessment', 'custom-orthoses', 'orthotic-review'],
    motif: 'goniometer',
  },
  {
    id: 'rahul-desai',
    name: 'Rahul Desai',
    role: 'Podiatrist',
    qualifications: 'BSc (Hons) Podiatry, local anaesthesia and nail surgery certified, HCPC registered',
    focus: ['Ingrown toenails and nail surgery', 'Verrucae', 'Fungal nails'],
    clinicDays: ['tue', 'wed', 'fri'],
    acceptingNewPatients: true,
    bio: 'Rahul does most of the clinic’s nail surgery and keeps it calm and unhurried. He explains every step before the anaesthetic goes in, and sees you again for each redressing.',
    appointmentTypeIds: ['new-patient-assessment', 'general-treatment', 'diabetic-foot-check', 'verruca-treatment', 'ingrown-toenail-surgery'],
    motif: 'nail-nippers',
  },
  {
    id: 'morag-lennie',
    name: 'Morag Lennie',
    role: 'Podiatrist',
    qualifications: 'BSc Podiatry, PgCert Diabetic Foot Care, HCPC registered',
    focus: ['Diabetic foot health', 'Older adults', 'Corns and hard skin', 'Home visits'],
    clinicDays: ['mon', 'wed', 'fri', 'sat'],
    acceptingNewPatients: false,
    bio: 'Morag has looked after diabetic feet for over fifteen years, in clinic and in people’s homes. Her work spans routine foot care and regular diabetic foot checks.',
    existingPatientsBio: 'Morag has looked after diabetic feet for over fifteen years, in clinic and in people’s homes. Her lists fill quickly, so she is seeing existing patients only until the spring.',
    appointmentTypeIds: ['new-patient-assessment', 'general-treatment', 'diabetic-foot-check'],
    motif: 'monofilament',
  },
  {
    id: 'theo-barclay',
    name: 'Theo Barclay',
    role: 'Podiatrist',
    qualifications: 'BSc (Hons) Podiatry, HCPC registered',
    focus: ['Children’s feet and growing pains', 'Sports injuries', 'Orthotic reviews'],
    clinicDays: ['thu', 'fri', 'sat'],
    acceptingNewPatients: true,
    bio: 'Theo sees children from age four and plenty of weekend footballers. He brings a box of sample insoles so families can feel the difference before deciding anything.',
    appointmentTypeIds: ['new-patient-assessment', 'general-treatment', 'biomechanical-assessment', 'childrens-assessment', 'verruca-treatment', 'custom-orthoses', 'orthotic-review'],
    motif: 'small-shoe',
  },
];

export const publicClinicDays = clinicDays.filter(day => business.hours.length
  ? business.hours.some(entry => entry.day === fullClinicDay[day] && entry.opens)
  : practitioners.some(person => person.clinicDays.includes(day)));
