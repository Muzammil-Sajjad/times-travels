import PageHead from "@/components/PageHead";
import HolidayGrid from "@/components/HolidayGrid";
import TripFinder from "@/components/TripFinder";
import TripForm from "@/components/TripForm";

export const metadata = {
  title: "Holidays",
  description: "Holiday packages with flights, hotels and transfers from Times Travel. Beach, city, family and adventure trips.",
};

export default function Holidays() {
  return (
    <>
      <PageHead icon="palm" title="Holidays" lead="Flights, hotel and transfers booked together. Pick a ready-made trip or ask us to build one." />
      <section className="section section-first">
        <p className="usd-note wrap">All prices are shown in US dollars (USD). Quotes are free and you pay nothing until you confirm a booking.</p>
        <div className="wrap">
          <HolidayGrid />
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <p className="eyebrow">Not sure yet?</p>
          <h2>Find a trip that fits</h2>
          <TripFinder />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Custom trips</p>
          <h2>Want something different?</h2>
          <p className="sub">Tell us where, when and how you like to travel. We build the holiday around you.</p>
          <TripForm type="holiday" variant="card" />
        </div>
      </section>
    </>
  );
}
