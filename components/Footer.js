import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE, ADDRESS, COMPANY, SOCIAL } from "@/lib/config";
import { waLink, GENERAL } from "@/lib/whatsapp";



const Icon = ({ name }) => {
  const common = {
    viewBox: "0 0 24 24",
    width: 20,
    height: 20,
    "aria-hidden": true,
    focusable: "false",
  };

  const paths = {
    whatsapp: <><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4 0 .7.5.9 1.2 1.6 2.1 2.1.3.2.5.2.7 0l.7-.8c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.6-1.1-.2-2.5-.9-3.8-2.1-1.1-1-2-2.3-2.2-3.3-.2-.9.1-1.8.6-2.5Z" fill="currentColor"/></>,
    phone: <path d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.4.6 3.7.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 3.8c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.7.1.4 0 .8-.3 1.1l-2.2 2.2Z" fill="currentColor"/>,
    arrow: <><path d="M4 12h15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="m13 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor"/><path d="m4 7 8 6 8-6" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"/></>,
    facebook: <path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.600C11.800 3 10.500 4.500 10.500 6.800v1.700H8V11.500h2.500V21H14v-9.500h2.600L17 8.500Z" fill="currentColor"/>,
    instagram: <><rect x="3.500" y="3.500" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.800"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.800"/><circle cx="17.200" cy="6.800" r="1.100" fill="currentColor"/></>,
    x: <path d="M4 4l16 16M20 4L4 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>,
    linkedin: <><path d="M5 9.500h3V20H5zM6.500 4.500a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600ZM11 9.500h2.900v1.500c.5-.9 1.600-1.700 3.200-1.700 3 0 3.900 1.900 3.900 4.700V20h-3v-5.400c0-1.400-.3-2.600-1.800-2.600-1.600 0-2.200 1.100-2.200 2.700V20h-3Z" fill="currentColor"/></>,
    youtube: <><rect x="3" y="6" width="18" height="12" rx="4" fill="none" stroke="currentColor" strokeWidth="1.800"/><path d="M10.500 9.500v5l4.500-2.500Z" fill="currentColor"/></>,
    tiktok: <path d="M14 3v11.200a3.200 3.200 0 1 1-3.200-3.200M14 3c.4 2.400 1.900 3.900 4.500 4.100" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round"/>,
    pin: <><path d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z" fill="currentColor"/><circle cx="12" cy="9" r="2.5" fill="#fff"/></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
};

const SOCIAL_LABELS = { facebook: "Facebook", instagram: "Instagram", x: "X", linkedin: "LinkedIn", youtube: "YouTube", tiktok: "TikTok" };
const socials = Object.entries(SOCIAL).filter(([, url]) => url);

const registration = [
  COMPANY.registrationNumber && `${COMPANY.registrationAuthority ? COMPANY.registrationAuthority + " " : ""}file no. ${COMPANY.registrationNumber}`,
  ...COMPANY.sellerOfTravel.filter((r) => r.number).map((r) => `${r.state} Seller of Travel no. ${r.number}`),
  ...COMPANY.accreditations.filter((a) => a.number).map((a) => `${a.name} no. ${a.number}`),
].filter(Boolean);

const Footer = () => {
  return (
    <footer className="tt-footer">
      <div className="tt-footer-inner">
        <section className="tt-footer-cta" aria-labelledby="tt-footer-title">
          <p className="tt-footer-eyebrow">Ready when you are</p>
          <h2 id="tt-footer-title">Tell us where you want to go. We'll<br className="tt-desktop-break" /> handle the rest.</h2>
          <div className="tt-footer-actions">
            <a className="tt-footer-button tt-footer-button-outline" href={waLink(GENERAL)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" /> Chat with us
            </a>
            {SITE.phoneTel && (
              <a className="tt-footer-button tt-footer-button-outline" href={`tel:${SITE.phoneTel}`}>
                <Icon name="phone" /> {SITE.phoneDisplay}
              </a>
            )}
            <a className="tt-footer-button tt-footer-button-light" href="/contact">
              Get a free quote <Icon name="arrow" />
            </a>
          </div>
        </section>

        <div className="tt-footer-divider" />

        <div className="tt-footer-main">
          <div className="tt-footer-about">
            {/* <a className="tt-footer-logo" href="/" aria-label="TimesTravel home">
              <span className="tt-footer-logo-name">Times Travel</span>
              <span className="tt-footer-logo-tag"><i /> MOVE WITH TIMES</span>
            </a> */}
            <Link href="/" className="tt-footer-logo" aria-label="Times Travels home">
  <Image
    src="/logo-bg.png"
    alt="Times Travels logo"
    width={75}
    height={75}
    priority
    className="tt-footer-logo-image"
  />

  <span className="tt-footer-logo-text">
    <strong>Times Travels</strong>
    <small>Austin, Texas</small>
  </span>
</Link>
            <p className="tt-footer-description">
              Air tickets, hotels and holidays from Austin, Texas, with prices in US dollars. Times Travels LLC carries forward the Times Travel name, founded in London in 1985.
            </p>
            {socials.length > 0 && (
              <div className="tt-footer-socials" aria-label="Social media">
                {socials.map(([key, url]) => (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={SOCIAL_LABELS[key]}>
                    <Icon name={key} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav className="tt-footer-column" aria-label="Flights">
            <h3>Flights</h3>
            <ul>
              <li><a href="/flights">Flights to Pakistan</a></li>
              <li><a href="/flights">Flights to India</a></li>
              <li><a href="/flights">Flights to Saudi Arabia</a></li>
              <li><a href="/flights">Flights to Thailand</a></li>
            </ul>
          </nav>

          <nav className="tt-footer-column" aria-label="Holidays">
            <h3>Holidays</h3>
            <ul>
              <li><a href="/holidays">Dubai Holidays</a></li>
              <li><a href="/holidays">Maldives Holidays</a></li>
              <li><a href="/holidays">Egypt Holidays</a></li>
              <li><a href="/holidays">All Inclusive Holidays</a></li>
            </ul>
          </nav>

          <nav className="tt-footer-column" aria-label="Company">
            <h3>Company</h3>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/hotels">Hotels</a></li>
              {/* <li><a href="/contact">E-Payment</a></li> */}
              <li><a href="/contact">Umrah Packages</a></li>
            </ul>
          </nav>

          <section className="tt-footer-contact" aria-labelledby="tt-contact-heading">
            <h3 id="tt-contact-heading">Contact us</h3>
            {SITE.phoneTel && (
              <a className="tt-contact-row" href={`tel:${SITE.phoneTel}`}>
                <span className="tt-contact-icon"><Icon name="phone" /></span>
                <span><small>Phone</small><strong>{SITE.phoneDisplay}</strong></span>
              </a>
            )}
            <a className="tt-contact-row" href={`mailto:${SITE.email}`}>
              <span className="tt-contact-icon"><Icon name="mail" /></span>
              <span><small>Email</small><strong>{SITE.email}</strong></span>
            </a>
            <div className="tt-contact-row">
              <span className="tt-contact-icon"><Icon name="pin" /></span>
              <span>
                <small>USA company address</small>
                <strong>
                  {SITE.legalName}<br />
                  {ADDRESS.line1}<br />
                  {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}, {ADDRESS.country}
                </strong>
              </span>
            </div>
          </section>
        </div>

        <div className="tt-footer-divider" />

        <div className="tt-footer-legal">
          <nav aria-label="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <span aria-hidden="true">|</span>
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
            <span aria-hidden="true">|</span>
            <a href="/refund-policy">Refund Policy</a>
          </nav>
          <p>© 2026 {SITE.legalName}. All rights reserved.</p>
          {registration.length > 0 && <p className="tt-footer-reg">{registration.join(" · ")}</p>}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
