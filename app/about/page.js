import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import CompanyDetails from "@/components/CompanyDetails";
import Icon from "@/components/Icon";
import { HISTORY, SITE } from "@/lib/config";

export const metadata = {
  title: "About",
  description: "The story of Times Travel, founded in London in 1985, and Times Travels LLC, a new US company based in Austin, Texas.",
};

export default function About() {
  const { heritage, llc, relationship } = HISTORY;
  return (
    <>
      <PageHead icon="compass" title="About us" lead="Two chapters under one name: where Times Travel began, and who you book with today." />

      <section className="section section-first">
        <div className="wrap">
          <div className="chapters">
            <article className="chapter chapter-heritage">
              <p className="chapter-tag">Our heritage</p>
              <p className="chapter-year">{heritage.year}</p>
              <h2>{heritage.name}</h2>
              <p className="chapter-place"><Icon name="pin" size={16} /> {heritage.place}</p>
              <p>{heritage.summary}</p>
              {heritage.points.length > 0 && (
                <ul className="ticks">
                  {heritage.points.map((p) => <li key={p}><Icon name="check" size={16} /> {p}</li>)}
                </ul>
              )}
              <p className="chapter-note">History only. The London agency is not the company that sells on this website.</p>
            </article>

            <article className="chapter chapter-llc">
              <p className="chapter-tag">Who you book with today</p>
              <p className="chapter-year">{llc.year}</p>
              <h2>{llc.name}</h2>
              <p className="chapter-place"><Icon name="pin" size={16} /> {llc.place}</p>
              <p>{llc.summary}</p>
              <ul className="ticks">
                {llc.points.map((p) => <li key={p}><Icon name="check" size={16} /> {p}</li>)}
              </ul>
              <p className="chapter-note">Newly established. Every booking on this website is a contract with {llc.name}.</p>
            </article>
          </div>

          <p className="chapter-relationship">{relationship}</p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <p className="eyebrow">Timeline</p>
          <h2>From London to Austin</h2>
          <ol className="timeline">
            <li className="tl-heritage">
              <span className="tl-year">{heritage.year}</span>
              <div>
                <h3>Times Travel opens in London</h3>
                <p>{heritage.summary}</p>
              </div>
            </li>
            <li className="tl-llc">
              <span className="tl-year">{llc.year}</span>
              <div>
                <h3>Times Travels LLC is established in Austin, Texas</h3>
                <p>A new US company, with a US address, US-dollar pricing and its own terms of service.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-top">
          <div>
            <p className="eyebrow">Company details</p>
            <h2>{SITE.legalName}</h2>
            <CompanyDetails />
            <p className="note">
              Read our <Link href="/terms-and-conditions" className="text-link">Terms &amp; Conditions</Link>,{" "}
              <Link href="/privacy-policy" className="text-link">Privacy Policy</Link> and{" "}
              <Link href="/refund-policy" className="text-link">Refund Policy</Link>.
            </p>
          </div>
          <Image src="/logo.jpg" alt="Times Travels logo, an eagle above a globe" width={420} height={420} className="about-logo" />
        </div>
      </section>
    </>
  );
}
