import assert from 'node:assert/strict';
import { test } from 'node:test';
import { appointmentCategories, appointmentTypes, extras, feesEffectiveFrom, type AppointmentType } from '../content/appointments.ts';
import { business } from '../content/business.ts';
import { firstVisitChecklist } from '../content/first-visit.ts';
import { clinicDays, practitionerMotifs, practitioners } from '../content/practitioners.ts';
import { clinicAppointments } from '../lib/clinic.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

function validateIds(items: readonly { id: string }[], collection: string) {
  const seen = new Set<string>();
  for (const { id } of items) {
    assert.match(id, /^[a-z0-9-]+$/, `${collection}.${id}: use a URL-safe ID`);
    assert.ok(!seen.has(id), `${collection}.${id}: duplicated ID`);
    seen.add(id);
  }
  return seen;
}

function required(value: string, field: string) {
  assert.ok(typeof value === 'string' && value.trim().length > 0, `${field}: required text`);
}

function validateReferences(refs: readonly string[], target: ReadonlySet<string>, field: string) {
  assert.ok(Array.isArray(refs) && refs.length > 0, `${field}: needs at least one reference`);
  const seen = new Set<string>();
  for (const id of refs) {
    assert.ok(target.has(id), `${field}: unknown ID ${id}`);
    assert.ok(!seen.has(id), `${field}: duplicate reference ${id}`);
    seen.add(id);
  }
}

test('business details and any supplied schedule are valid', () => {
  for (const key of ['name', 'wordmark', 'email'] as const) {
    required(business[key], `business.${key}`);
  }
  if (business.address) {
    for (const key of ['street', 'city', 'country'] as const) required(business.address[key], `business.address.${key}`);
  }
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  if (business.phone) assert.match(business.phone, /^[+\d ().-]+$/, 'business.phone: use a dialable phone number');
  if (business.hours.length) validateHours(business.hours);
});

test('practitioners have valid profile fields, rota, availability and appointment references', () => {
  validateIds(practitioners, 'practitioners');
  const appointmentIds = new Set(appointmentTypes.map(type => type.id));
  for (const person of practitioners) {
    const key = `practitioners.${person.id}`;
    for (const field of ['name', 'role', 'qualifications', 'bio'] as const) required(person[field], `${key}.${field}`);
    assert.match(person.bio, /[.!?].+[.!?]$/, `${key}.bio: write two or three sentences`);
    if (person.existingPatientsBio !== undefined) required(person.existingPatientsBio, `${key}.existingPatientsBio`);
    assert.ok(Array.isArray(person.focus) && person.focus.length > 0, `${key}.focus: add at least one focus area`);
    for (const [index, focus] of person.focus.entries()) required(focus, `${key}.focus[${index}]`);
    validateReferences(person.clinicDays, new Set(clinicDays), `${key}.clinicDays`);
    assert.equal(typeof person.acceptingNewPatients, 'boolean', `${key}.acceptingNewPatients: use true or false`);
    assert.ok(practitionerMotifs.includes(person.motif), `${key}.motif: choose a supported portrait motif`);
    validateReferences(person.appointmentTypeIds, appointmentIds, `${key}.appointmentTypeIds`);
    for (const typeId of person.appointmentTypeIds) {
      assert.ok(appointmentTypes.find(type => type.id === typeId)?.practitionerIds.includes(person.id),
        `${key}.appointmentTypeIds: ${typeId} must also list ${person.id}`);
    }
  }
});

test('appointments and extras have stable IDs, fees, availability and valid practitioner references', () => {
  validateIds([...appointmentTypes, ...extras], 'appointments and extras');
  const practitionerIds = new Set(practitioners.map(person => person.id));
  for (const type of [...appointmentTypes, ...extras]) {
    const key = `appointments.${type.id}`;
    required(type.name, `${key}.name`);
    assert.ok(Number.isInteger(type.priceGBP) && type.priceGBP > 0 && type.priceGBP <= 1000,
      `${key}.priceGBP: use whole pounds between 1 and 1000`);
    assert.equal(typeof type.offered, 'boolean', `${key}.offered: use true or false`);
    validateReferences(type.practitionerIds, practitionerIds, `${key}.practitionerIds`);
  }
  for (const type of appointmentTypes) {
    const key = `appointments.${type.id}`;
    required(type.summary, `${key}.summary`);
    assert.ok(Object.hasOwn(appointmentCategories, type.category), `${key}.category: unknown category ${type.category}`);
    assert.ok(Number.isInteger(type.durationMinutes) && type.durationMinutes >= 10 && type.durationMinutes <= 120 && type.durationMinutes % 5 === 0,
      `${key}.durationMinutes: use 10–120 minutes in multiples of five`);
    for (const flag of ['priceFrom', 'firstVisit', 'common'] as const) {
      assert.equal(typeof type[flag], 'boolean', `${key}.${flag}: use true or false`);
    }
    for (const personId of type.practitionerIds) {
      assert.ok(practitioners.find(person => person.id === personId)?.appointmentTypeIds.includes(type.id),
        `${key}.practitionerIds: ${personId} must also list ${type.id}`);
    }
  }
  const common = appointmentTypes.filter(type => type.common);
  assert.equal(common.length, 5, `exactly five appointment types need common: true; found ${common.map(type => type.id).join(', ')}`);
  assert.match(feesEffectiveFrom, /^\d{4}-\d{2}-\d{2}$/, 'feesEffectiveFrom: use YYYY-MM-DD');
  const date = new Date(feesEffectiveFrom);
  assert.ok(Number.isFinite(date.getTime()) && date.toISOString().startsWith(feesEffectiveFrom), 'feesEffectiveFrom: use a valid calendar date');
});

test('checklist entries name existing appointment types and only active advice reaches the public checklist', () => {
  validateIds(firstVisitChecklist, 'firstVisitChecklist');
  const ids = new Set(appointmentTypes.map(type => type.id));
  const clinic = clinicAppointments();
  const offered = new Set(clinic.offered.map(type => type.id));
  for (const item of firstVisitChecklist) {
    const key = `firstVisitChecklist.${item.id}`;
    required(item.label, `${key}.label`);
    required(item.detail, `${key}.detail`);
    assert.ok(item.appliesTo === 'all' || ids.has(item.appliesTo), `${key}.appliesTo: unknown appointment ${item.appliesTo}`);
    assert.equal(clinic.checklist.includes(item), item.appliesTo === 'all' || offered.has(item.appliesTo),
      `${key}.appliesTo: only advice for offered appointments may be published`);
  }
});

test('pausing a common appointment hides it on Home, fees, profiles and first-visit tailoring', () => {
  const type: AppointmentType = {
    id: 'general-treatment', name: 'General podiatry', category: 'treatment',
    durationMinutes: 30, priceGBP: 48, priceFrom: false, summary: 'Routine nail and skin care.',
    firstVisit: false, common: true, offered: true, practitionerIds: ['fixture-practitioner'],
  };
  const checklist = [{ id: 'bare-nails', label: 'Bare nails', detail: 'Remove nail polish.', appliesTo: type.id }];
  const active = clinicAppointments([type], checklist);
  const paused = clinicAppointments([{ ...type, offered: false }], checklist);

  for (const key of ['offered', 'common', 'checklistOptions'] as const) {
    assert.deepEqual(active[key], [type], `${key}: include the offered appointment`);
    assert.deepEqual(paused[key], [], `${key}: remove the paused appointment`);
  }
  assert.deepEqual(active.forPractitioner('fixture-practitioner'), [type]);
  assert.deepEqual(paused.forPractitioner('fixture-practitioner'), []);
  assert.deepEqual(active.checklist, checklist);
  assert.deepEqual(paused.checklist, []);
});

test('the MedicalClinic schema derives employees, area, contact and hours from content', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'MedicalClinic');
  assert.equal(schema.medicalSpecialty, 'Podiatric');
  assert.equal(schema.areaServed, business.address?.city);
  assert.equal(schema.email, business.email);
  assert.equal(schema.telephone, business.phone || undefined);
  assert.equal(schema.address?.streetAddress, business.address?.street);
  assert.equal(schema.address?.addressRegion, business.address?.region || undefined);
  assert.equal(schema.address?.postalCode, business.address?.postcode || undefined);
  assert.deepEqual(schema.employee.map(person => person.name), practitioners.map(person => person.name));
  assert.deepEqual(schema.openingHoursSpecification?.map(entry => entry.opens) ?? [],
    business.hours.flatMap(entry => entry.opens ? [entry.opens] : []));
  assert.ok(!Object.hasOwn(schema, 'geo'));
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
