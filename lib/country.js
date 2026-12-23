// Detects the visitor's country in the browser. Nothing is sent anywhere and nothing is stored.
// It reads the device time zone, then the browser language as a fallback, so it is an estimate.

const TZ = {
  "Asia/Karachi": "PK", "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dhaka": "BD", "Asia/Colombo": "LK", "Asia/Kathmandu": "NP",
  "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW", "Asia/Muscat": "OM", "Asia/Bahrain": "BH",
  "Europe/London": "GB", "Europe/Dublin": "IE", "Europe/Istanbul": "TR", "Asia/Istanbul": "TR",
  "Asia/Kuala_Lumpur": "MY", "Asia/Singapore": "SG", "Asia/Bangkok": "TH", "Asia/Jakarta": "ID", "Asia/Manila": "PH",
  "Asia/Tokyo": "JP", "Asia/Hong_Kong": "HK", "Africa/Cairo": "EG", "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Africa/Johannesburg": "ZA",
  "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Brisbane": "AU", "Australia/Perth": "AU",
  "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Amsterdam": "NL",
  "Pacific/Honolulu": "US",
};

const CANADA = ["Toronto", "Vancouver", "Edmonton", "Winnipeg", "Halifax", "St_Johns", "Regina", "Montreal", "Calgary", "Ottawa", "Whitehorse", "Moncton", "Glace_Bay", "Goose_Bay", "Iqaluit"];
const MEXICO = ["Mexico_City", "Cancun", "Monterrey", "Tijuana", "Merida", "Chihuahua", "Hermosillo", "Mazatlan"];

export const COUNTRY_NAMES = {
  US: "United States", CA: "Canada", GB: "United Kingdom", PK: "Pakistan", IN: "India", AE: "United Arab Emirates", SA: "Saudi Arabia",
  QA: "Qatar", KW: "Kuwait", OM: "Oman", BH: "Bahrain", TR: "Türkiye", MY: "Malaysia", SG: "Singapore", BD: "Bangladesh", LK: "Sri Lanka",
  NP: "Nepal", EG: "Egypt", AU: "Australia", DE: "Germany", FR: "France", IE: "Ireland", MX: "Mexico", BR: "Brazil", TH: "Thailand",
  ID: "Indonesia", PH: "Philippines", JP: "Japan", HK: "Hong Kong", NG: "Nigeria", KE: "Kenya", ZA: "South Africa", IT: "Italy", ES: "Spain", NL: "Netherlands",
};

const DIAL = {
  US: "+1", CA: "+1", GB: "+44", PK: "+92", IN: "+91", AE: "+971", SA: "+966", QA: "+974", KW: "+965", OM: "+968", BH: "+973", TR: "+90",
  MY: "+60", SG: "+65", BD: "+880", LK: "+94", NP: "+977", EG: "+20", AU: "+61", DE: "+49", FR: "+33", IE: "+353", MX: "+52", BR: "+55",
  TH: "+66", ID: "+62", PH: "+63", JP: "+81", HK: "+852", NG: "+234", KE: "+254", ZA: "+27", IT: "+39", ES: "+34", NL: "+31",
};

// Airports offered first in "Departure from", by visitor country.
const POPULAR = {
  US: ["JFK", "IAH", "ORD", "LAX", "DFW", "AUS", "IAD", "ATL"],
  CA: ["YYZ", "YVR", "YUL", "YYC", "YOW"],
  GB: ["LHR", "MAN", "BHX", "LGW", "EDI"],
  PK: ["LHE", "KHI", "ISB", "PEW", "MUX", "SKT"],
  IN: ["DEL", "BOM", "BLR", "HYD", "MAA", "ATQ"],
  AE: ["DXB", "AUH", "SHJ"],
  SA: ["JED", "RUH", "MED", "DMM"],
  QA: ["DOH"], KW: ["KWI"], OM: ["MCT"], BH: ["BAH"], TR: ["IST"],
  MY: ["KUL"], SG: ["SIN"], BD: ["DAC"], LK: ["CMB"], NP: ["KTM"], EG: ["CAI"], AU: ["SYD", "MEL"],
};

function fromTimeZone(tz) {
  if (!tz) return null;
  if (TZ[tz]) return TZ[tz];
  if (tz.startsWith("America/")) {
    const place = tz.split("/").pop();
    if (CANADA.includes(place)) return "CA";
    if (MEXICO.includes(place)) return "MX";
    if (["Sao_Paulo", "Fortaleza", "Recife", "Bahia", "Manaus"].includes(place)) return "BR";
    return "US";
  }
  return null;
}

export function detectCountry() {
  try {
    let code = fromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (!code) {
      const m = (navigator.language || "").match(/[-_]([A-Za-z]{2})$/);
      if (m) code = m[1].toUpperCase();
    }
    if (!code) return null;
    return {
      code,
      name: COUNTRY_NAMES[code] || code,
      dial: DIAL[code] || "",
      popular: POPULAR[code] || null,
    };
  } catch {
    return null;
  }
}
