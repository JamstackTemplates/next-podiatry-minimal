import { fullClinicDay, practitioners, publicClinicDays, type Practitioner } from '../content/practitioners';
import { clinicAppointments } from '../lib/clinic';
import { LinePortrait } from './clinic-art';
import { SiteLink } from './site-link';

function ClinicDays({ person }: { person: Practitioner }) {
  return <ul className="inline-grid grid-flow-col gap-x-2 sm:gap-x-3" aria-label="Clinic days">
    {publicClinicDays.map(day => {
      const inClinic = person.clinicDays.includes(day);
      return <li key={day} className="grid justify-items-center gap-1 text-xs text-muted">
        <span aria-hidden="true" className="capitalize">{day}</span>
        <span aria-hidden="true" className={`size-2 rounded-full border border-accent-ink ${inClinic ? 'bg-accent-ink' : ''}`} />
        <span className="sr-only">{fullClinicDay[day]}{inClinic ? ', in clinic' : ', away'}</span>
      </li>;
    })}
  </ul>;
}

function Availability({ person }: { person: Practitioner }) {
  return person.acceptingNewPatients
    ? <span className="font-semibold text-accent-ink">Taking new patients</span>
    : <span className="font-semibold text-muted">Not taking new patients</span>;
}

export function DirectoryBoard() {
  const offsets = ['md:[--hang:2rem]', 'md:[--hang:3.75rem]', 'md:[--hang:1.25rem]', 'md:[--hang:2.7rem]'];
  return <ul className="directory-board directory-rail ruler-edge mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible">
    {practitioners.map((person, i) => <li key={person.id} className="w-[min(74vw,235px)] shrink-0 snap-start md:w-auto">
      <div className={`sheet-stack relative mt-(--hang) border border-line bg-bg paper-texture [--hang:1.25rem] ${offsets[i % offsets.length]}`}>
        <span aria-hidden="true" className="absolute bottom-full left-1/2 h-(--hang) w-px bg-accent-ink/45" />
        <SiteLink href={`/practitioners/#${person.id}`} className="group block">
          <LinePortrait motif={person.motif} className="print-hide block h-auto w-full border-b border-line" />
          <div className="px-3.5 pt-4 lg:px-5">
            <h3 className="text-[clamp(1.22rem,2vw,1.7rem)] tracking-tight group-hover:text-accent-ink">{person.name}</h3>
            <p className="mt-1.5 text-sm text-muted">{person.role}</p>
          </div>
        </SiteLink>
        <div className="px-3.5 pt-4 pb-4 lg:px-5">
          <ClinicDays person={person} />
          {!person.acceptingNewPatients && <p className="mt-3 border-t border-line pt-2 text-sm"><Availability person={person} /></p>}
        </div>
      </div>
    </li>)}
  </ul>;
}

const appointments = clinicAppointments();

export function FullProfiles({ focusLabel, appointmentsHeading, offDay }: {
  focusLabel: string;
  appointmentsHeading: string;
  offDay: string;
}) {
  return <div className="divide-y divide-line border-y border-line">
    {practitioners.map((person, i) => {
      const offered = appointments.forPractitioner(person.id);
      return <article key={person.id} id={person.id} data-days={publicClinicDays.filter(day => person.clinicDays.includes(day)).join(' ')}
        className="clinic-profile grid items-start gap-6 py-8 md:grid-cols-12 md:gap-8 md:py-12 lg:py-16">
        <div className={`profile-portrait sheet-stack print-hide border border-line md:col-span-5 ${i % 2 ? 'md:order-last' : ''}`}>
          <LinePortrait motif={person.motif} className="block h-auto w-full" />
        </div>
        <div className={`profile-copy md:col-span-7 ${i % 2 ? 'md:pr-8' : 'md:pl-8'}`}>
          <h2 className="text-[clamp(2rem,4.5vw,3.65rem)]">{person.name}</h2>
          <p className="mt-2 font-semibold text-accent-ink">{person.role}</p>
          <p className="mt-1 text-[.95rem] text-muted [font-variant:small-caps]">{person.qualifications}</p>
          <p className="mt-4 max-w-[58ch] leading-relaxed">
            {person.acceptingNewPatients ? person.bio : person.existingPatientsBio ?? person.bio}
          </p>
          <ul aria-label={focusLabel} className="mt-5 grid border-y border-line text-muted sm:grid-cols-2">
            {person.focus.map(area => <li key={area} className="border-b border-line py-2 pr-4 last:border-b-0">{area}</li>)}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ClinicDays person={person} />
            <p className="text-sm"><Availability person={person} /></p>
            <p data-off-day hidden className="text-sm font-semibold text-muted">{offDay}</p>
          </div>
          {offered.length > 0 && <div className="mt-5">
            <h3 className="font-sans font-semibold">{appointmentsHeading} {person.name.split(' ')[0]}</h3>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {offered.map(type => <li key={type.id}><SiteLink className="text-link" href={`/fees/#${type.id}`}>{type.name}</SiteLink></li>)}
            </ul>
          </div>}
        </div>
      </article>;
    })}
  </div>;
}
