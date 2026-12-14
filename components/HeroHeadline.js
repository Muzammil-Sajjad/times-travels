"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DESTINATIONS, SITE } from "@/lib/config";
import Icon from "./Icon";

// Short names only, so the headline never wraps onto a third line.
const WORDS = DESTINATIONS.map((d) => d.name.split(" and ")[0]).filter((n) => n.length <= 12);

// The first thing visitors read: headline with a rotating destination, quick links and trust points.
export default function HeroHeadline() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="hero-copy">
      <p className="hero-eyebrow"><span className="pulse" /> Trusted travel agency since {SITE.est}</p>
      <h1>
        Air tickets, hotels and holidays to{" "}
        <span className="rot" aria-hidden="true"><span key={i} className="rot-word">{WORDS[i]}</span></span>
        <span className="sr-only"> anywhere you want to go</span>
      </h1>
      <p className="lead">
        Tell us where and when. A real travel agent compares fares and stays, then sends you the best options. Free quotes, no obligation.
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
