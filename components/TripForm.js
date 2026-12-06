"use client";

import { useId, useState } from "react";
import { DESTINATIONS } from "@/lib/config";
import { useRequest } from "./RequestProvider";
import Icon from "./Icon";

const PLACES = [
  ...DESTINATIONS.map((d) => d.name),
 // United States
  "New York, USA",
  "Los Angeles, USA",
  "Chicago, USA",
  "Houston, USA",
  "Washington DC, USA",
  "San Francisco, USA",
  "Miami, USA",
  "Las Vegas, USA",
  "Boston, USA",
  "Seattle, USA",

  // Canada
  "Toronto, Canada",
  "Vancouver, Canada",
  "Montreal, Canada",
  "Ottawa, Canada",
  "Calgary, Canada",

  // United Kingdom
  "London, UK",
  "Manchester, UK",
  "Birmingham, UK",
  "Liverpool, UK",
  "Edinburgh, UK",

  // Italy
  "Rome, Italy",
  "Milan, Italy",
  "Venice, Italy",
  "Florence, Italy",
  "Naples, Italy",
  "Pisa, Italy",
  "Bologna, Italy",
  "Turin, Italy",
  "Verona, Italy",
  "Palermo, Italy",

  // France
  "Paris, France",
  "Nice, France",
  "Lyon, France",
  "Marseille, France",
  "Bordeaux, France",

  // Germany
  "Berlin, Germany",
  "Munich, Germany",
  "Frankfurt, Germany",
  "Hamburg, Germany",
  "Cologne, Germany",

  // Spain
  "Madrid, Spain",
  "Barcelona, Spain",
  "Seville, Spain",
  "Valencia, Spain",
  "Malaga, Spain",

  // Netherlands
  "Amsterdam, Netherlands",
  "Rotterdam, Netherlands",
  "The Hague, Netherlands",

  // Switzerland
  "Zurich, Switzerland",
  "Geneva, Switzerland",
  "Bern, Switzerland",
  "Lucerne, Switzerland",

  // Other Europe
  "Vienna, Austria",
  "Prague, Czech Republic",
  "Budapest, Hungary",
  "Warsaw, Poland",
  "Krakow, Poland",
  "Lisbon, Portugal",
  "Porto, Portugal",
  "Athens, Greece",
  "Santorini, Greece",
  "Istanbul, Turkey",
  "Copenhagen, Denmark",
  "Stockholm, Sweden",
  "Oslo, Norway",
  "Helsinki, Finland",
  "Dublin, Ireland",
  "Brussels, Belgium",
  "Reykjavik, Iceland",
  "Monaco, Monaco",

  // Pakistan
  "Karachi, Pakistan",
  "Lahore, Pakistan",
  "Islamabad, Pakistan",
  "Peshawar, Pakistan",
  "Quetta, Pakistan",
  "Multan, Pakistan",
  "Faisalabad, Pakistan",
  "Skardu, Pakistan",
  "Gilgit, Pakistan",
  "Murree, Pakistan",

  // India
  "New Delhi, India",
  "Mumbai, India",
  "Bangalore, India",
  "Hyderabad, India",
  "Chennai, India",
  "Kolkata, India",
  "Jaipur, India",
  "Goa, India",

  // United Arab Emirates
  "Dubai, UAE",
  "Abu Dhabi, UAE",
  "Sharjah, UAE",
  "Ajman, UAE",
  "Ras Al Khaimah, UAE",

  // Saudi Arabia
  "Riyadh, Saudi Arabia",
  "Jeddah, Saudi Arabia",
  "Mecca, Saudi Arabia",
  "Medina, Saudi Arabia",
  "Dammam, Saudi Arabia",
  "AlUla, Saudi Arabia",

  // Other Middle East
  "Doha, Qatar",
  "Muscat, Oman",
  "Kuwait City, Kuwait",
  "Manama, Bahrain",
  "Amman, Jordan",
  "Beirut, Lebanon",
  "Tehran, Iran",

  // East Asia
  "Tokyo, Japan",
  "Osaka, Japan",
  "Kyoto, Japan",
  "Seoul, South Korea",
  "Busan, South Korea",
  "Beijing, China",
  "Shanghai, China",
  "Guangzhou, China",
  "Shenzhen, China",
  "Hong Kong",
  "Taipei, Taiwan",
  "Macau",

  // Southeast Asia
  "Bangkok, Thailand",
  "Phuket, Thailand",
  "Singapore",
  "Kuala Lumpur, Malaysia",
  "Penang, Malaysia",
  "Bali, Indonesia",
  "Jakarta, Indonesia",
  "Manila, Philippines",
  "Cebu, Philippines",
  "Hanoi, Vietnam",
  "Ho Chi Minh City, Vietnam",
  "Da Nang, Vietnam",
  "Phnom Penh, Cambodia",

  // South Asia
  "Kathmandu, Nepal",
  "Dhaka, Bangladesh",
  "Colombo, Sri Lanka",
  "Male, Maldives",

  // Africa
  "Cairo, Egypt",
  "Alexandria, Egypt",
  "Marrakech, Morocco",
  "Casablanca, Morocco",
  "Cape Town, South Africa",
  "Johannesburg, South Africa",
  "Nairobi, Kenya",
  "Mombasa, Kenya",
  "Lagos, Nigeria",
  "Abuja, Nigeria",
  "Accra, Ghana",
  "Zanzibar, Tanzania",
  "Addis Ababa, Ethiopia",
  "Tunis, Tunisia",
  "Dakar, Senegal",

  // North America & Caribbean
  "Mexico City, Mexico",
  "Cancun, Mexico",
  "Guadalajara, Mexico",
  "Havana, Cuba",
  "Punta Cana, Dominican Republic",
  "Kingston, Jamaica",
  "Nassau, Bahamas",
  "San Juan, Puerto Rico",
  "Panama City, Panama",

  // South America
  "Rio de Janeiro, Brazil",
  "Sao Paulo, Brazil",
  "Buenos Aires, Argentina",
  "Santiago, Chile",
  "Lima, Peru",
  "Cusco, Peru",
  "Bogota, Colombia",
  "Medellin, Colombia",
  "Cartagena, Colombia",
  "Quito, Ecuador",
  "Montevideo, Uruguay",

  // Australia & Oceania
  "Sydney, Australia",
  "Melbourne, Australia",
  "Brisbane, Australia",
  "Perth, Australia",
  "Gold Coast, Australia",
  "Auckland, New Zealand",
  "Wellington, New Zealand",
  "Queenstown, New Zealand",
  "Suva, Fiji",
  "Papeete, French Polynesia" 
];

const FIELDS = {
  flight: [
    { name: "from", label: "From", ph: "City or airport", req: true, list: true },
    { name: "to", label: "To", ph: "City or airport", req: true, list: true },
    { name: "depart", label: "Depart", type: "date" },
    { name: "back", label: "Return", type: "date", roundOnly: true },
    { name: "travelers", label: "Travelers", type: "number", def: 1 },
    { name: "cabin", label: "Cabin", select: ["Economy", "Premium economy", "Business", "First"] },
  ],
  hotel: [
    { name: "city", label: "City", ph: "Where are you staying?", req: true, list: true },
    { name: "checkin", label: "Check-in", type: "date" },
    { name: "checkout", label: "Check-out", type: "date" },
    { name: "rooms", label: "Rooms", type: "number", def: 1 },
    { name: "guests", label: "Guests", type: "number", def: 2 },
    { name: "stars", label: "Hotel class", select: ["Any", "3 star", "4 star", "5 star"] },
  ],
  holiday: [
    { name: "to", label: "Destination", ph: "Anywhere you like", req: true, list: true },
    { name: "month", label: "When", select: ["Flexible", "Next month", "In 2 to 3 months", "In 4 to 6 months", "Later this year"] },
    { name: "length", label: "How long", select: ["Weekend", "About a week", "Two weeks", "Longer"] },
    { name: "travelers", label: "Travelers", type: "number", def: 2 },
    { name: "budget", label: "Style", select: ["Value", "Comfort", "Premium"] },
  ],
  general: [{ name: "message", label: "Message", area: true, req: true, ph: "Tell us what you need" }],
};

const TITLES = {
  flight: "I would like a flight quote",
  hotel: "I would like a hotel quote",
  holiday: "I would like a holiday quote",
  general: "I have a question",
};
const CTA = { flight: "Search fares", hotel: "Find hotels", holiday: "Plan my holiday", general: "Continue" };

// type: "flight" | "hotel" | "holiday" | "general"; variant: "bar" (compact) or "card"
export default function TripForm({ type = "flight", variant = "card", defaultTo = "" }) {
  const { openRequest } = useRequest();
  const uid = useId();
  const [oneWay, setOneWay] = useState(false);
  const [errors, setErrors] = useState({});
  const fields = FIELDS[type].filter((f) => !(f.roundOnly && oneWay));

  function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const next = {};
    fields.forEach((f) => {
      if (f.req && !String(data[f.name] || "").trim()) next[f.name] = `Please fill in ${f.label.toLowerCase()}.`;
    });
    setErrors(next);
    if (Object.keys(next).length) return;

    const lines = [];
    if (type === "flight") lines.push(`Trip: ${oneWay ? "One way" : "Return"}`);
    fields.forEach((f) => {
      const v = String(data[f.name] || "").trim();
      if (v) lines.push(`${f.label}: ${v}`);
    });
    openRequest({ title: TITLES[type], lines });
  }

  return (
    <form className={`tripform tripform-${variant} tripform-${type}`} onSubmit={onSubmit} noValidate>
      {type === "flight" && (
        <div className="trip-toggle" role="radiogroup" aria-label="Trip type">
          <label>
            <input type="radio" name="trip" checked={!oneWay} onChange={() => setOneWay(false)} /> <span>Return</span>
          </label>
          <label>
            <input type="radio" name="trip" checked={oneWay} onChange={() => setOneWay(true)} /> <span>One way</span>
          </label>
        </div>
      )}

      <div className="tf-grid">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`;
          return (
            <div key={f.name} className={`field ${f.area ? "field-wide" : ""}`}>
              <label htmlFor={id}>{f.label}</label>
              {f.select ? (
                <select id={id} name={f.name} defaultValue={f.select[0]}>
                  {f.select.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.area ? (
                <textarea id={id} name={f.name} rows={5} placeholder={f.ph} aria-invalid={!!errors[f.name]} />
              ) : (
                <input
                  id={id}
                  name={f.name}
                  type={f.type || "text"}
                  min={f.type === "number" ? 1 : undefined}
                  max={f.type === "number" ? 60 : undefined}
                  defaultValue={f.name === "to" && defaultTo ? defaultTo : f.def}
                  placeholder={f.ph}
                  list={f.list ? `${uid}-places` : undefined}
                  autoComplete="off"
                  aria-invalid={!!errors[f.name]}
                />
              )}
              {errors[f.name] && <p className="err">{errors[f.name]}</p>}
            </div>
          );
        })}
        <button type="submit" className="btn btn-primary btn-lg tf-submit">
          {CTA[type]} <Icon name="arrow" size={18} />
        </button>
      </div>
      <datalist id={`${uid}-places`}>
        {PLACES.map((p) => (
          <option key={p} value={p} />
        ))}
      </datalist>
    </form>
  );
}
