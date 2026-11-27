export interface ChecklistItem {
  /** Stable ID for React and content validation. */
  id: string;
  label: string;
  detail: string;
  /** Use 'all' for general advice or the ID of its appointment type. */
  appliesTo: string;
}

export const firstVisitChecklist: readonly ChecklistItem[] = [
  { id: 'medication-list', label: 'A list of your medicines', detail: 'Including inhalers, creams and blood thinners. A photo of the boxes is fine.', appliesTo: 'all' },
  { id: 'gp-details', label: 'Your GP’s name and practice', detail: 'So we can send a letter if you’d like us to.', appliesTo: 'all' },
  { id: 'everyday-shoes', label: 'The shoes you wear most', detail: 'Worn ones tell us more than new ones.', appliesTo: 'all' },
  { id: 'insoles', label: 'Any insoles or orthoses you use', detail: 'Even ones you’ve given up on.', appliesTo: 'all' },
  { id: 'letters-scans', label: 'Letters, scans or X-ray reports', detail: 'From your GP, hospital or a previous podiatrist.', appliesTo: 'all' },
  { id: 'arrive-early', label: 'Ten minutes to spare', detail: 'To fill in a short health form at reception.', appliesTo: 'all' },
  { id: 'trainers-shorts', label: 'Trainers and shorts', detail: 'We’ll film you walking and, if you run, running.', appliesTo: 'biomechanical-assessment' },
  { id: 'diabetes-record', label: 'Your latest diabetes review', detail: 'Recent HbA1c and any foot risk score you’ve been given.', appliesTo: 'diabetic-foot-check' },
  { id: 'parent-present', label: 'A parent or guardian', detail: 'Under-16s must be accompanied throughout.', appliesTo: 'childrens-assessment' },
  { id: 'no-nail-polish', label: 'Bare nails', detail: 'Please remove nail polish so we can see the nail and skin.', appliesTo: 'general-treatment' },
];
