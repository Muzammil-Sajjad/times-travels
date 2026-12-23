import Link from "next/link";
import HeroScene from "@/components/HeroScene";
import SearchWidget from "@/components/SearchWidget";
import DestinationGrid from "@/components/DestinationGrid";
import HolidayGrid from "@/components/HolidayGrid";
import TripFinder from "@/components/TripFinder";
import Stats from "@/components/Stats";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { SERVICES, STEPS, HOTEL_TYPES, SITE } from "@/lib/config";
import AirlineLogoSlider from "@/components/AirlineLogoSlider";
import HeroHeadline from "@/components/HeroHeadline";

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroScene />
        <div className="wrap hero-content">
          <HeroHeadline />
        </div>
        <div className="wrap hero-search">
          <SearchWidget />
        </div>
        <a href="#after-hero" className="scroll-cue" aria-label="Scroll to explore">
          <span>Explore</span>
          <Icon name="chevron" size={20} />
        </a>
      </section>

      <div id="after-hero" />
      <AirlineLogoSlider />

      <section className="section section-first">
        <div className="wrap">
          <p className="eyebrow">What we do</p>
          <h2>Three things, done properly</h2>
          <div className="services">
            {SERVICES.map((s) => (
              <Link key={s.key} href={s.href} className={`service service-${s.key}`}>
                <span className="service-icon"><Icon name={s.icon} size={28} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="ticks">
                  {s.points.map((p) => (
                    <li key={p}><Icon name="check" size={16} /> {p}</li>
                  ))}
                </ul>
                <span className="service-link">Explore {s.title.toLowerCase()} <Icon name="arrow" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="wrap"><Stats /></div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Destinations</p>
              <h2>Where to next?</h2>
            </div>
            <Link href="/destinations" className="text-link">All destinations</Link>
          </div>
          <DestinationGrid limit={6} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <p className="eyebrow">Not sure yet?</p>
          <h2>Find a trip that fits</h2>
          <p className="sub">Answer two quick questions and we suggest destinations to start from.</p>
          <TripFinder />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Holidays</p>
              <h2>Ready-made trips</h2>
            </div>
            <Link href="/holidays" className="text-link">All holidays</Link>
          </div>
          <HolidayGrid limit={4} showFilters={false} />
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap split">
          <div>
            <p className="eyebrow eyebrow-light">Hotels</p>
            <h2>The right room in the right neighborhood</h2>
            <p>
              A good hotel is as much about location as stars. We tell you which area suits your plans, then find rooms that fit your budget.
            </p>
            <Link href="/hotels" className="btn btn-light btn-lg">Find a hotel <Icon name="arrow" size={18} /></Link>
          </div>
          <ul className="htypes">
            {HOTEL_TYPES.map((h) => (
              <li key={h.title}>
                <Icon name={h.icon} size={26} />
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <h2>From first message to boarding</h2>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="step-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <p className="eyebrow">Reviews</p>
          <h2>What customers say</h2>
           {/* <h2>
          Making Every Journey Worth
          <span> Remembering</span>
        </h2> */}

        <p>
          Real words from travellers who booked their
          flights and holidays with us.
        </p>

        <div className="tt-rating-summary">
          <span className="tt-summary-stars">★★★★★</span>
          <strong>4.8 out of 5</strong>
          <span>from 1,200+ reviews</span>
        </div>

        {/* <div className="tt-trust-info">
          <span>🛡 Reviews from verified bookings only</span>
          <span>✦ IATA & ATOL protected</span>
        </div> */}
          <Reviews />
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2>Questions people ask</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
