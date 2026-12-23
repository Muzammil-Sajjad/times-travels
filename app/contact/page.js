import PageHead from "@/components/PageHead";
import TripForm from "@/components/TripForm";
import Icon from "@/components/Icon";
import { SITE, ADDRESS } from "@/lib/config";
import { waLink, GENERAL } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact",
  description: "Contact Times Travels LLC in Austin, Texas by phone, WhatsApp or email for air tickets, hotels and holidays.",
};

export default function Contact() {
  return (
    <>
      <PageHead icon="chat" title="Contact us" lead="Call, message or send us your plans. We reply with options." />
      <section className="section section-first">
        <div className="wrap split split-top">
          <ul className="contact-cards">
            {SITE.phoneTel && (
              <li>
                <a href={`tel:${SITE.phoneTel}`}>
                  <Icon name="phone" size={24} />
                  <span><strong>Call</strong>{SITE.phoneDisplay}</span>
                </a>
              </li>
            )}
            <li>
              <a href={waLink(GENERAL)} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" size={24} />
                <span><strong>Chat</strong>Message us on WhatsApp</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>
                <Icon name="mail" size={24} />
                <span><strong>Email</strong>{SITE.email}</span>
              </a>
            </li>
            <li>
              <div>
                <Icon name="compass" size={24} />
                <span><strong>USA company address</strong>{SITE.legalName}<br />{ADDRESS.line1}<br />{ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}, {ADDRESS.country}<br />{SITE.hours}</span>
              </div>
            </li>
          </ul>
          <div>
            <h2>Send a message</h2>
            <TripForm type="general" variant="card" />
          </div>
        </div>
      </section>
    </>
  );
}
