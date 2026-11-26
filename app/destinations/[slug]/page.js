import Link from "next/link";
import { notFound } from "next/navigation";
import DestinationArt from "@/components/DestinationArt";
import MonthBar from "@/components/MonthBar";
import TripForm from "@/components/TripForm";
import DestinationActions from "@/components/DestinationActions";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import { DESTINATIONS, HOLIDAYS, HOTEL_CITIES } from "@/lib/config";
import { bestMonths, BUDGET_LABEL } from "@/lib/helpers";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = DESTINATIONS.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: `${d.name} travel guide`, description: `${d.tagline} Best time, itinerary and trip help from Times Travel.` };
}

export default async function DestinationPage({ params }) {
  const { slug } = await params;
  const d = DESTINATIONS.find((x) => x.slug === slug);
  if (!d) notFound();
  const holidays = HOLIDAYS.filter((h) => h.dest === d.slug);
  const hotel = HOTEL_CITIES.find((h) => h.slug === d.slug);

  return (
    <>
      <section className="dhero">
        <div className="dhero-art"><DestinationArt dest={d} sizes="100vw" /></div>
        <div className="dhero-shade" />
        <div className="wrap dhero-text">
          <p className="dhero-crumb"><Link href="/destinations">Destinations</Link> / {d.region}</p>
          <h1>{d.name}</h1>
          <p className="lead">{d.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap dlayout">
          <div className="dmain">
            <dl className="dfacts">
              <div><dt>Best time</dt><dd>{bestMonths(d.months)}</dd></div>
              <div><dt>Trip length</dt><dd>{d.duration}</dd></div>
              <div><dt>Style</dt><dd>{BUDGET_LABEL[d.budget]}</dd></div>
              <div><dt>Country</dt><dd>{d.country}</dd></div>
            </dl>

            <p className="dblurb">{d.blurb}</p>

            <h2>Highlights</h2>
            <ul className="ticks ticks-lg">
              {d.highlights.map((h) => (
                <li key={h}><Icon name="check" size={18} /> {h}</li>
              ))}
            </ul>

            <h2>When to go</h2>
            <MonthBar scores={d.months} />
            <p className="legend">
              <span className="lg m3" /> Best <span className="lg m2" /> Good <span className="lg m1" /> Fair <span className="lg m0" /> Avoid
            </p>

            <h2>Sample itinerary</h2>
            <ol className="itin">
              {d.itinerary.map((x, i) => (
                <li key={i}>
                  <span className="itin-day">Day {i + 1}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ol>
            <p className="note">Itineraries are examples. We adjust days, hotels and activities to your plans.</p>

            {hotel && (
              <>
                <h2>Where to stay</h2>
                <ul className="ticks ticks-lg">
                  {hotel.areas.map((a) => (
                    <li key={a}><Icon name="bed" size={18} /> {a}</li>
                  ))}
                </ul>
              </>
            )}

            {holidays.length > 0 && (
              <>
                <h2>Holidays to {d.name}</h2>
                <DestinationActions holidays={holidays} destName={d.name} />
              </>
            )}
          </div>

          <aside className="dside">
            <div className="dside-card">
              <h2>Plan your {d.name} trip</h2>
              <TripForm type="holiday" variant="card" defaultTo={d.name} />
            </div>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
