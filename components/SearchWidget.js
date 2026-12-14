"use client";

import { useState } from "react";
import TripPanel from "./TripPanels";
import Icon from "./Icon";

const TABS = [
  { key: "flight", label: "Flights", icon: "plane" },
  { key: "holiday", label: "Holidays", icon: "palm" },
  { key: "hotel", label: "Hotels", icon: "bed" },
];

// The glass search box that sits on the hero.
export default function SearchWidget() {
  const [tab, setTab] = useState("flight");
  return (
    <div className="gs" id="search">
      <div className="gs-tabs" role="tablist" aria-label="What do you need?">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`gs-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls="gs-panel"
            className={`gs-tab ${tab === t.key ? "is-active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            <Icon name={t.icon} size={20} /> {t.label}
          </button>
        ))}
      </div>
      <div className="gs-panel" role="tabpanel" id="gs-panel" aria-labelledby={`gs-tab-${tab}`}>
        <TripPanel key={tab} type={tab} />
      </div>
    </div>
  );
}
