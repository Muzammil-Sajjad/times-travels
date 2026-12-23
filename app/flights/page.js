import PageHead from "@/components/PageHead";
import TripForm from "@/components/TripForm";
import RouteList from "@/components/RouteList";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import { FLIGHT_PERKS } from "@/lib/config";

export const metadata = {
  title: "Air tickets",
  description: "Compare flights with Times Travel. One-way, return and multi-city air tickets with fare rules explained.",
};

export default function Flights() {
  return (
    <>
      <PageHead icon="plane" title="Air tickets" lead="Tell us the route and dates. We search the airlines and send you the best options." />
      <section className="section section-first">
        <p className="usd-note wrap">All prices are shown in US dollars (USD). Quotes are free and you pay nothing until you confirm a booking.</p>
        <div className="wrap">
          <TripForm type="flight" variant="card" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Popular routes</p>
          <h2>Common departures</h2>
          <p className="sub">Tap a route to request today&rsquo;s fares. Other routes work the same way.</p>
          <RouteList />
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <p className="eyebrow">Why book with us</p>
          <h2>Tickets with someone behind them</h2>
          <div className="perks">
            {FLIGHT_PERKS.map((p) => (
              <div key={p.title} className="perk">
                <Icon name="check" size={22} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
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
