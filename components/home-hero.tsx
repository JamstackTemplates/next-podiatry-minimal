import type { ReactNode } from 'react';
import { business } from '../content/business';
import { ColumnGuides, InkEdge, PressureContours, StrideHero } from './clinic-art';
import { InkOnView } from './ink-on-view';
import { LiveOpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type Props = { children: ReactNode };

function HeroSection({ children }: Props) {
  return <section className="home-hero relative isolate overflow-hidden">
    <PressureContours className="absolute -bottom-[62%] -left-[12%] -z-20 hidden w-[min(40vw,36rem)] -rotate-[28deg] opacity-20! md:block" />
    <InkEdge className="print-hide absolute inset-x-0 bottom-0 -z-10 text-accent" />
    <div className="wrap relative grid items-center md:grid-cols-12">
      <ColumnGuides className="-z-10" />
      <div className="home-hero-copy relative z-1 md:col-span-5">{children}</div>
      <InkOnView className="home-hero-plate print-hide md:col-span-7">
        <StrideHero className="home-hero-art block" />
      </InkOnView>
    </div>
  </section>;
}

function Location({ children }: Props) {
  return <p className="eyebrow mb-4 text-accent-ink md:mb-7">{children}</p>;
}

function Heading({ headline }: { headline: string }) {
  const firstSentence = /^(.*?[.!?])\s+(.+)$/.exec(headline);
  if (firstSentence) return <h1 className="home-hero-heading">
    {firstSentence[1]}<br />{' '}<em>{firstSentence[2]}</em>
  </h1>;

  const words = headline.split(/\s+/);
  const split = Math.ceil(words.length / 2);
  return <h1 className="home-hero-heading">
    {words.length > 1 && <>{words.slice(0, split).join(' ')}<br />{' '}</>}
    <em>{words.slice(words.length > 1 ? split : 0).join(' ')}</em>
  </h1>;
}

function Lead({ children }: Props) {
  return <p className="mt-4 max-w-[34ch] text-[1.06rem] leading-snug text-muted lg:mt-6 lg:text-[1.25rem]">{children}</p>;
}

function Actions({ primary, secondary }: { primary: ReactNode; secondary: ReactNode }) {
  return <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-7">
    <SiteLink className="button" href="/contact/">{primary}</SiteLink>
    <SiteLink className="text-link text-sm" href="/fees/">{secondary}</SiteLink>
  </div>;
}

function HoursLink({ fallback }: { fallback: string }) {
  if (!business.hours.length) return null;
  return <a className="mt-3 inline-flex text-muted lg:mt-6" href="#hours">
    <LiveOpenBadge hours={business.hours} fallback={fallback} />
  </a>;
}

export const Hero = Object.assign(HeroSection, { Location, Heading, Lead, Actions, HoursLink });
