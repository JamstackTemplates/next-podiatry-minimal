import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed, opens today 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now, until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed, opens Wednesday 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed, opens Wednesday 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed, opens Tuesday 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed, opens Tuesday 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed, see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed, opens today 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now, until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed, opens today 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now, until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

test('configured opening hours keep closed weekdays and support an empty schedule', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  assert.equal(openingLabel([], 'Europe/London'), 'See opening hours');
  const schedule = parseOpeningHours('Tu 09:00–16:30; Su 10:00–12:00');
  assert.deepEqual(schedule.filter(entry => entry.opens), [
    { day: 'Tuesday', opens: '09:00', closes: '16:30' },
    { day: 'Sunday', opens: '10:00', closes: '12:00' },
  ]);
  assert.throws(() => parseOpeningHours('Tu 09:00–16:30; Tu 10:00–12:00'), /repeat Tuesday/);
});

test('Willowstep opening hours and clinic-day labels use London local time', () => {
  const edinburghHours: OpeningHours[] = [
    { day: 'Monday', opens: '08:30', closes: '18:00' },
    { day: 'Tuesday', opens: '08:30', closes: '19:30' },
    { day: 'Wednesday', opens: '08:30', closes: '18:00' },
    { day: 'Thursday', opens: '10:00', closes: '19:30' },
    { day: 'Friday', opens: '08:30', closes: '16:30' },
    { day: 'Saturday', opens: '09:00', closes: '13:00' },
    { day: 'Sunday' },
  ];
  const london = (instant: string) => openingLabel(edinburghHours, 'Europe/London', new Date(instant));

  assert.equal(london('2026-11-24T19:29:00Z'), 'Open now, until 19:30');
  assert.equal(london('2026-11-24T19:30:00Z'), 'Closed, opens Wednesday 08:30');
  assert.equal(london('2026-11-26T09:59:00Z'), 'Closed, opens today 10:00');
  assert.equal(london('2026-11-26T10:00:00Z'), 'Open now, until 19:30');
  assert.equal(london('2026-11-28T13:00:00Z'), 'Closed, opens Monday 08:30');
  assert.equal(london('2026-11-29T12:00:00Z'), 'Closed, opens Monday 08:30');

  assert.equal(london('2027-03-28T12:00:00Z'), 'Closed, opens Monday 08:30');
  assert.equal(london('2027-03-29T07:29:00Z'), 'Closed, opens today 08:30');
  assert.equal(london('2027-03-29T07:30:00Z'), 'Open now, until 18:00');
  assert.equal(london('2027-10-31T12:00:00Z'), 'Closed, opens Monday 08:30');
  assert.equal(london('2027-11-01T08:29:00Z'), 'Closed, opens today 08:30');
  assert.equal(london('2027-11-01T08:30:00Z'), 'Open now, until 18:00');
});
