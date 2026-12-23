"use client";

import { useId, useMemo, useRef, useState } from "react";
import { searchAirports } from "@/lib/airports";
import { searchPlaces } from "@/lib/places";
import Icon from "./Icon";

// Autocomplete for cities.
//  mode="airport": suggestions show the IATA code, and the visitor must pick one (for example Lahore (LHE)).
//  mode="place":   any city or destination, free text allowed.
export default function PlaceField({ label, value, onType, onSelect, selected, mode = "airport", placeholder, error, icon = "pin", id, popular }) {
  const uid = useId();
  const fid = id || uid;
  const listId = `${fid}-list`;
  const wrap = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const items = useMemo(() => (mode === "airport" ? searchAirports(value) : searchPlaces(value)), [value, mode]);

  function choose(item) {
    onSelect(item);
    setOpen(false);
  }

  function finish() {
    setOpen(false);
    if (mode !== "airport" || selected || !value.trim()) return;
    // Auto-pick when only one airport matches what was typed.
    const exact = items.find((a) => a.display.toLowerCase() === value.trim().toLowerCase());
    if (exact) onSelect(exact);
    else if (items.length === 1) onSelect(items[0]);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, items.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && open && items[active]) {
      e.preventDefault();
      choose(items[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className="gs-field" ref={wrap} onBlur={(e) => { if (!wrap.current.contains(e.relatedTarget)) finish(); }}>
      <label htmlFor={fid}>{label}</label>
      <div className={`gs-input gs-text ${error ? "has-error" : ""}`}>
        <Icon name={icon} size={18} />
        <input
          id={fid}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && items[active] ? `${fid}-opt-${active}` : undefined}
          aria-invalid={!!error}
          autoComplete="off"
          spellCheck="false"
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            onType(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={(e) => {
            setOpen(true);
            setActive(0);
            e.target.select();
          }}
          onKeyDown={onKeyDown}
        />
      </div>
      {open && items.length > 0 && (
        <ul className="pl-list" id={listId} role="listbox" aria-label={`${label} suggestions`}>
          {items.map((it, i) => (
            <li
              key={it.display + (it.code || it.country)}
              id={`${fid}-opt-${i}`}
              role="option"
              aria-selected={i === active}
              className={i === active ? "is-active" : ""}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(it)}
            >
              {it.code ? <span className="pl-code">{it.code}</span> : <span className="pl-pin"><Icon name="pin" size={16} /></span>}
              <span className="pl-main">
                <strong>{it.city}</strong>
                <small>{it.code ? `${it.name} · ${it.country}` : it.country}</small>
              </span>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="gs-err" role="alert">{error}</p>}
    </div>
  );
}
