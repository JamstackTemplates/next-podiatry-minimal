import type { ReactNode } from 'react';
import { pounds } from '../content/appointments';
import { business } from '../content/business';
import { clinicAppointments } from '../lib/clinic';
import { ClinicHours } from './clinic-hours';
import { ColumnGuides, Icon, InkEdge, LinksMap, MatPrint, PressureContours, StrideTrail } from './clinic-art';
import { ClinicAddress, Directions } from './clinic-contact';
import { SiteLink } from './site-link';

type Props = { children: ReactNode };

export function FactStrip({ children, title }: Props & { title: ReactNode }) {
  return <section className="fact-tape ruler-edge ruler-edge-bottom bg-accent paper-texture">
    <h2 className="sr-only">{title}</h2>
    <dl className="wrap grid grid-cols-2 py-2 md:grid-flow-col md:auto-cols-fr md:grid-cols-none md:py-3">{children}</dl>
  </section>;
}

const offered = clinicAppointments().offered;

export function Fact({ children, value }: Props & { value: 'price' | 'minutes' | 'saturday' | 'access' }) {
  const durations = offered.map(appointment => appointment.durationMinutes);
  const display = {
    price: offered.length ? pounds.format(Math.min(...offered.map(appointment => appointment.priceGBP))) : '—',
    minutes: durations.length ? `${Math.min(...durations)}–${Math.max(...durations)}` : '—',
    saturday: 'Sat',
    access: 'Step-free',
  }[value];
  return <div className="flex flex-col gap-1 border-b border-on-accent/25 px-3 py-4 odd:border-r even:pl-5 nth-last-[-n+2]:border-b-0 md:border-r md:border-b-0 md:px-6 md:py-5 md:first:pl-0 md:last:border-r-0 md:even:pl-6">
    <dt className="order-last text-sm">{children}</dt>
    <dd className="font-display text-[clamp(1.55rem,4vw,2.9rem)] leading-tight tracking-[-.075em] tabular-nums">{display}</dd>
  </div>;
}

export function HomeSection({ children, tint = false }: Props & { tint?: boolean }) {
  if (!tint) return <section className="relative isolate">
    <div aria-hidden="true" className="mat-grid-bg print-hide absolute inset-0 -z-10 [--fade-at:100%_0%]" />
    <div className="wrap section-space">{children}</div>
  </section>;
  return <section className="sheet-edge relative isolate bg-surface paper-texture">
    <div aria-hidden="true" className="print-hide absolute inset-0 -z-10 overflow-hidden">
      <PressureContours foot="right" className="absolute -top-[12%] -right-[9%] w-[min(52vw,44rem)] rotate-[14deg]" />
    </div>
    <StrideTrail className="print-hide absolute top-0 right-[5%] hidden w-[clamp(11rem,17vw,15rem)] -translate-y-[48%] md:block" />
    <div className="wrap section-space relative isolate">
      <ColumnGuides className="-z-10" />
      {children}
    </div>
  </section>;
}

export function SectionLink({ children, href }: Props & { href: string }) {
  return <SiteLink className="text-link mt-6 inline-block" href={href}>{children}</SiteLink>;
}

export function VisitPreview({ children }: Props) {
  return <section className="relative isolate bg-tint paper-texture py-[clamp(2.7rem,7vw,6.25rem)]">
    <InkEdge className="print-hide absolute inset-x-0 bottom-full text-tint" />
    <div aria-hidden="true" className="print-hide absolute inset-0 -z-10 overflow-hidden">
      <PressureContours className="absolute top-1/2 -right-[4%] w-[min(60vw,34rem)] -translate-y-1/2 rotate-[70deg]" />
    </div>
    <div className="wrap">
      <div className="ticket max-w-[71rem]">
        <div className="ticket-face paper-texture px-7 py-10 sm:px-11 md:py-13 lg:px-15">
          <ColumnGuides className="-z-10" />
          {children}
        </div>
      </div>
    </div>
  </section>;
}

export function PreviewSteps({ children }: Props) {
  return <ol className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-5">{children}</ol>;
}

export function PreviewStep({ children, title, step }: Props & { title: ReactNode; step: 1 | 2 | 3 }) {
  const offset = ['md:mt-16', 'md:mt-8', 'md:mt-0'][step - 1];
  return <li className={`grid grid-cols-[2.15rem_1fr] gap-4 border-t border-line pt-3 md:gap-4 ${offset}`}>
    <MatPrint size={55} foot={step === 2 ? 'right' : 'left'} className="print-hide rotate-[25deg]" />
    <div>
      <h3 className="text-lg">{title}</h3>
      <p className="mt-1.5 max-w-[30ch] text-muted">{children}</p>
    </div>
  </li>;
}

export function FindUs({ children }: Props) {
  return <section id="hours" className="relative isolate">
    <div aria-hidden="true" className="mat-grid-bg print-hide absolute inset-0 -z-10 [--fade-at:100%_30%]" />
    <div className="wrap section-space">
      {children}
      <div className="mt-7 grid items-start gap-8 lg:grid-cols-2 lg:gap-[clamp(2rem,6vw,6rem)]">
        {!!business.hours.length && <ClinicHours hours={business.hours} />}
        {business.address && <div>
          {business.demoLocation && <LinksMap className="sheet-stack print-hide block h-auto w-full border border-line" />}
          <div className={`flex gap-3 ${business.demoLocation ? 'mt-4' : ''}`}>
            <Icon name="pin" size={22} className="mt-0.5 text-accent-ink" />
            <div>
              <ClinicAddress />
              <p className="mt-2"><Directions /></p>
            </div>
          </div>
        </div>}
      </div>
    </div>
  </section>;
}
