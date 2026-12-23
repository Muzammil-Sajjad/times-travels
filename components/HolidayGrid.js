"use client";

import { useState } from "react";
import { HOLIDAYS, HOLIDAY_TYPES, DESTINATIONS } from "@/lib/config";
import DestinationArt from "./DestinationArt";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";
import { formatUSD } from "@/lib/helpers";

export default function HolidayGrid({ limit, showFilters = true }) {
  const [type, setType] = useState("All");
  const { openRequest } = useRequest();
  const list = HOLIDAYS.filter((h) => type === "All" || h.type === type).slice(0, limit || 99);

  return (
    <div>
      {showFilters && (
        <div className="chips" role="group" aria-label="Filter by holiday type">
          {HOLIDAY_TYPES.map((t) => (
            <button key={t} type="button" className={`chip ${type === t ? "is-on" : ""}`} aria-pressed={type === t} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
      )}
      <div className={`hgrid ${limit ? "hgrid-scroll" : ""}`}>
        {list.map((h) => {
          const dest = DESTINATIONS.find((d) => d.slug === h.dest);
          return (
            <article key={h.name} className="hcard">
              <div className="hcard-img">
                <DestinationArt dest={dest} />
                <span className="badge">{h.badge}</span>
              </div>
              <div className="hcard-body">
                <p className="hcard-meta">{dest.name} · {h.days}</p>
                <h3>{h.name}</h3>
                <ul className="ticks">
                  {h.includes.map((i) => (
                    <li key={i}><Icon name="check" size={16} /> {i}</li>
                  ))}
                </ul>
                {h.price ? (
                  <p className="hcard-price">From <strong>{formatUSD(h.price)}</strong> <span>per person, USD</span></p>
                ) : null}
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => openRequest({ title: `I am interested in the "${h.name}" holiday`, lines: [`Destination: ${dest.name}`, `Length: ${h.days}`, ...(h.price ? [`Listed price: from ${formatUSD(h.price)} per person (USD)`] : [])] })}
                >
                  {h.price ? "Get a quote" : "Request price"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
