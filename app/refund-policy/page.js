import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata = {
  title: "Refund Policy",
  description: "How changes, cancellations and refunds work for air tickets, hotels and holidays booked with Times Travels LLC.",
};

// Starting-point text for a US travel agency. Have a lawyer review it before relying on it.
export default function Refunds() {
  return (
    <LegalPage title="Refund Policy" lead="How cancellations, changes and refunds work.">
      <p>
        Most of what you buy through us is provided by airlines, hotels and tour operators, so refunds depend mainly on their rules. We tell you the rules for your fare or room before you pay, and we help you request any refund you are entitled to.
      </p>

      <h2>Air tickets</h2>
      <ul>
        <li>Refunds and changes follow the airline&apos;s fare rules. Some fares are non-refundable or only allow changes for a fee.</li>
        <li>Where US Department of Transportation rules apply, for example for flights cancelled or significantly changed by the airline, we follow them.</li>
        <li>When an airline approves a refund, we pass it on to you, usually to the original form of payment, once we receive it from the airline. Airline processing times vary.</li>
      </ul>

      <h2>Hotels</h2>
      <ul>
        <li>Each hotel sets its own cancellation deadline and charges. The deadline is shown on your quote and confirmation.</li>
        <li>Cancel before the deadline to receive the refund that rate allows. Non-refundable rates cannot be refunded.</li>
        <li>No-shows and late arrivals may be charged according to the hotel&apos;s terms.</li>
      </ul>

      <h2>Holiday packages</h2>
      <ul>
        <li>The cancellation schedule for your package is shown on your quote and confirmation. Deposits and payments already passed to suppliers may be non-refundable.</li>
        <li>If we cancel a package for reasons within our control, you receive a full refund of what you paid us for it.</li>
      </ul>

      <h2>Our service fees</h2>
      <p>
        Any service fee we charge is shown on your quote before you pay. Service fees are non-refundable once the booking is made, unless we agree otherwise in writing or the law requires a refund.
      </p>

      <h2>How to request a change or refund</h2>
      <ol>
        <li>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your booking reference and what you need.</li>
        <li>We check the fare rules or supplier terms and tell you what is possible and what it will cost.</li>
        <li>If you approve, we submit the request and keep you updated until it is complete.</li>
      </ol>

      <h2>Payment disputes</h2>
      <p>Please contact us first if you have a problem with a charge. We will work to fix it quickly.</p>
    </LegalPage>
  );
}
