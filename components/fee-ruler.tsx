import type { ReactNode } from 'react';
import { appointmentCategories, extras, pounds, type AppointmentCategory, type AppointmentType } from '../content/appointments';
import { practitioners } from '../content/practitioners';
import { Icon, MeasureRule } from './clinic-art';
import { SiteLink } from './site-link';

export const categories = Object.keys(appointmentCategories) as AppointmentCategory[];

const personById = new Map(practitioners.map(person => [person.id, person]));

function Practitioners({ ids }: { ids: readonly string[] }) {
  return <ul className="flex flex-wrap items-center gap-1.5" aria-label="Practitioners">
    {ids.map(id => {
      const person = personById.get(id);
      if (!person) return null;
      return <li key={id}>
        <SiteLink href={`/practitioners/#${id}`} aria-label={person.name} title={person.name}
          className="inline-grid min-h-7 min-w-7 place-items-center border border-line text-[.73rem] font-semibold text-accent-ink hover:border-accent-ink">
          {person.name.split(' ').map(part => part[0]).join('')}
        </SiteLink>
      </li>;
    })}
  </ul>;
}

export function FeeRuler({ list, detailed = false, label, limit }: {
  list: readonly AppointmentType[];
  detailed?: boolean;
  label: string;
  limit?: number;
}) {
  const max = limit ?? Math.max(90, ...list.map(type => Math.ceil(type.durationMinutes / 10) * 10));
  const marks = Array.from({ length: Math.floor(max / 30) + 1 }, (_, i) => i * 30);
  if (!marks.includes(max)) marks.push(max);
  return <table className="fee-table w-full table-fixed border-collapse tabular-nums">
    <caption className="sr-only">{label}</caption>
    <colgroup><col className="fee-name-column" /><col /><col className="fee-price-column" /></colgroup>
    <thead>
      <tr className="text-left text-[.72rem] font-semibold tracking-widest text-muted uppercase">
        <th scope="col" className="pb-1 align-bottom">Appointment</th>
        <th scope="col" className="px-2 pb-1 align-bottom sm:pr-5 sm:pl-3">
          Minutes <MeasureRule className="mt-1 mb-2" minutes={{ end: max, marks }} />
        </th>
        <th scope="col" className="pb-1 text-right align-bottom">Fee</th>
      </tr>
    </thead>
    <tbody>
      {list.map(type => <tr key={type.id} id={detailed ? type.id : undefined} className="fee-row border-y border-line align-top">
        <th scope="row" className="py-3.5 text-left font-normal sm:py-4">
          <span className="flex items-start gap-2.5 sm:gap-3.5">
            <Icon name={type.category} className="print-hide mt-0.5 size-[18px] text-accent-ink sm:size-6" />
            <span className="min-w-0 text-[.975rem] leading-snug font-semibold sm:text-[1.09rem]">{type.name}</span>
          </span>
          {detailed && <div className="mt-2 max-w-[50ch] space-y-3 text-sm leading-relaxed text-muted sm:ml-[2.375rem] sm:text-base">
            <p>{type.summary}</p>
            <Practitioners ids={type.practitionerIds} />
            {type.firstVisit && <p className="flex items-start gap-1.5 text-sm font-semibold text-accent-ink">
              <Icon name="check" size={17} className="mt-0.5" /> Suitable first appointment
            </p>}
          </div>}
        </th>
        <td className="py-3.5 pr-2 pl-2 sm:py-4 sm:pr-5 sm:pl-3">
          <div className="grid gap-1.5 sm:gap-2">
            <div aria-hidden="true" className="duration-track relative mt-1 h-2.5 w-full border-x border-line">
              <span className="absolute inset-x-0 top-1/2 border-t border-dotted border-line" />
              <span className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-accent-ink" style={{ width: `${type.durationMinutes / max * 100}%` }} />
              <span className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 bg-accent-ink" style={{ left: `${type.durationMinutes / max * 100}%` }} />
            </div>
            <span className="whitespace-nowrap text-xs font-semibold text-muted sm:text-sm">{type.durationMinutes} min</span>
          </div>
        </td>
        <td className="py-3.5 text-right font-display text-[clamp(1rem,2.4vw,1.65rem)] leading-tight tracking-[-.05em] whitespace-nowrap sm:py-4">
          {type.priceFrom && <span className="block font-sans text-xs font-semibold tracking-normal text-muted sm:inline sm:pr-1.5 sm:text-sm">from </span>}{pounds.format(type.priceGBP)}
        </td>
      </tr>)}
    </tbody>
  </table>;
}

export function FeeGroups({ list }: { list: readonly AppointmentType[] }) {
  const limit = Math.max(90, ...list.map(type => Math.ceil(type.durationMinutes / 10) * 10));
  return <div className="grid gap-11 md:gap-14">
    {categories.map(key => {
      const group = list.filter(type => type.category === key);
      if (!group.length) return null;
      return <section key={key} id={`category-${key}`} data-category={key} className="fee-group grid gap-3 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-6">
        <h2 className="eyebrow flex items-center gap-2.5 font-sans self-start text-accent-ink lg:pt-3">
          <Icon name={key} />{appointmentCategories[key]}
        </h2>
        <FeeRuler list={group} label={`${appointmentCategories[key]} fees`} limit={limit} detailed />
      </section>;
    })}
  </div>;
}

export function ExtraFees({ children }: { children: ReactNode }) {
  const offered = extras.filter(extra => extra.offered);
  if (!offered.length) return null;
  return <section className="mt-14 md:mt-19">
    {children}
    <dl className="mt-4 border-y border-line">
      {offered.map(extra => <div key={extra.id} className="flex items-baseline justify-between gap-5 border-b border-line py-4 last:border-b-0">
        <dt>{extra.name}<span className="mt-1 block text-sm text-muted">
          {extra.practitionerIds.map(id => personById.get(id)?.name).filter(Boolean).join(', ')} · added to the appointment fee
        </span></dt>
        <dd className="font-display text-2xl tabular-nums">+{pounds.format(extra.priceGBP)}</dd>
      </div>)}
    </dl>
  </section>;
}
