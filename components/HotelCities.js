"use client";

import { HOTEL_CITIES, DESTINATIONS } from "@/lib/config";
import DestinationArt from "./DestinationArt";
import { useRequest } from "./RequestProvider";

export default function HotelCities() {
  const { openRequest } = useRequest();
  return (
    <div className="hcities">
      {HOTEL_CITIES.map((c) => {
        const dest = { ...(DESTINATIONS.find((d) => d.slug === c.slug) || {}), slug: c.slug, art: c.art, name: c.name };
        return (
          <article key={c.slug} className="hcity">
            <div className="hcity-img"><DestinationArt dest={dest} /></div>
            <div className="hcity-body">
              <h3>{c.name}</h3>
              <p className="hcity-stars">{c.stars}</p>
              <ul>
                {c.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => openRequest({ title: `I would like a hotel quote for ${c.name}`, lines: [`City: ${c.name}`] })}
              >
                Find hotels in {c.name}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
