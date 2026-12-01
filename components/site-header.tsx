import { DarkModeToggle } from 'jamstacks';
import { business, emailHref } from '../content/business';
import { MatPrint } from './clinic-art';
import { MobileNavigation } from './mobile-navigation';
import { SiteLink } from './site-link';

const links = [
  ['/practitioners/', 'Practitioners'],
  ['/fees/', 'Appointments & fees'],
  ['/first-visit/', 'First visit'],
  ['/contact/', 'Contact'],
] as const;

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return <ul className={mobile ? 'divide-y divide-line border-y border-line' : 'flex items-center gap-[clamp(1rem,2.6vw,2.7rem)]'}>
    {links.map(([href, title]) => <li key={href}>
      <SiteLink href={href} markCurrent="page" className={mobile ? 'block py-3' : 'py-2'}>{title}</SiteLink>
    </li>)}
  </ul>;
}

export function SiteHeader() {
  return <header className="site-header relative z-10 border-b border-line bg-bg paper-texture">
    <div className="wrap flex min-h-[69px] items-center justify-between gap-5 lg:min-h-[83px]">
      <SiteLink href="/" className="flex min-w-0 items-center gap-3 hover:no-underline" aria-label={`${business.name} home`}>
        <MatPrint size={33} className="rotate-[23deg]" />
        <span className="grid">
          <span className="wrap-anywhere font-display text-[1.62rem] leading-[1.12] tracking-[-.065em]">{business.wordmark}</span>
          {business.discipline && <span className="mt-1 text-[.66rem] leading-none font-semibold tracking-[.23em] uppercase">{business.discipline}</span>}
        </span>
      </SiteLink>
      <div className="hidden items-center gap-[clamp(1rem,2.2vw,2.4rem)] lg:flex">
        <nav aria-label="Main" className="text-sm font-semibold"><NavigationLinks /></nav>
        <DarkModeToggle />
        <SiteLink href="/contact/" className="button min-h-10 px-3.5 text-sm">Send an enquiry</SiteLink>
      </div>
      <div className="flex items-center gap-3 lg:hidden">
        <DarkModeToggle />
        <MobileNavigation>
          <nav aria-label="Main"><NavigationLinks mobile /></nav>
          <a className="text-link mt-4 inline-block wrap-anywhere" href={emailHref}>{business.email}</a>
        </MobileNavigation>
      </div>
    </div>
  </header>;
}
