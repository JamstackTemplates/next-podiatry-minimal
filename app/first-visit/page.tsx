import { FirstVisitChecklist } from '../../components/first-visit-checklist';
import { AssessmentTimeline, ChecklistSection, TimelineStep } from '../../components/first-visit-layout';
import { PageHead } from '../../components/page-head';
import { EnquiryBand, SectionHeading, SectionLead, TextColumn, TextColumns, UrgentNote } from '../../components/page-sections';
import { clinicAppointments } from '../../lib/clinic';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/first-visit/', 'First visit',
  'See what to bring to your first Willowstep appointment and what happens before, during and after a 45-minute assessment.');

export default function FirstVisitPage() {
  const { checklist, checklistOptions } = clinicAppointments();
  return <>
    <PageHead step={3}>
      <PageHead.Title>Your first visit</PageHead.Title>
      <PageHead.Lead>What to bring, what we’ll check and what you’ll take away.</PageHead.Lead>
    </PageHead>

    <ChecklistSection>
      <SectionHeading>What to bring</SectionHeading>
      <SectionLead>Your usual shoes, medicines and past records help us get a clearer picture of what’s going on.</SectionLead>
      <FirstVisitChecklist items={checklist} options={checklistOptions.map(({ id, name }) => ({ id, name }))}
        label="Tailor the list" general="General checklist" conditional="If you’re coming for…" />
    </ChecklistSection>

    <section className="sheet-edge border-b border-line bg-tint paper-texture">
      <div className="wrap section-space">
        <SectionHeading>What happens in a 45-minute assessment</SectionHeading>
        <AssessmentTimeline>
          <TimelineStep time="0–10 min">History and medicines</TimelineStep>
          <TimelineStep time="10–25 min">Foot and lower-limb examination</TimelineStep>
          <TimelineStep time="25–40 min">Treatment and plan</TimelineStep>
          <TimelineStep time="40–45 min">Questions</TimelineStep>
        </AssessmentTimeline>
      </div>
    </section>

    <section className="wrap section-space">
      <SectionHeading>Afterwards</SectionHeading>
      <TextColumns two>
        <TextColumn title="Your written plan">We’ll email the plan so you have the advice, exercises or footwear suggestions to hand.</TextColumn>
        <TextColumn title="Follow-up if you need it">If another visit would help, we’ll explain what it’s for and when to come back.</TextColumn>
      </TextColumns>
      <div className="mt-9">
        <UrgentNote title="Not for urgent problems">Diabetic with a new wound, colour change or swelling? Don’t wait for an email reply. Call your GP or NHS 24 on <a className="text-link" href="tel:111">111</a> today.</UrgentNote>
      </div>
    </section>

    <EnquiryBand action="Send an appointment enquiry">Get in touch about your first visit.</EnquiryBand>
  </>;
}
