"use client";

import { useState } from "react";
import { SEARCH_TRUST } from "@/lib/config";
import { addDaysISO, formatLong, todayISO } from "@/lib/dates";
import { useRequest } from "./RequestProvider";
import PlaceField from "./PlaceField";
import DatePicker from "./DatePicker";
import PassengerPicker, { defaultPax, paxSummary } from "./PassengerPicker";
import Icon from "./Icon";
import { useCountry } from "./useCountry";

const CABINS = ["Economy", "Premium Economy", "Business", "First"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const blank = { text: "", sel: null };

// ---------- shared pieces ----------

function ContactFields({ c, setC, errors }) {
  const country = useCountry();
  const phonePh = `${country?.dial || "+1"} 555 123 4567`;
  const upd = (k) => (e) => setC({ ...c, [k]: e.target.value });
  return (
    <>
      <div className="gs-field">
        <label htmlFor={`${c.uid}-name`}>Full name</label>
        <input id={`${c.uid}-name`} className={`gs-input ${errors.name ? "has-error" : ""}`} value={c.name} onChange={upd("name")} placeholder="Enter your name" autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <p className="gs-err" role="alert">{errors.name}</p>}
      </div>
      <div className="gs-field">
        <label htmlFor={`${c.uid}-email`}>Email address</label>
        <input id={`${c.uid}-email`} type="email" className={`gs-input ${errors.email ? "has-error" : ""}`} value={c.email} onChange={upd("email")} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} />
        {errors.email && <p className="gs-err" role="alert">{errors.email}</p>}
      </div>
      <div className="gs-field">
        <label htmlFor={`${c.uid}-phone`}>Phone / WhatsApp</label>
        <input id={`${c.uid}-phone`} type="tel" inputMode="tel" className={`gs-input ${errors.phone ? "has-error" : ""}`} value={c.phone} onChange={upd("phone")} placeholder={phonePh} autoComplete="tel" aria-invalid={!!errors.phone} />
        {errors.phone && <p className="gs-err" role="alert">{errors.phone}</p>}
      </div>
    </>
  );
}

function SelectField({ label, value, onChange, options, id }) {
  return (
    <div className="gs-field">
      <label htmlFor={id}>{label}</label>
      <div className="gs-input gs-select">
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <Icon name="chevron" size={16} className="gs-caret" />
      </div>
    </div>
  );
}

function FootRow() {
  return (
    <div className="gs-foot">
      <ul className="gs-trust">
        {SEARCH_TRUST.map((t) => (
          <li key={t.text}><Icon name={t.icon} size={18} /> {t.text}</li>
        ))}
      </ul>
      <button type="submit" className="gs-cta">
        Get my quote <Icon name="arrow" size={20} />
      </button>
    </div>
  );
}

function checkContact(c) {
  const e = {};
  if (c.name.trim().length < 2) e.name = "Enter your full name.";
  if (!EMAIL.test(c.email.trim())) e.email = "Enter a valid email address.";
  if (c.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a phone number.";
  return e;
}

function focusFirstError() {
  setTimeout(() => document.querySelector('.gs-form [aria-invalid="true"]')?.focus(), 0);
}

function useContact() {
  const [c, setC] = useState({ name: "", email: "", phone: "", uid: "c" + Math.random().toString(36).slice(2, 7) });
  return [c, setC];
}

// ---------- Flights ----------

function FlightForm() {
  const { openRequest } = useRequest();
  const country = useCountry();
  const today = todayISO();
  const [trip, setTrip] = useState("return");
  const [from, setFrom] = useState(blank);
  const [to, setTo] = useState(blank);
  const [depart, setDepart] = useState("");
  const [back, setBack] = useState("");
  const [backKey, setBackKey] = useState(0);
  const [legs, setLegs] = useState([{ from: blank, to: blank, date: "" }, { from: blank, to: blank, date: "" }]);
  const [pax, setPax] = useState(defaultPax("flight"));
  const [cabin, setCabin] = useState("Economy");
  const [c, setC] = useContact();
  const [errors, setErrors] = useState({});

  function onDepart(iso) {
    setDepart(iso);
    // The return date can be the same day or later, never earlier.
    if (back && back < iso) setBack("");
    if (trip === "return" && (!back || back < iso)) setBackKey((k) => k + 1);
    setErrors((e) => ({ ...e, depart: undefined }));
  }

  function swap() {
    setFrom(to);
    setTo(from);
  }

  function setLeg(i, patch) {
    setLegs((ls) => {
      const next = ls.map((l, j) => (j === i ? { ...l, ...patch } : l));
      if (patch.date !== undefined) {
        for (let j = i + 1; j < next.length; j++) if (next[j].date && next[j].date < patch.date) next[j] = { ...next[j], date: "" };
      }
      return next;
    });
  }

  function addLeg() {
    setLegs((ls) => (ls.length >= 5 ? ls : [...ls, { from: ls[ls.length - 1].to, to: blank, date: "" }]));
  }

  function submit(e) {
    e.preventDefault();
    const er = { ...checkContact(c) };
    const lines = [];
    if (trip === "multi") {
      legs.forEach((l, i) => {
        if (!l.from.sel) er[`lf${i}`] = "Choose an airport from the list.";
        if (!l.to.sel) er[`lt${i}`] = "Choose an airport from the list.";
        if (l.from.sel && l.to.sel && l.from.sel.code === l.to.sel.code) er[`lt${i}`] = "Must differ from departure.";
        if (!l.date) er[`ld${i}`] = "Select a date.";
        if (l.from.sel && l.to.sel && l.date) lines.push(`Flight ${i + 1}: ${l.from.sel.display} to ${l.to.sel.display}, ${formatLong(l.date)}`);
      });
    } else {
      if (!from.sel) er.from = "Choose an airport from the list.";
      if (!to.sel) er.to = "Choose an airport from the list.";
      if (from.sel && to.sel && from.sel.code === to.sel.code) er.to = "Destination must differ from departure.";
      if (!depart) er.depart = "Select a departure date.";
      if (trip === "return" && !back) er.back = "Select a return date.";
      if (!Object.keys(er).some((k) => ["from", "to", "depart", "back"].includes(k))) {
        lines.push(`From: ${from.sel.display}`, `To: ${to.sel.display}`, `Departure: ${formatLong(depart)}`);
        if (trip === "return") lines.push(`Return: ${formatLong(back)}`);
      }
    }
    setErrors(er);
    if (Object.keys(er).length) return focusFirstError();
    openRequest({
      title: `I would like a flight quote (${trip === "return" ? "return" : trip === "oneway" ? "one way" : "multi-city"})`,
      lines: [...lines, `Passengers: ${paxSummary("flight", pax)}`, `Cabin: ${cabin}`],
      contact: { name: c.name.trim(), email: c.email.trim(), phone: c.phone.trim() },
    });
  }

  const TRIPS = [["return", "Return"], ["oneway", "One Way"], ["multi", "Multi-City"]];

  return (
    <form className="gs-form gs-form-flight" onSubmit={submit} noValidate>
      <div className="gs-trip" role="radiogroup" aria-label="Trip type">
        {TRIPS.map(([k, l]) => (
          <label key={k} className={trip === k ? "is-on" : ""}>
            <input type="radio" name="trip" value={k} checked={trip === k} onChange={() => setTrip(k)} />
            <span className="gs-radio" aria-hidden="true" />
            {l}
          </label>
        ))}
      </div>

      {trip !== "multi" ? (
        <>
          <div className={`gs-row ${trip === "return" ? "gs-row-5" : "gs-row-4"}`}>
            <div className="gs-pair">
              <PlaceField popular={country?.popular} label="Departure from" value={from.text} selected={from.sel} placeholder="City or airport" icon="plane" error={errors.from}
                onType={(t) => setFrom({ text: t, sel: null })} onSelect={(a) => { setFrom({ text: a.display, sel: a }); setErrors((e) => ({ ...e, from: undefined })); }} />
              <button type="button" className="gs-swap" onClick={swap} aria-label="Swap departure and destination"><Icon name="swap" size={16} /></button>
            </div>
            <PlaceField label="Destination" value={to.text} selected={to.sel} placeholder="City or airport" icon="pin" error={errors.to}
              onType={(t) => setTo({ text: t, sel: null })} onSelect={(a) => { setTo({ text: a.display, sel: a }); setErrors((e) => ({ ...e, to: undefined })); }} />
            <DatePicker className="gs-half" label="Departure date" value={depart} onChange={onDepart} min={today} error={errors.depart} />
            {trip === "return" && (
              <DatePicker className="gs-half" label="Return date" value={back} onChange={(v) => { setBack(v); setErrors((e) => ({ ...e, back: undefined })); }} min={depart || today} rangeStart={depart || undefined}
                openKey={backKey} placeholder="Select date" error={errors.back} align="right" />
            )}
            <PassengerPicker label="Passengers" kind="flight" value={pax} onChange={setPax} align="right" />
          </div>
          <div className="gs-row gs-row-4">
            <SelectField id="gs-cabin" label="Cabin class" value={cabin} onChange={setCabin} options={CABINS} />
            <ContactFields c={c} setC={setC} errors={errors} />
          </div>
        </>
      ) : (
        <>
          <div className="gs-legs">
            {legs.map((l, i) => (
              <div key={i} className="gs-row gs-row-leg">
                <PlaceField popular={country?.popular} label={`Flight ${i + 1} from`} value={l.from.text} selected={l.from.sel} placeholder="City or airport" icon="plane" error={errors[`lf${i}`]}
                  onType={(t) => setLeg(i, { from: { text: t, sel: null } })} onSelect={(a) => setLeg(i, { from: { text: a.display, sel: a } })} />
                <PlaceField label="To" value={l.to.text} selected={l.to.sel} placeholder="City or airport" icon="pin" error={errors[`lt${i}`]}
                  onType={(t) => setLeg(i, { to: { text: t, sel: null } })} onSelect={(a) => setLeg(i, { to: { text: a.display, sel: a } })} />
                <DatePicker className="gs-half" label="Date" value={l.date} min={(i > 0 && legs[i - 1].date) || today} error={errors[`ld${i}`]} align="right" onChange={(v) => setLeg(i, { date: v })} />
                {i > 1 ? (
                  <button type="button" className="gs-remove" onClick={() => setLegs((ls) => ls.filter((_, j) => j !== i))} aria-label={`Remove flight ${i + 1}`}><Icon name="close" size={16} /></button>
                ) : <span className="gs-remove-spacer" />}
              </div>
            ))}
            {legs.length < 5 && (
              <button type="button" className="gs-add" onClick={addLeg}><Icon name="plus" size={16} /> Add another flight</button>
            )}
          </div>
          <div className="gs-row gs-row-5">
            <PassengerPicker label="Passengers" kind="flight" value={pax} onChange={setPax} />
            <SelectField id="gs-cabin-m" label="Cabin class" value={cabin} onChange={setCabin} options={CABINS} />
            <ContactFields c={c} setC={setC} errors={errors} />
          </div>
        </>
      )}
      <FootRow />
    </form>
  );
}

// ---------- Hotels ----------

function HotelForm() {
  const { openRequest } = useRequest();
  const country = useCountry();
  const today = todayISO();
  const [from, setFrom] = useState(blank);
  const [city, setCity] = useState({ text: "", sel: null });
  const [depart, setDepart] = useState("");
  const [back, setBack] = useState("");
  const [backKey, setBackKey] = useState(0);
  const [pax, setPax] = useState(defaultPax("hotel"));
  const [stars, setStars] = useState("Any class");
  const [c, setC] = useContact();
  const [errors, setErrors] = useState({});

  function onDepart(iso) {
    setDepart(iso);
    // a hotel stay needs at least one night, so return must be after departure
    if (back && back <= iso) setBack("");
    if (!back || back <= iso) setBackKey((k) => k + 1);
    setErrors((e) => ({ ...e, depart: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    const er = { ...checkContact(c) };
    if (!from.sel) er.from = "Choose an airport from the list.";
    if (!city.text.trim()) er.city = "Where are you staying?";
    if (!depart) er.depart = "Select a departure date.";
    if (!back) er.back = "Select a return date.";
    setErrors(er);
    if (Object.keys(er).length) return focusFirstError();
    openRequest({
      title: "I would like a hotel quote",
      lines: [
        `Departure from: ${from.sel.display}`,
        `Destination: ${city.text.trim()}`,
        `Departure: ${formatLong(depart)}`,
        `Return: ${formatLong(back)}`,
        `Guests: ${paxSummary("hotel", pax)}`,
        `Hotel class: ${stars}`,
      ],
      contact: { name: c.name.trim(), email: c.email.trim(), phone: c.phone.trim() },
    });
  }

  return (
    <form className="gs-form gs-form-hotel" onSubmit={submit} noValidate>
      <div className="gs-row gs-row-5">
        <PlaceField popular={country?.popular} label="Departure from" value={from.text} selected={from.sel} placeholder="City or airport" icon="plane" error={errors.from}
          onType={(t) => setFrom({ text: t, sel: null })} onSelect={(a) => { setFrom({ text: a.display, sel: a }); setErrors((e) => ({ ...e, from: undefined })); }} />
        <PlaceField label="Destination" mode="place" value={city.text} selected={city.sel} placeholder="City or area" icon="pin" error={errors.city}
          onType={(t) => setCity({ text: t, sel: null })} onSelect={(p) => { setCity({ text: p.display, sel: p }); setErrors((e) => ({ ...e, city: undefined })); }} />
        <DatePicker className="gs-half" label="Departure date" value={depart} onChange={onDepart} min={today} error={errors.depart} />
        <DatePicker className="gs-half" label="Return date" value={back} onChange={(v) => { setBack(v); setErrors((e) => ({ ...e, back: undefined })); }}
          min={depart ? addDaysISO(depart, 1) : addDaysISO(today, 1)} rangeStart={depart || undefined} openKey={backKey}
          placeholder="Select date" error={errors.back} align="right" />
        <PassengerPicker label="Rooms and guests" kind="hotel" value={pax} onChange={setPax} align="right" />
      </div>
      <div className="gs-row gs-row-4">
        <SelectField id="gs-stars" label="Hotel class" value={stars} onChange={setStars} options={["Any class", "3 star", "4 star", "5 star"]} />
        <ContactFields c={c} setC={setC} errors={errors} />
      </div>
      <FootRow />
    </form>
  );
}

// ---------- Holidays ----------

function HolidayForm({ defaultTo = "" }) {
  const { openRequest } = useRequest();
  const country = useCountry();
  const today = todayISO();
  const [from, setFrom] = useState(blank);
  const [dest, setDest] = useState({ text: defaultTo, sel: null });
  const [depart, setDepart] = useState("");
  const [back, setBack] = useState("");
  const [backKey, setBackKey] = useState(0);
  const [pax, setPax] = useState(defaultPax("holiday"));
  const [style, setStyle] = useState("Comfort");
  const [c, setC] = useContact();
  const [errors, setErrors] = useState({});

  function onDepart(iso) {
    setDepart(iso);
    // return can be the same day or later, never earlier
    if (back && back < iso) setBack("");
    if (!back || back < iso) setBackKey((k) => k + 1);
    setErrors((e) => ({ ...e, depart: undefined }));
  }

  function submit(e) {
    e.preventDefault();
    const er = { ...checkContact(c) };
    if (!from.sel) er.from = "Choose an airport from the list.";
    if (!dest.text.trim()) er.dest = "Where would you like to go?";
    if (!depart) er.depart = "Select a departure date.";
    if (!back) er.back = "Select a return date.";
    setErrors(er);
    if (Object.keys(er).length) return focusFirstError();
    openRequest({
      title: "I would like a holiday quote",
      lines: [
        `Departure from: ${from.sel.display}`,
        `Destination: ${dest.text.trim()}`,
        `Departure: ${formatLong(depart)}`,
        `Return: ${formatLong(back)}`,
        `Travelers: ${paxSummary("holiday", pax)}`,
        `Style: ${style}`,
      ],
      contact: { name: c.name.trim(), email: c.email.trim(), phone: c.phone.trim() },
    });
  }

  return (
    <form className="gs-form gs-form-holiday" onSubmit={submit} noValidate>
      <div className="gs-row gs-row-5">
        <PlaceField popular={country?.popular} label="Departure from" value={from.text} selected={from.sel} placeholder="City or airport" icon="plane" error={errors.from}
          onType={(t) => setFrom({ text: t, sel: null })} onSelect={(a) => { setFrom({ text: a.display, sel: a }); setErrors((e) => ({ ...e, from: undefined })); }} />
        <PlaceField label="Destination" mode="place" value={dest.text} selected={dest.sel} placeholder="Anywhere you like" icon="pin" error={errors.dest}
          onType={(t) => setDest({ text: t, sel: null })} onSelect={(p) => { setDest({ text: p.display, sel: p }); setErrors((e) => ({ ...e, dest: undefined })); }} />
        <DatePicker className="gs-half" label="Departure date" value={depart} onChange={onDepart} min={today} error={errors.depart} />
        <DatePicker className="gs-half" label="Return date" value={back} onChange={(v) => { setBack(v); setErrors((e) => ({ ...e, back: undefined })); }}
          min={depart || today} rangeStart={depart || undefined} openKey={backKey}
          placeholder="Select date" error={errors.back} align="right" />
        <PassengerPicker label="Travelers" kind="holiday" value={pax} onChange={setPax} align="right" />
      </div>
      <div className="gs-row gs-row-4">
        <SelectField id="gs-style" label="Style" value={style} onChange={setStyle} options={["Value", "Comfort", "Premium"]} />
        <ContactFields c={c} setC={setC} errors={errors} />
      </div>
      <FootRow />
    </form>
  );
}

export default function TripPanel({ type, defaultTo }) {
  if (type === "hotel") return <HotelForm />;
  if (type === "holiday") return <HolidayForm defaultTo={defaultTo} />;
  return <FlightForm />;
}
