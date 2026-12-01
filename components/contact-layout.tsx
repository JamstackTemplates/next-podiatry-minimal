import type { ReactNode } from 'react';
import { business, emailHref } from '../content/business';
import { site } from '../lib/site';
import { ClinicHours } from './clinic-hours';
import { ClinicAddress, ContactLinks } from './clinic-contact';
import { MatPrint } from './clinic-art';
import { CopyEmail } from './copy-email';
import { JamstacksSupportForm } from './jamstacks-support-form';

type Props = { children: ReactNode };

export function ContactLayout({ children }: Props) {
  return <div className="wrap section-space grid items-start gap-10 md:grid-cols-12 md:gap-7 lg:gap-12">{children}</div>;
}

export function EnquirySheet({ children, label, action }: Props & { label: string; action: ReactNode }) {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <section className="sheet-stack border border-line bg-surface paper-texture p-5 sm:p-8 md:col-span-7 lg:p-10" aria-label={label}>
    {hosted
      ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} />
      : <>{children}<a href={emailHref} className="button mt-5">{action}</a></>}
  </section>;
}

export function ContactAside({ children }: Props) {
  return <div className="min-w-0 md:col-span-5">{children}</div>;
}

export function MessageList({ children, title }: Props & { title: ReactNode }) {
  return <section>
    <h2 className="text-[clamp(1.65rem,3vw,2.4rem)]">{title}</h2>
    <ol className="mt-4 divide-y divide-line border-y border-line">{children}</ol>
  </section>;
}

export function MessageItem({ children, step }: Props & { step: number }) {
  return <li className="flex items-center gap-2.5 py-2.5">
    <span aria-hidden="true" className="flex w-10 shrink-0 items-center justify-between font-semibold tabular-nums text-accent-ink">
      {step}<MatPrint size={21} foot={step % 2 ? 'left' : 'right'} className="rotate-[22deg]" />
    </span>
    <span>{children}</span>
  </li>;
}

export function ContactDetails({ children, hours }: Props & { hours: ReactNode }) {
  return <section className="mt-8">
    {children}
    <div className="mt-4"><ContactLinks /></div>
    <div className="mt-3"><CopyEmail email={business.email} /></div>
    {business.address && <div className="mt-4"><ClinicAddress /></div>}
    {!!business.hours.length && <>
      <h3 className="mt-6 text-xl">{hours}</h3>
      <ClinicHours hours={business.hours} compact />
    </>}
  </section>;
}

export function ContactHeading({ children }: Props) {
  return <h2 className="text-[clamp(1.5rem,3vw,2.3rem)]">{children}</h2>;
}

export function ContactCopy({ children }: Props) {
  return <p className="mt-3 max-w-[42ch] text-muted">{children}</p>;
}
