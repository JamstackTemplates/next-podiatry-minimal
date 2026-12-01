import type { Metadata } from 'next';
import { business } from '../content/business';
import { absoluteUrl } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = path === '/' ? business.name : `${title} — ${business.name}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: business.name,
      title: socialTitle,
      description,
      url,
      ...(site.url && { images: [{
        url: `${site.url}/og.png`,
        alt: 'A stride of ink footprints on a Harris mat',
        width: 1200,
        height: 630,
      }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      ...(site.url && { images: [`${site.url}/og.png`] }),
    },
  };
}
