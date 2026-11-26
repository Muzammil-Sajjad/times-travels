"use client";

import { FLIGHT_ROUTES } from "@/lib/config";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";

export default function RouteList() {
  const { openRequest } = useRequest();
  return (
    <ul className="routes">
      {FLIGHT_ROUTES.map((r) => (
        <li key={r.from + r.to}>
          <button
            type="button"
            onClick={() => openRequest({ title: `I would like fares from ${r.from} to ${r.to}`, lines: [`From: ${r.from}`, `To: ${r.to}`] })}
          >
            <span className="route-city">{r.from}</span>
            <Icon name="plane" size={18} />
            <span className="route-city">{r.to}</span>
            <span className="route-cta">Check fares</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
