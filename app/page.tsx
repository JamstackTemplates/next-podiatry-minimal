import { business } from '../content/business';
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
  return <>
    <Hero>
      <Hero.Location>Bruntsfield Links, Edinburgh</Hero.Location>
      <Hero.Heading>Feet, looked<br />after <em>properly.</em></Hero.Heading>
      <Hero.Lead>Private podiatry on Bruntsfield Links. Know who you’ll see, what it costs and what to bring before you walk in.</Hero.Lead>
      <Hero.Actions primary="Send an appointment enquiry" secondary="See appointments and fees" />
      <Hero.HoursLink fallback="See opening hours" />
    </Hero>

    <FactStrip title="At a glance">
      <Fact value="price">Appointments from</Fact>
      <Fact value="minutes">Minutes per appointment</Fact>
      <Fact value="saturday">Saturday mornings</Fact>
      <Fact value="access">Entrance and treatment room</Fact>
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

    <FindUs directions="Directions to Bruntsfield Links">
      <SectionHeading>Hours and finding us</SectionHeading>
      <SectionLead>On the west side of Bruntsfield Links, with a step-free ground-floor entrance and one accessible treatment room.</SectionLead>
    </FindUs>

    <EnquiryBand action="Send an appointment enquiry">Not sure which appointment you need? Ask.</EnquiryBand>
  </>;
}
