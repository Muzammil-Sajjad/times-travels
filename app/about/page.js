import Image from "next/image";
import PageHead from "@/components/PageHead";
import CtaBand from "@/components/CtaBand";
import Stats from "@/components/Stats";
import { SITE } from "@/lib/config";

export const metadata = {
  title: "About",
  description: "Times Travels has arranged air tickets, hotels and holidays since 1985.",
};

export default function About() {
  return (
    <>
      <PageHead icon="compass" title="About Times Travels" lead={`Booking trips since ${SITE.est}.`} />
      <section className="section section-first">
        <div className="wrap split split-top">
          <div className="prose">
            <h2>Travel booked by people you can reach</h2>
            <p>
              Times Travels opened in {SITE.est} to help families book flights and plan trips with someone they could speak to.
              That is still how we work. You tell us what you need, we check the options, and we explain the price and the rules before you pay.
            </p>
            <p>
              We focus on three things: air tickets, hotels and holidays. Doing a few things well means we know the airlines, the hotels and the destinations we recommend.
            </p>
            {/* <p>
              Replace this text with your own story: who started the agency, which communities you serve and any memberships or accreditations you hold.
            </p> */}
          </div>
          <Image src="/icon.png" alt="Times Travel logo, an eagle above a globe" width={420} height={420} className="about-logo" />
        </div>
      </section>
      <section className="stats-band">
        <div className="wrap"><Stats /></div>
      </section>
      <CtaBand />
    </>
  );
}
