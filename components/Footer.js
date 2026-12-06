import React from "react";
import Link from "next/link";
import Image from "next/image";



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
    pin: <><path d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z" fill="currentColor"/><circle cx="12" cy="9" r="2.5" fill="#fff"/></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
};

const Footer = () => {
  return (
    <footer className="tt-footer">
      <div className="tt-footer-inner">
        <section className="tt-footer-cta" aria-labelledby="tt-footer-title">
          <p className="tt-footer-eyebrow">Ready when you are</p>
          <h2 id="tt-footer-title">Tell us where you want to go. We'll<br className="tt-desktop-break" /> handle the rest.</h2>
          <div className="tt-footer-actions">
            <a className="tt-footer-button tt-footer-button-outline" href="https://wa.me/923264055261" target="_blank" rel="noreferrer">
              <Icon name="whatsapp" /> WhatsApp us
            </a>
            <a className="tt-footer-button tt-footer-button-outline" href="tel:+923264055261">
              <Icon name="phone" /> +92 326 4055261
            </a>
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
    <small>Since 1985</small>
  </span>
</Link>
            <p className="tt-footer-description">
              Flights, holidays and Umrah packages from the UK, planned by people who have been booking travel since 1985.
            </p>
            <div className="tt-footer-socials" aria-label="Social media">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="X">𝕏</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="Instagram"><span className="tt-instagram-mark" /></a>
            </div>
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
              <li><a href="/hotels">Hotels</a></li>
              {/* <li><a href="/contact">E-Payment</a></li> */}
              <li><a href="/contact">Umrah Packages</a></li>
            </ul>
          </nav>

          <section className="tt-footer-contact" aria-labelledby="tt-contact-heading">
            <h3 id="tt-contact-heading">Contact us</h3>
            <a className="tt-contact-row" href="tel:+923264055261">
              <span className="tt-contact-icon"><Icon name="phone" /></span>
              <span><small>Phone</small><strong>+92 326 4055261</strong></span>
            </a>
            <a className="tt-contact-row" href="mailto:info@timestravels.com">
              <span className="tt-contact-icon"><Icon name="mail" /></span>
              <span><small>Email</small><strong>info@timestravels.com</strong></span>
            </a>
            <div className="tt-contact-row">
              <span className="tt-contact-icon"><Icon name="pin" /></span>
              <span><small>Office</small><strong>Times Travels LLC 5900 BALCONES DR STE 100 AUSTIN TEXAS 78731-4298 USA</strong></span>
            </div>
          </section>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
