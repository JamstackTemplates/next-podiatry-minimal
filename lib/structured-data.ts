import { business } from '../content/business.ts';
import { practitioners } from '../content/practitioners.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address, hours } = business;
  const openingHoursSpecification = hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${day}`,
    opens,
    closes,
  }] : []);
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: business.name,
    description: site.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    medicalSpecialty: 'Podiatric',
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.street,
        addressLocality: address.city,
        ...(address.region ? { addressRegion: address.region } : {}),
        ...(address.postcode ? { postalCode: address.postcode } : {}),
        addressCountry: address.country,
      },
      areaServed: address.city,
    } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    employee: practitioners.map(person => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
      ...(url ? { url: `${absoluteUrl('/practitioners/')}#${person.id}` } : {}),
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
