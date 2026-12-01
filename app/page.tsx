import { business, headline, introduction } from '../content/business';
import { Hero } from '../components/home-hero';
import { Fact, FactStrip, FindUs, HomeSection, PreviewStep, PreviewSteps, SectionLink, VisitPreview } from '../components/home-sections';
import { FeeRuler } from '../components/fee-ruler';
import { DirectoryBoard } from '../components/practitioner-directory';
import { EnquiryBand, SectionHeading, SectionLead } from '../components/page-sections';
import { clinicAppointments } from '../lib/clinic';
import { pageMetadata } from '../lib/metadata';
import { site } from '../lib/site';

export const metadata = pageMetadata('/', business.name, site.description);

export default function HomePage() {
  const saturday = business.hours.find(entry => entry.day === 'Saturday');
  const hasHours = business.hours.length > 0;
  const locationHeading = hasHours && business.address ? 'Hours and finding us' : hasHours ? 'Clinic hours' : 'Finding us';
  return <>
    <Hero>
      {business.locationLabel && <Hero.Location>{business.locationLabel}</Hero.Location>}
      <Hero.Heading headline={headline} />
      <Hero.Lead>{introduction}</Hero.Lead>
      <Hero.Actions primary="Send an appointment enquiry" secondary="See appointments and fees" />
      <Hero.HoursLink fallback="See opening hours" />
    </Hero>

    <FactStrip title="At a glance">
      <Fact value="price">Appointments from</Fact>
      <Fact value="minutes">Minutes per appointment</Fact>
      {saturday?.opens && <Fact value="saturday">
        {saturday.opens < '12:00' && saturday.closes && saturday.closes <= '13:00' ? 'Saturday mornings' : 'Saturday appointments'}
      </Fact>}
      {business.demoLocation && <Fact value="access">Entrance and treatment room</Fact>}
    </FactStrip>

    <HomeSection>
      <SectionHeading>Common appointments</SectionHeading>
      <SectionLead>From everyday foot care to gait assessments, orthoses and nail surgery.</SectionLead>
      <div className="mt-6"><FeeRuler list={clinicAppointments().common} label="Common appointment fees" /></div>
      <SectionLink href="/fees/">All appointments and fees</SectionLink>
    </HomeSection>

    <HomeSection tint>
      <SectionHeading>Who you’ll see</SectionHeading>
      <SectionLead>Four podiatrists, each with their own focus and regular clinic days.</SectionLead>
      <DirectoryBoard />
      <SectionLink href="/practitioners/">Meet the practitioners</SectionLink>
    </HomeSection>

    <VisitPreview>
      <SectionHeading>Your first visit</SectionHeading>
      <PreviewSteps>
        <PreviewStep step={1} title="Bring">Your usual shoes, any insoles and a list of medicines.</PreviewStep>
        <PreviewStep step={2} title="Arrive ten minutes early">There’s a short health form to fill in at reception.</PreviewStep>
        <PreviewStep step={3} title="Afterwards">You’ll get a written plan for looking after your feet.</PreviewStep>
      </PreviewSteps>
      <SectionLink href="/first-visit/">See the first-visit checklist</SectionLink>
    </VisitPreview>

    {(hasHours || business.address) && <FindUs>
      <SectionHeading>{locationHeading}</SectionHeading>
      {business.locationNote && <SectionLead>{business.locationNote}</SectionLead>}
    </FindUs>}

    <EnquiryBand action="Send an appointment enquiry">Not sure which appointment you need? Ask.</EnquiryBand>
  </>;
}
