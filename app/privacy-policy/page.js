import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata = {
  title: "Privacy Policy",
  description: "How Times Travels LLC collects, uses and protects your personal information.",
};

// Starting-point text for a US travel agency. Have a lawyer review it before relying on it.
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" lead={`How ${SITE.legalName} handles your personal information.`}>
      <p>
        This policy explains what information {SITE.legalName} (&quot;we&quot;, &quot;us&quot;) collects through {SITE.domain}, how we use it and the choices you have.
        We are a travel agency based in Austin, Texas, and we sell air tickets, hotels and holidays.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you give us:</strong> your name, email address, phone number and trip details (cities, dates, number of travelers, preferences) when you ask for a quote or contact us.</li>
        <li><strong>Booking information:</strong> if you book with us, traveler names as shown on passports, dates of birth, passport or other travel document details, and payment details needed to complete the booking.</li>
        <li><strong>Technical information:</strong> basic data your browser sends to any website, such as IP address, device type and pages visited, which our hosting provider may log for security and reliability.</li>
      </ul>

      <h2>How the quote forms work</h2>
      <p>
        The forms on this website do not store your details on our servers. When you submit a form, we prepare a message with your details and you choose how to send it: through WhatsApp, by email, or by copying it. The message then travels through the service you chose (for example WhatsApp or your email provider), which handles it under its own privacy policy.
        If you contact us by phone, email or WhatsApp directly, we receive the information you send.
      </p>

      <h2>Country detection</h2>
      <p>
        To make the forms easier to use (for example, suggesting nearby airports and the right phone number format), the website estimates your country from your device settings, such as your time zone and browser language. This happens in your browser. It is not sent to us, and we do not store it.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To prepare quotes and answer your questions.</li>
        <li>To make, change or cancel bookings with airlines, hotels and other travel suppliers.</li>
        <li>To take payments, issue tickets and send confirmations and travel updates.</li>
        <li>To keep records required for tax, accounting and legal purposes.</li>
        <li>To prevent fraud and keep the website secure.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We share only what is needed to complete your booking with the airlines, hotels, tour operators, ticketing systems and payment processors involved. Those companies use your information under their own policies.
        We may also share information with professional advisers, or when the law requires it.
        We do not sell your personal information.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        This website does not use advertising cookies. If we add analytics or other tools in the future, we will update this policy and, where required, ask for your consent.
      </p>

      <h2>How long we keep information</h2>
      <p>
        We keep quote requests only as long as needed to respond and follow up. Booking records are kept for as long as tax, accounting and legal rules require, then deleted or anonymized.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable safeguards to protect your information. No website or message service is completely secure, so please do not send full payment card numbers by email or chat. We will tell you the secure way to pay when you book.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask us to tell you what personal information we hold about you, correct it, or delete it. Depending on where you live (for example, California or Texas), you may have additional rights under state privacy laws, including the right to opt out of the sale or sharing of personal information (we do not sell or share it).
        To make a request, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We may need to confirm your identity first.
      </p>

      <h2>Children</h2>
      <p>This website is for adults. We do not knowingly collect information from children under 13. Travel details for children are collected only from a parent or guardian when booking a trip.</p>

      <h2>Visitors outside the United States</h2>
      <p>We are based in the United States. If you contact us from another country, your information will be processed in the United States and by suppliers in other countries as needed to arrange your trip.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>
    </LegalPage>
  );
}
