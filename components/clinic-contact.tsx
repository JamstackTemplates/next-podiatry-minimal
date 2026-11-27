import { business, emailHref, phoneHref } from '../content/business';
import { mapDirectionsUrl } from '../lib/maps';
import { Icon } from './clinic-art';

export function ClinicAddress() {
  const { street, neighbourhood, city, postcode } = business.address;
  return <address>{street}, {neighbourhood}<br />{city} {postcode}</address>;
}

export function Directions({ children }: { children: React.ReactNode }) {
  return <a className="text-link" href={mapDirectionsUrl(business.landmark)}>{children}</a>;
}

export function ContactLinks() {
  return <address className="grid gap-2">
    <a className="text-link flex items-start gap-2 wrap-anywhere" href={emailHref}>
      <Icon name="email" size={17} className="mt-1" />{business.email}
    </a>
    <a className="text-link flex items-center gap-2" href={phoneHref}><Icon name="phone" size={17} />{business.phone}</a>
  </address>;
}
