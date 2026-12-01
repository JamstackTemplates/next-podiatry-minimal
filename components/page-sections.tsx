import type { ReactNode } from 'react';
import { business } from '../content/business';
import { BandPrints, InkEdge, WillowSprig } from './clinic-art';
import { SiteLink } from './site-link';

type Props = { children: ReactNode };

export function SectionHeading({ children }: Props) {
  return <h2 className="section-heading">{children}</h2>;
}

export function SectionLead({ children }: Props) {
  return <p className="mt-3 max-w-[56ch] text-lg text-muted">{children}</p>;
}

export function EnquiryBand({ children, action }: Props & { action: ReactNode }) {
  return <div className="print-hide">
    <InkEdge className="text-accent" />
    <section className="on-accent relative isolate overflow-hidden bg-accent paper-texture text-on-accent">
      <BandPrints className="band-prints absolute inset-y-0 right-0 -z-10 h-full w-[min(100%,58rem)] text-on-accent opacity-[.09]" />
      <div className="wrap relative grid gap-6 pt-8 pb-12 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:pt-12 md:pb-18">
        <WillowSprig className="pointer-events-none absolute -right-20 -bottom-12 -z-10 w-84 -rotate-7 opacity-25 md:-right-18 md:-bottom-8 md:w-100" />
        <h2 className="max-w-[23ch] text-[clamp(1.85rem,4vw,3.4rem)]">{children}</h2>
        <SiteLink className="button button-inverse justify-self-start bg-accent" href="/contact/">{action}</SiteLink>
      </div>
    </section>
  </div>;
}

export function UrgentNote() {
  return <aside className="border border-line border-l-3 border-l-clay bg-surface px-5 py-5 md:px-6">
    <h2 className="text-xl tracking-tight">Not for urgent problems</h2>
    <p className="mt-2 max-w-[58ch] text-muted">
      Diabetic with a new wound, colour change or swelling? Don’t wait for an email reply.{' '}
      {business.demoLocation
        ? <>Call your GP or NHS 24 on <a className="text-link" href="tel:111">111</a> today.</>
        : 'Seek urgent medical care today.'}
    </p>
  </aside>;
}

export function TextColumns({ children, two = false }: Props & { two?: boolean }) {
  return <div className={`mt-6 grid divide-y divide-line border-y border-line md:divide-x md:divide-y-0 ${two ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>{children}</div>;
}

export function TextColumn({ children, title }: Props & { title: ReactNode }) {
  return <div className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
    <h3 className="text-xl">{title}</h3>
    <p className="mt-2 max-w-[37ch] text-muted">{children}</p>
  </div>;
}
