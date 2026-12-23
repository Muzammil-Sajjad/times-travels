import PageHead from "@/components/PageHead";
import TripForm from "@/components/TripForm";
import HotelCities from "@/components/HotelCities";
import Icon from "@/components/Icon";
import { HOTEL_TYPES } from "@/lib/config";

export const metadata = {
  title: "Hotels",
  description: "Find city hotels, beach resorts and family suites with Times Travel, matched to your budget and neighborhood.",
};

export default function Hotels() {
  return (
    <>
      <PageHead icon="bed" title="Hotels" lead="Tell us the city, dates and budget. We find rooms in the neighborhood that suits your plans." />
      <section className="section section-first">
        <p className="usd-note wrap">All prices are shown in US dollars (USD). Quotes are free and you pay nothing until you confirm a booking.</p>
        <div className="wrap">
          <TripForm type="hotel" variant="card" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Stay types</p>
          <h2>Whatever kind of trip it is</h2>
          <div className="perks perks-4">
            {HOTEL_TYPES.map((h) => (
              <div key={h.title} className="perk">
                <Icon name={h.icon} size={26} />
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <p className="eyebrow">Where to stay</p>
          <h2>Popular cities and neighborhoods</h2>
          <p className="sub">Location shapes a trip more than star rating. Here is where we usually point people.</p>
          <HotelCities />
        </div>
      </section>
    </>
  );
}
