import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/config";

export const metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply to bookings and use of the Times Travels LLC website.",
};

// Starting-point text for a US travel agency. Have a lawyer review it before relying on it.
export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" lead="Please read these terms before you book or use this website.">
      <p>
        These terms apply to {SITE.domain} and to bookings arranged by {SITE.legalName}, a limited liability company based in Austin, Texas (&quot;Times Travels&quot;, &quot;we&quot;, &quot;us&quot;).
        By using this website or booking with us, you agree to them.
      </p>

      <h2>Who you are booking with</h2>
      <p>
        Every booking made through this website is a contract with {SITE.legalName}. The Times Travel agency founded in London in 1985 is a separate business and is not a party to your booking.
      </p>

      <h2>Our role</h2>
      <p>
        We act as a travel agent. We arrange air tickets, hotel stays and holiday packages provided by airlines, hotels, tour operators and other suppliers. Those suppliers are responsible for providing the services, and their own terms, fare rules and conditions apply to your travel. We will tell you the key conditions before you pay.
      </p>

      <h2>Quotes and prices</h2>
      <ul>
        <li>All prices are in US dollars (USD) unless we state otherwise.</li>
        <li>A quote is not a booking. Fares, room rates and availability can change until your booking is confirmed and, for flights, ticketed.</li>
        <li>Quotes show taxes, fees and any service fee of ours that apply at the time. We tell you about any extra charges before you pay.</li>
        <li>Prices shown as &quot;from&quot; are starting prices and depend on dates, availability and the number of travelers.</li>
      </ul>

      <h2>Booking and payment</h2>
      <p>
        A booking is confirmed when we receive payment (or the agreed deposit) and send you written confirmation. We may cancel and refund a booking if a price was shown or quoted in error, or if a supplier cannot honor it. Airlines and suppliers may set deadlines for payment and ticketing, and we will tell you about them.
      </p>

      <h2>Traveler details and documents</h2>
      <p>
        Names on tickets must match the traveler&apos;s passport or other travel document exactly. You are responsible for giving us correct details and for having valid passports, visas, entry permits, health documents and any other documents your trip requires. We may help with information, but entry rules are set by governments and can change, and we are not responsible if you are refused travel because of missing or invalid documents.
      </p>

      <h2>Changes and cancellations</h2>
      <p>
        Changes and cancellations are governed by the fare rules or supplier terms that apply to your booking, and suppliers may charge fees. We may also charge a service fee for handling a change or cancellation, which we will tell you about first. See our <a href="/refund-policy">Refund Policy</a> for details.
      </p>

      <h2>Travel insurance</h2>
      <p>We strongly recommend travel insurance that covers cancellation, medical costs and baggage. Insurance is your responsibility unless we have arranged it with you in writing.</p>

      <h2>Schedule changes and events outside our control</h2>
      <p>
        Airlines and suppliers can change schedules, routes and services. Events outside our control, such as severe weather, strikes, government action, public health measures or security events, can disrupt travel. In those cases, your rights are set by the supplier&apos;s terms and by applicable law, and we will help you with the options available.
      </p>

      <h2>Our responsibility</h2>
      <p>
        We take care in arranging your travel. We are not responsible for the acts or omissions of airlines, hotels and other suppliers, or for loss, injury or delay caused by them, except where the law says otherwise. To the extent the law allows, our total liability to you for a booking is limited to the amount you paid us for that booking. Nothing in these terms limits any right you have under US federal or state consumer law that cannot be limited.
      </p>

      <h2>Using this website</h2>
      <p>
        The content on this website, including text, images and logos, belongs to us or our licensors. You may use it to plan and book travel with us, but you may not copy it or use it commercially without our written permission. Destination guides and sample itineraries are for general information and are not offers.
      </p>

      <h2>Complaints</h2>
      <p>If something goes wrong, contact us as soon as possible, and during your trip if you can, so we have a chance to fix it. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with your booking details.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Texas and applicable US federal law. Courts located in Travis County, Texas will handle any dispute, unless the law gives you the right to bring a claim elsewhere.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms. The version in force when you book is the one that applies to your booking.</p>
    </LegalPage>
  );
}
