import { appointmentTypes, type AppointmentType } from '../content/appointments.ts';
import { firstVisitChecklist, type ChecklistItem } from '../content/first-visit.ts';

export function clinicAppointments(
  appointments: readonly AppointmentType[] = appointmentTypes,
  checklist: readonly ChecklistItem[] = firstVisitChecklist,
) {
  const offered = appointments.filter(type => type.offered);
  const availableIds = new Set(offered.map(type => type.id));
  const activeChecklist = checklist.filter(item => item.appliesTo === 'all' || availableIds.has(item.appliesTo));
  return {
    offered,
    common: offered.filter(type => type.common),
    forPractitioner: (id: string) => offered.filter(type => type.practitionerIds.includes(id)),
    checklist: activeChecklist,
    checklistOptions: offered.filter(type => type.firstVisit || activeChecklist.some(item => item.appliesTo === type.id)),
  };
}
