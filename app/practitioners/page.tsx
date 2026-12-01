import { PressureContours, WillowSprig } from '../../components/clinic-art';
import { PageHead } from '../../components/page-head';
import { EnquiryBand, SectionHeading, SectionLead } from '../../components/page-sections';
import { FullProfiles } from '../../components/practitioner-directory';
import { PractitionerFilter } from '../../components/practitioner-filter';
import { pageMetadata } from '../../lib/metadata';
import { publicClinicDays } from '../../content/practitioners';

export const metadata = pageMetadata('/practitioners/', 'Practitioners',
  'Meet the four podiatrists and check their clinic days, areas of focus and availability for new patients.');

export default function PractitionersPage() {
  return <>
    <PageHead step={1}>
      <PageHead.Title>Practitioners</PageHead.Title>
      <PageHead.Lead>Meet the four podiatrists and see who’s in on the days you can visit.</PageHead.Lead>
    </PageHead>
    <section className="wrap section-space">
      <PractitionerFilter label="Who’s in on…" any="Any day" days={publicClinicDays}>
        <FullProfiles focusLabel="Areas of focus" appointmentsHeading="Appointments with" offDay="Away on this day" />
      </PractitionerFilter>
    </section>
    <section className="sheet-edge relative isolate bg-tint paper-texture">
      <div aria-hidden="true" className="print-hide absolute inset-0 -z-10 overflow-hidden">
        <PressureContours foot="right" className="absolute top-1/2 -left-[6%] w-[min(70vw,30rem)] -translate-y-1/2 -rotate-[62deg]" />
      </div>
      <div className="wrap section-space max-w-[42rem]">
        <WillowSprig className="print-hide mb-5 w-39 text-accent-ink" />
        <SectionHeading>Working as one clinic</SectionHeading>
        <SectionLead>Our podiatrists share clinic records so you can see a colleague without starting from scratch. We refer within the team when another podiatrist has the right expertise, and write to your GP when you need care beyond the clinic.</SectionLead>
      </div>
    </section>
    <EnquiryBand action="Send an appointment enquiry">Tell us who you’d like to see when you enquire.</EnquiryBand>
  </>;
}
