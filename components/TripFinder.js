"use client";

import { useState } from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/lib/config";
import { bestMonths, BUDGET_LABEL } from "@/lib/helpers";
import { useRequest } from "./RequestProvider";
import DestinationArt from "./DestinationArt";

const VIBES = [
  { key: "beach", label: "Beach and relaxing" },
  { key: "city", label: "City and food" },
  { key: "adventure", label: "Mountains and adventure" },
  { key: "culture", label: "History and culture" },
  { key: "romantic", label: "Romantic" },
  { key: "family", label: "Family friendly" },
];
const BUDGETS = [
  { key: 1, label: "Value" },
  { key: 2, label: "Comfort" },
  { key: 3, label: "Premium" },
];

export default function TripFinder() {
  const [vibe, setVibe] = useState(null);
  const [budget, setBudget] = useState(null);
  const { openRequest } = useRequest();

  const results =
    vibe && budget
      ? DESTINATIONS.map((d) => ({
          d,
          score: (d.vibes.includes(vibe) ? 10 : 0) - Math.abs(d.budget - budget) * 3,
        }))
          .sort((a, b) => b.score - a.score)
          .slice(0, 3)
          .map((r) => r.d)
      : [];

  return (
    <div className="finder">
      <div className="finder-q">
        <p className="finder-label">1. What kind of trip?</p>
        <div className="chips" role="group" aria-label="Trip style">
          {VIBES.map((v) => (
            <button key={v.key} type="button" className={`chip ${vibe === v.key ? "is-on" : ""}`} aria-pressed={vibe === v.key} onClick={() => setVibe(v.key)}>
              {v.label}
            </button>
          ))}
        </div>
      </div>
      <div className="finder-q">
        <p className="finder-label">2. What is your budget style?</p>
        <div className="chips" role="group" aria-label="Budget">
          {BUDGETS.map((b) => (
            <button key={b.key} type="button" className={`chip ${budget === b.key ? "is-on" : ""}`} aria-pressed={budget === b.key} onClick={() => setBudget(b.key)}>
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="finder-out" aria-live="polite">
        {results.length === 0 ? (
          <p className="finder-hint">Pick a style and a budget to see matching destinations.</p>
        ) : (
          <div className="finder-results">
            {results.map((d) => (
              <div key={d.slug} className="fresult">
                <div className="fresult-img"><DestinationArt dest={d} /></div>
                <div>
                  <h3>{d.name}</h3>
                  <p>{d.tagline}</p>
                  <p className="fresult-meta">Best: {bestMonths(d.months)} · {BUDGET_LABEL[d.budget]} · {d.duration}</p>
                  <div className="fresult-actions">
                    <Link href={`/destinations/${d.slug}`} className="text-link">See the guide</Link>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => openRequest({ title: `I would like a holiday quote for ${d.name}`, lines: [`Destination: ${d.name}`, `Style: ${vibe}`, `Budget: ${BUDGET_LABEL[budget]}`] })}
                    >
                      Get a quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
