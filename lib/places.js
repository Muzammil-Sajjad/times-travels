import { AIRPORTS } from "./airports";
import { DESTINATIONS } from "./config";

// Cities for hotel and holiday searches (no airport codes). One row per city, plus your own destinations.
const seen = new Set();
const PLACES = [];
for (const d of DESTINATIONS) {
  const key = d.name.toLowerCase();
  if (!seen.has(key)) {
    seen.add(key);
    PLACES.push({ city: d.name, country: d.country, display: d.name });
  }
}
for (const a of AIRPORTS) {
  const key = a.city.toLowerCase();
  if (!seen.has(key)) {
    seen.add(key);
    PLACES.push({ city: a.city, country: a.country, display: a.city });
  }
}

const clean = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const POPULAR = ["Dubai", "Istanbul", "London", "Paris", "Maldives", "Lahore", "Kuala Lumpur", "Singapore"];

export function searchPlaces(query, limit = 8) {
  const q = clean(query || "");
  if (!q) return POPULAR.map((n) => PLACES.find((p) => p.city === n)).filter(Boolean).slice(0, limit);
  const out = [];
  for (const p of PLACES) {
    const c = clean(p.city);
    const k = clean(p.country);
    let s = 0;
    if (c === q) s = 100;
    else if (c.startsWith(q)) s = 80;
    else if (c.split(" ").some((w) => w.startsWith(q))) s = 60;
    else if (k.startsWith(q)) s = 40;
    else if (c.includes(q)) s = 30;
    if (s) out.push([s, p]);
  }
  return out.sort((a, b) => b[0] - a[0] || a[1].city.localeCompare(b[1].city)).slice(0, limit).map((x) => x[1]);
}
