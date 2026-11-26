import PageHead from "@/components/PageHead";
import DestinationGrid from "@/components/DestinationGrid";
import TripFinder from "@/components/TripFinder";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Destinations",
  description: "Travel guides with the best months to visit, sample itineraries and trip ideas from Times Travel.",
};

export default function Destinations() {
  return (
    <>
      <PageHead icon="compass" title="Destinations" lead="Guides with the best months to go, sample itineraries and what to see." />
      <section className="section section-first">
        <div className="wrap"><DestinationGrid /></div>
      </section>
      <section className="section section-tint">
        <div className="wrap">
          <h2>Can&rsquo;t choose?</h2>
          <TripFinder />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
