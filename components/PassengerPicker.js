"use client";

import { useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// kind: "flight" (adults, children, infants), "holiday" (adults, children), "hotel" (rooms, adults, children)
export function paxSummary(kind, v) {
  if (kind === "hotel") {
    const guests = v.adults + v.children;
    return `${plural(v.rooms, "Room", "Rooms")}, ${plural(guests, "Guest", "Guests")}`;
  }
  const parts = [];
  parts.push(plural(v.adults, "Adult", "Adults"));
  if (v.children) parts.push(plural(v.children, "Child", "Children"));
  if (kind === "flight" && v.infants) parts.push(plural(v.infants, "Infant", "Infants"));
  return parts.join(", ");
}

export const defaultPax = (kind) => (kind === "hotel" ? { rooms: 1, adults: 2, children: 0 } : kind === "holiday" ? { adults: 2, children: 0 } : { adults: 1, children: 0, infants: 0 });

function rows(kind, v) {
  if (kind === "hotel") {
    return [
      { key: "rooms", label: "Rooms", sub: "", min: 1, max: 5 },
      { key: "adults", label: "Adults", sub: "Age 18 and over", min: v.rooms, max: 12 },
      { key: "children", label: "Children", sub: "Age 0 to 17", min: 0, max: 8 },
    ];
  }
  const list = [
    { key: "adults", label: "Adults", sub: "Age 12 and over", min: 1, max: 9 - v.children },
    { key: "children", label: "Children", sub: "Age 2 to 11", min: 0, max: 9 - v.adults },
  ];
  if (kind === "flight") list.push({ key: "infants", label: "Infants", sub: "Under 2, on a lap", min: 0, max: v.adults });
  return list;
}

export default function PassengerPicker({ label, value, onChange, kind = "flight", align = "left", id, className = "" }) {
  const uid = useId();
  const fid = id || uid;
  const wrap = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const away = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  // Make sure the popover is fully visible when it opens near the bottom of the screen.
  useEffect(() => {
    if (!open) return;
    const pop = wrap.current?.querySelector(".dp-pop");
    pop?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [open]);

  function set(key, n) {
    const next = { ...value, [key]: n };
    if (kind === "flight" && next.infants > next.adults) next.infants = next.adults;
    if (kind === "hotel" && next.adults < next.rooms) next.adults = next.rooms;
    onChange(next);
  }

  return (
    <div className={`gs-field ${className}`} ref={wrap}>
      <label htmlFor={fid}>{label}</label>
      <button type="button" id={fid} className="gs-input gs-btn" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Icon name="user" size={18} />
        <span>{paxSummary(kind, value)}</span>
        <Icon name="chevron" size={16} className="gs-caret" />
      </button>
      {open && (
        <div className={`dp-pop pp-pop ${align === "right" ? "dp-pop-right" : ""}`} role="dialog" aria-label={label}>
          {rows(kind, value).map((r) => (
            <div key={r.key} className="pp-row">
              <div>
                <strong>{r.label}</strong>
                {r.sub && <small>{r.sub}</small>}
              </div>
              <div className="pp-step">
                <button type="button" aria-label={`Fewer ${r.label.toLowerCase()}`} disabled={value[r.key] <= r.min} onClick={() => set(r.key, value[r.key] - 1)}>
                  <Icon name="minus" size={16} />
                </button>
                <output aria-live="polite">{value[r.key]}</output>
                <button type="button" aria-label={`More ${r.label.toLowerCase()}`} disabled={value[r.key] >= r.max} onClick={() => set(r.key, value[r.key] + 1)}>
                  <Icon name="plus" size={16} />
                </button>
              </div>
            </div>
          ))}
          <button type="button" className="pp-done" onClick={() => setOpen(false)}>Done</button>
        </div>
      )}
    </div>
  );
}
