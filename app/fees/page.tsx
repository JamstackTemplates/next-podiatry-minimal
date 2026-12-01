import { feesEffectiveFrom } from '../../content/appointments';
import { business } from '../../content/business';
import { FeeFilter } from '../../components/fee-filter';
import { ExtraFees, FeeGroups, categories } from '../../components/fee-ruler';
import { PageHead } from '../../components/page-head';
import { EnquiryBand, SectionHeading, SectionLead, TextColumn, TextColumns } from '../../components/page-sections';
import { clinicAppointments } from '../../lib/clinic';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/fees/', 'Appointments & fees',
  'Compare appointment types, fees, durations and practitioners, from routine podiatry to gait assessment and nail surgery.');

const effectiveDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(feesEffectiveFrom));

export default function FeesPage() {
  const { offered } = clinicAppointments();
  return <>
    <PageHead step={2} note={<>Fees from <time dateTime={feesEffectiveFrom}>{effectiveDate}</time></>}>
      <PageHead.Title>Appointments &amp; fees</PageHead.Title>
      <PageHead.Lead>Compare appointment lengths, fees and who you can see.</PageHead.Lead>
    </PageHead>
    <div className="wrap section-space">
      <FeeFilter label="Appointment categories" all="All" categories={categories.filter(key => offered.some(type => type.category === key))}>
        <FeeGroups list={offered} />
      </FeeFilter>

      <ExtraFees><SectionHeading>Extras</SectionHeading></ExtraFees>
    </div>

    <section className="sheet-edge bg-tint paper-texture">
      <div className="wrap section-space">
        <SectionHeading>Paying, claiming and cancelling</SectionHeading>
        <TextColumns>
          <TextColumn title="Paying">Pay by card or contactless at your appointment.</TextColumn>
          <TextColumn title="Claiming">We can give you an itemised receipt for your health insurer or cash plan. You’ll need to submit the claim yourself.</TextColumn>
          <TextColumn title="Cancelling or moving">Give us 24 hours’ notice to cancel or move an appointment. With less notice we charge half the fee.</TextColumn>
        </TextColumns>
        <SectionLead>
          We’re a private clinic.{business.demoLocation && ' NHS podiatry is available through your GP or health board.'}
        </SectionLead>
      </div>
    </section>
    <EnquiryBand action="Send an appointment enquiry">Not sure which appointment you need? Ask.</EnquiryBand>
  </>;
}
