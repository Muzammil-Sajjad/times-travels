import Link from "next/link";
import { DESTINATIONS, HISTORY } from "@/lib/config";
import Icon from "./Icon";

// The first thing visitors read. Static on purpose: no rotating words or entrance animation.
export default function HeroHeadline() {
  return (
    <div className="hero-copy">
      <p className="hero-eyebrow">Austin, Texas · Heritage since {HISTORY.heritage.year}</p>
      <h1>Air tickets, hotels and holidays, planned by people who know travel.</h1>
      <p className="lead">
        Tell us where and when. A real travel agent compares fares and stays, then sends you the best options.
        Free quotes, no obligation, and prices in US dollars.
      </p>
      <div className="hero-chips">
        <span className="hero-chips-label">Popular</span>
        {DESTINATIONS.slice(0, 5).map((d) => (
          <Link key={d.slug} href={`/destinations/${d.slug}`} className="hero-chip">
            <Icon name="pin" size={14} /> {d.name.split(" and ")[0]}
          </Link>
        ))}
      </div>
    </div>
  );
}
