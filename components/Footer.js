import Link from "next/link";
import { NAV, SITE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-brand">Times Travel</p>
          <p className="footer-text">{SITE.tagline}</p>
        </div>
        <div>
          <p className="footer-head">Explore</p>
          <ul className="footer-list">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-head">Reach us</p>
          <ul className="footer-list">
            <li><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></li>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li>{SITE.hours}</li>
            <li>{SITE.address}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Times Travel. All rights reserved.</span>
        <span>{SITE.domain}</span>
      </div>
    </footer>
  );
}
