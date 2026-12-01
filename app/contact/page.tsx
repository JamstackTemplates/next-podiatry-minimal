import { ContactAside, ContactCopy, ContactDetails, ContactHeading, ContactLayout, EnquirySheet, MessageItem, MessageList } from '../../components/contact-layout';
import { PageHead } from '../../components/page-head';
import { UrgentNote } from '../../components/page-sections';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/contact/', 'Contact',
  'Send the clinic an appointment enquiry or ask about choosing an appointment, home visits or orthoses.');

export default function ContactPage() {
  return <>
    <PageHead step={4}>
      <PageHead.Title>Send an appointment enquiry</PageHead.Title>
      <PageHead.Lead>Tell us what’s bothering your feet and when you’re free. We’ll reply with times that suit, usually within one working day. An appointment is arranged once we agree a time with you.</PageHead.Lead>
    </PageHead>

    <ContactLayout>
      <EnquirySheet label="Appointment enquiry" action="Email the clinic">
        <ContactHeading>Write to us directly</ContactHeading>
        <ContactCopy>Send your enquiry by email. You can also ask which appointment to choose, or ask about home visits or orthoses.</ContactCopy>
      </EnquirySheet>
      <ContactAside>
        <MessageList title="What to put in your message">
          <MessageItem step={1}>What the problem is and how long you’ve had it.</MessageItem>
          <MessageItem step={2}>The appointment type, if you know it.</MessageItem>
          <MessageItem step={3}>Your preferred practitioner, if you have one.</MessageItem>
          <MessageItem step={4}>The days and times you can make.</MessageItem>
          <MessageItem step={5}>A phone number if you’d prefer a call back.</MessageItem>
          <MessageItem step={6}>Your postcode for a home visit enquiry.</MessageItem>
        </MessageList>

        <ContactDetails hours="Clinic hours">
          <ContactHeading>Clinic details</ContactHeading>
        </ContactDetails>

        <div className="mt-8">
          <UrgentNote />
        </div>
      </ContactAside>
    </ContactLayout>
  </>;
}
