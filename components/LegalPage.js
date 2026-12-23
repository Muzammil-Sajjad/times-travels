import PageHead from "./PageHead";
import { LEGAL_UPDATED, SITE, ADDRESS } from "@/lib/config";

export default function LegalPage({ title, lead, children }) {
  return (
    <>
      <PageHead icon="doc" title={title} lead={lead} />
      <section className="section section-first">
        <div className="wrap legal">
          <p className="legal-meta">Last updated: {LEGAL_UPDATED}</p>
          {children}
          <h2>Contact us</h2>
          <p>
            {SITE.legalName}<br />
            {ADDRESS.line1}, {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}, {ADDRESS.country}<br />
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
