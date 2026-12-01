import { business } from '../content/business';
import { WillowSprig } from './clinic-art';
import { ClinicAddress, ContactLinks, Directions } from './clinic-contact';
import { CompactHours } from './clinic-hours';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <footer className="ruler-edge relative isolate paper-texture bg-tint">
    <div aria-hidden="true" className="mat-grid-bg print-hide absolute inset-0 -z-10 [--fade-at:100%_100%]" />
    <div className="wrap pt-10 pb-6 md:pt-12">
      <div className="print-hide mb-3 flex items-center gap-5">
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <WillowSprig className="w-44 text-accent-ink md:w-62" />
      </div>
      <div className="grid gap-8 md:auto-cols-fr md:grid-flow-col md:gap-12">
        <div>
          <SiteLink href="/" className="mb-4 block font-display text-2xl tracking-[-.06em]">{business.name}</SiteLink>
          <ClinicAddress />
          {business.address && <p className="mt-3"><Directions /></p>}
        </div>
        {!!business.hours.length && <div>
          <h2 className="mb-3 font-sans text-base font-semibold tracking-normal">Clinic hours</h2>
          <CompactHours hours={business.hours} />
        </div>}
        <div>
          <h2 className="mb-3 font-sans text-base font-semibold tracking-normal">Get in touch</h2>
          <ContactLinks />
        </div>
      </div>
      <p className="mt-9 border-t border-line pt-4 text-sm text-muted">Sample site for the Jamstacks gallery. Fictitious clinic.</p>
    </div>
  </footer>;
}
