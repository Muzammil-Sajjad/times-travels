"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MONTHS, formatLong, fromISO, toISO, todayISO } from "@/lib/dates";
import Icon from "./Icon";

function DateText({ iso }) {
  const long = formatLong(iso); // "Wed, 16 Dec 2026"
  const i = long.indexOf(", ");
  return (
    <>
      <span className="dp-dow">{long.slice(0, i + 2)}</span>
      {long.slice(i + 2)}
    </>
  );
}

const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Click the field to open a calendar. No typing needed.
//  min / max:   ISO dates ("2026-12-16"). Days outside the range cannot be picked.
//  rangeStart:  highlights the days between this date and the chosen one (used by return dates).
//  openKey:     change this number to open the calendar from the parent (the return date opens after departure is chosen).
export default function DatePicker({ label, value, onChange, min, max, placeholder = "Select date", error, rangeStart, openKey = 0, align = "left", clearable = false, id, className = "" }) {
  const uid = useId();
  const fid = id || uid;
  const wrap = useRef(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ y: 0, m: 0 });

  function openPicker() {
    const d = fromISO(value || rangeStart || min || todayISO());
    setView({ y: d.getFullYear(), m: d.getMonth() });
    setOpen(true);
  }

  useEffect(() => {
    if (openKey > 0) openPicker();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey]);

  useEffect(() => {
    if (!open) return;
    const away = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    };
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

  const first = new Date(view.y, view.m, 1).getDay();
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const today = todayISO();
  const minMonth = min ? fromISO(min) : null;
  const canPrev = !minMonth || view.y * 12 + view.m > minMonth.getFullYear() * 12 + minMonth.getMonth();

  function shift(n) {
    const d = new Date(view.y, view.m + n, 1);
    setView({ y: d.getFullYear(), m: d.getMonth() });
  }

  const cells = [];
  for (let i = 0; i < first; i++) cells.push(<span key={`b${i}`} className="dp-blank" />);
  for (let day = 1; day <= count; day++) {
    const iso = toISO(new Date(view.y, view.m, day));
    const disabled = (min && iso < min) || (max && iso > max);
    const isStart = rangeStart && iso === rangeStart;
    const inRange = rangeStart && value && iso > rangeStart && iso < value;
    const cls = ["dp-day", iso === value ? "is-selected" : "", isStart ? "is-start" : "", inRange ? "in-range" : "", iso === today ? "is-today" : ""].join(" ");
    cells.push(
      <button
        key={iso}
        type="button"
        className={cls}
        disabled={!!disabled}
        aria-pressed={iso === value}
        aria-label={formatLong(iso)}
        onClick={() => {
          onChange(iso);
          setOpen(false);
        }}
      >
        {day}
      </button>
    );
  }

  return (
    <div className={`gs-field ${className}`} ref={wrap}>
      <label htmlFor={fid}>{label}</label>
      <button
        type="button"
        id={fid}
        className={`gs-input gs-btn ${!value ? "is-empty" : ""} ${error ? "has-error" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={!!error}
        onClick={() => (open ? setOpen(false) : openPicker())}
      >
        <Icon name="calendar" size={18} />
        <span>{value ? <DateText iso={value} /> : placeholder}</span>
      </button>
      {open && (
        <div className={`dp-pop ${align === "right" ? "dp-pop-right" : ""}`} role="dialog" aria-label={`Choose ${label.toLowerCase()}`}>
          <div className="dp-head">
            <button type="button" className="dp-nav" onClick={() => shift(-1)} disabled={!canPrev} aria-label="Previous month">
              <Icon name="chevron" size={18} className="rot-left" />
            </button>
            <strong aria-live="polite">{MONTHS[view.m]} {view.y}</strong>
            <button type="button" className="dp-nav" onClick={() => shift(1)} aria-label="Next month">
              <Icon name="chevron" size={18} className="rot-right" />
            </button>
          </div>
          <div className="dp-week" aria-hidden="true">
            {WEEK.map((w) => <span key={w}>{w}</span>)}
          </div>
          <div className="dp-grid">{cells}</div>
          {rangeStart && <p className="dp-hint">Return must be on or after {formatLong(rangeStart)}.</p>}
          {clearable && value && (
            <button type="button" className="dp-clear" onClick={() => { onChange(""); setOpen(false); }}>
              Clear date
            </button>
          )}
        </div>
      )}
      {error && <p className="gs-err" role="alert">{error}</p>}
    </div>
  );
}

