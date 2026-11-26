"use client";

import { useState } from "react";
import TripForm from "./TripForm";
import Icon from "./Icon";

const TABS = [
  { key: "flight", label: "Air tickets", icon: "plane" },
  { key: "hotel", label: "Hotels", icon: "bed" },
  { key: "holiday", label: "Holidays", icon: "palm" },
];

export default function SearchWidget() {
  const [tab, setTab] = useState("flight");
  return (
    <div className="search" id="search">
      <div className="search-tabs" role="tablist" aria-label="What do you need?">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls="search-panel"
            className={tab === t.key ? "is-active" : ""}
            onClick={() => setTab(t.key)}
          >
            <Icon name={t.icon} size={20} /> {t.label}
          </button>
        ))}
      </div>
      <div className="search-panel" role="tabpanel" id="search-panel" aria-labelledby={`tab-${tab}`}>
        <TripForm key={tab} type={tab} variant="bar" />
      </div>
    </div>
  );
}
