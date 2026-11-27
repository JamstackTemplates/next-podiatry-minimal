import { business } from '../content/business.ts';
import { practitioners } from '../content/practitioners.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { street, neighbourhood, city, postcode, country } = business.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: business.name,
    description: site.description,
    email: business.email,
    telephone: business.phone,
    ...(url ? { url } : {}),
    medicalSpecialty: 'Podiatric',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${street}, ${neighbourhood}`,
      addressLocality: city,
      postalCode: postcode,
      addressCountry: country,
    },
    areaServed: city,
    openingHoursSpecification: business.hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    }] : []),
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
