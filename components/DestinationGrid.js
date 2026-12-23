"use client";

import { useState } from "react";
import { DESTINATIONS, REGIONS } from "@/lib/config";
import DestinationCard from "./DestinationCard";

export default function DestinationGrid({ limit }) {
  const [region, setRegion] = useState("All");
  const list = DESTINATIONS.filter((d) => region === "All" || d.region === region).slice(0, limit || 99);
  return (
    <div>
      {!limit && (
        <div className="chips" role="group" aria-label="Filter by region">
          {REGIONS.map((r) => (
            <button key={r} type="button" className={`chip ${region === r ? "is-on" : ""}`} aria-pressed={region === r} onClick={() => setRegion(r)}>
              {r}
            </button>
          ))}
        </div>
      )}
      <div className={`dgrid ${limit ? "dgrid-scroll" : ""}`}>
        {list.map((d) => (
          <DestinationCard key={d.slug} dest={d} />
        ))}
      </div>
    </div>
  );
}
