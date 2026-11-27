import { NotFoundArt, MeasureRule } from '../components/clinic-art';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return <section className="wrap section-space">
    <div className="print-hide max-w-[54rem]"><NotFoundArt /></div>
    <h1 className="mt-3 max-w-[20ch] text-[clamp(2.5rem,6vw,5.5rem)]">This path doesn’t lead anywhere.</h1>
    <MeasureRule className="mt-5" />
    <nav aria-label="Find another page" className="flex flex-wrap gap-x-6 gap-y-3 border-b border-line py-4">
      <SiteLink className="text-link" href="/">Home</SiteLink>
      <SiteLink className="text-link" href="/fees/">Appointments &amp; fees</SiteLink>
      <SiteLink className="text-link" href="/contact/">Contact</SiteLink>
    </nav>
  </section>;
}
