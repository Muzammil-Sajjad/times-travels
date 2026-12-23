// Airport list used by the flight search. Format: [city, IATA code, airport name, country]
// Add or remove rows freely. Visitors type a city, airport or code and pick from this list.

const RAW = [
  // United States
  ["New York", "JFK", "John F. Kennedy Intl", "USA"],
  ["New York", "EWR", "Newark Liberty Intl", "USA"],
  ["Los Angeles", "LAX", "Los Angeles Intl", "USA"],
  ["Chicago", "ORD", "O'Hare Intl", "USA"],
  ["Houston", "IAH", "George Bush Intercontinental", "USA"],
  ["Dallas", "DFW", "Dallas/Fort Worth Intl", "USA"],
  ["Austin", "AUS", "Austin-Bergstrom Intl", "USA"],
  ["Washington DC", "IAD", "Dulles Intl", "USA"],
  ["Atlanta", "ATL", "Hartsfield-Jackson Intl", "USA"],
  ["Miami", "MIA", "Miami Intl", "USA"],
  ["San Francisco", "SFO", "San Francisco Intl", "USA"],
  ["Boston", "BOS", "Logan Intl", "USA"],
  ["Seattle", "SEA", "Seattle-Tacoma Intl", "USA"],
  ["Las Vegas", "LAS", "Harry Reid Intl", "USA"],
  ["Orlando", "MCO", "Orlando Intl", "USA"],
  ["Philadelphia", "PHL", "Philadelphia Intl", "USA"],
  ["Detroit", "DTW", "Detroit Metro", "USA"],
  ["Denver", "DEN", "Denver Intl", "USA"],
  ["Phoenix", "PHX", "Sky Harbor Intl", "USA"],
  ["San Diego", "SAN", "San Diego Intl", "USA"],
  ["Minneapolis", "MSP", "Minneapolis-Saint Paul Intl", "USA"],
  // Canada
  ["Toronto", "YYZ", "Pearson Intl", "Canada"],
  ["Vancouver", "YVR", "Vancouver Intl", "Canada"],
  ["Montreal", "YUL", "Trudeau Intl", "Canada"],
  ["Calgary", "YYC", "Calgary Intl", "Canada"],
  ["Ottawa", "YOW", "Macdonald-Cartier Intl", "Canada"],
  // United Kingdom and Ireland
  ["London", "LHR", "Heathrow", "United Kingdom"],
  ["London", "LGW", "Gatwick", "United Kingdom"],
  ["Manchester", "MAN", "Manchester Airport", "United Kingdom"],
  ["Birmingham", "BHX", "Birmingham Airport", "United Kingdom"],
  ["Edinburgh", "EDI", "Edinburgh Airport", "United Kingdom"],
  ["Glasgow", "GLA", "Glasgow Airport", "United Kingdom"],
  ["Dublin", "DUB", "Dublin Airport", "Ireland"],
  // Europe
  ["Paris", "CDG", "Charles de Gaulle", "France"],
  ["Frankfurt", "FRA", "Frankfurt Airport", "Germany"],
  ["Munich", "MUC", "Munich Airport", "Germany"],
  ["Amsterdam", "AMS", "Schiphol", "Netherlands"],
  ["Madrid", "MAD", "Barajas", "Spain"],
  ["Barcelona", "BCN", "El Prat", "Spain"],
  ["Rome", "FCO", "Fiumicino", "Italy"],
  ["Milan", "MXP", "Malpensa", "Italy"],
  ["Istanbul", "IST", "Istanbul Airport", "Türkiye"],
  ["Zurich", "ZRH", "Zurich Airport", "Switzerland"],
  ["Vienna", "VIE", "Vienna Intl", "Austria"],
  ["Brussels", "BRU", "Brussels Airport", "Belgium"],
  ["Copenhagen", "CPH", "Copenhagen Airport", "Denmark"],
  ["Oslo", "OSL", "Gardermoen", "Norway"],
  ["Stockholm", "ARN", "Arlanda", "Sweden"],
  ["Athens", "ATH", "Eleftherios Venizelos", "Greece"],
  ["Lisbon", "LIS", "Humberto Delgado", "Portugal"],
  // Middle East
  ["Dubai", "DXB", "Dubai Intl", "UAE"],
  ["Abu Dhabi", "AUH", "Zayed Intl", "UAE"],
  ["Sharjah", "SHJ", "Sharjah Intl", "UAE"],
  ["Doha", "DOH", "Hamad Intl", "Qatar"],
  ["Jeddah", "JED", "King Abdulaziz Intl", "Saudi Arabia"],
  ["Riyadh", "RUH", "King Khalid Intl", "Saudi Arabia"],
  ["Madinah", "MED", "Prince Mohammad bin Abdulaziz Intl", "Saudi Arabia"],
  ["Dammam", "DMM", "King Fahd Intl", "Saudi Arabia"],
  ["Kuwait City", "KWI", "Kuwait Intl", "Kuwait"],
  ["Muscat", "MCT", "Muscat Intl", "Oman"],
  ["Manama", "BAH", "Bahrain Intl", "Bahrain"],
  ["Amman", "AMM", "Queen Alia Intl", "Jordan"],
  ["Cairo", "CAI", "Cairo Intl", "Egypt"],
  // Pakistan
  ["Lahore", "LHE", "Allama Iqbal Intl", "Pakistan"],
  ["Karachi", "KHI", "Jinnah Intl", "Pakistan"],
  ["Islamabad", "ISB", "Islamabad Intl", "Pakistan"],
  ["Peshawar", "PEW", "Bacha Khan Intl", "Pakistan"],
  ["Multan", "MUX", "Multan Intl", "Pakistan"],
  ["Faisalabad", "LYP", "Faisalabad Intl", "Pakistan"],
  ["Sialkot", "SKT", "Sialkot Intl", "Pakistan"],
  ["Quetta", "UET", "Quetta Intl", "Pakistan"],
  // South Asia
  ["Delhi", "DEL", "Indira Gandhi Intl", "India"],
  ["Mumbai", "BOM", "Chhatrapati Shivaji Maharaj Intl", "India"],
  ["Bengaluru", "BLR", "Kempegowda Intl", "India"],
  ["Hyderabad", "HYD", "Rajiv Gandhi Intl", "India"],
  ["Chennai", "MAA", "Chennai Intl", "India"],
  ["Kolkata", "CCU", "Netaji Subhas Chandra Bose Intl", "India"],
  ["Amritsar", "ATQ", "Sri Guru Ram Dass Jee Intl", "India"],
  ["Ahmedabad", "AMD", "Sardar Vallabhbhai Patel Intl", "India"],
  ["Dhaka", "DAC", "Hazrat Shahjalal Intl", "Bangladesh"],
  ["Colombo", "CMB", "Bandaranaike Intl", "Sri Lanka"],
  ["Kathmandu", "KTM", "Tribhuvan Intl", "Nepal"],
  ["Malé", "MLE", "Velana Intl", "Maldives"],
  // East and Southeast Asia
  ["Singapore", "SIN", "Changi", "Singapore"],
  ["Kuala Lumpur", "KUL", "Kuala Lumpur Intl", "Malaysia"],
  ["Bangkok", "BKK", "Suvarnabhumi", "Thailand"],
  ["Phuket", "HKT", "Phuket Intl", "Thailand"],
  ["Hong Kong", "HKG", "Hong Kong Intl", "Hong Kong"],
  ["Tokyo", "NRT", "Narita", "Japan"],
  ["Tokyo", "HND", "Haneda", "Japan"],
  ["Seoul", "ICN", "Incheon Intl", "South Korea"],
  ["Beijing", "PEK", "Capital Intl", "China"],
  ["Shanghai", "PVG", "Pudong Intl", "China"],
  ["Jakarta", "CGK", "Soekarno-Hatta Intl", "Indonesia"],
  ["Bali", "DPS", "Ngurah Rai Intl", "Indonesia"],
  ["Manila", "MNL", "Ninoy Aquino Intl", "Philippines"],
  // Africa
  ["Nairobi", "NBO", "Jomo Kenyatta Intl", "Kenya"],
  ["Johannesburg", "JNB", "O.R. Tambo Intl", "South Africa"],
  ["Lagos", "LOS", "Murtala Muhammed Intl", "Nigeria"],
  ["Casablanca", "CMN", "Mohammed V Intl", "Morocco"],
  ["Addis Ababa", "ADD", "Bole Intl", "Ethiopia"],
  // Oceania and Americas
  ["Sydney", "SYD", "Kingsford Smith", "Australia"],
  ["Melbourne", "MEL", "Tullamarine", "Australia"],
  ["Mexico City", "MEX", "Benito Juárez Intl", "Mexico"],
  ["Cancún", "CUN", "Cancún Intl", "Mexico"],
  ["São Paulo", "GRU", "Guarulhos Intl", "Brazil"],
];

export const AIRPORTS = RAW.map(([city, code, name, country]) => ({
  city,
  code,
  name,
  country,
  display: `${city} (${code})`,
}));

// Shown when the field is focused and empty.
const POPULAR_CODES = ["LHE", "KHI", "ISB", "JFK", "LHR", "DXB", "JED", "IST"];
export const POPULAR = POPULAR_CODES.map((c) => AIRPORTS.find((a) => a.code === c)).filter(Boolean);

const clean = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// Ranks: exact code, code prefix, city prefix, word prefix, anything containing the text.
export function searchAirports(query, limit = 8, popularCodes = null) {
  const q = clean(query || "");
  if (!q) {
    const custom = popularCodes ? popularCodes.map((c) => AIRPORTS.find((a) => a.code === c)).filter(Boolean) : [];
    return (custom.length ? custom : POPULAR).slice(0, limit);
  }
  const scored = [];
  for (const a of AIRPORTS) {
    const code = a.code.toLowerCase();
    const city = clean(a.city);
    const name = clean(a.name);
    const country = clean(a.country);
    let score = 0;
    if (code === q) score = 100;
    else if (city === q) score = 90;
    else if (city.startsWith(q)) score = 80;
    else if (code.startsWith(q)) score = 75;
    else if (city.split(" ").some((w) => w.startsWith(q))) score = 60;
    else if (name.includes(q)) score = 50;
    else if (country.startsWith(q)) score = 40;
    else if (city.includes(q) || country.includes(q)) score = 30;
    if (score) scored.push([score, a]);
  }
  return scored.sort((x, y) => y[0] - x[0] || x[1].city.localeCompare(y[1].city)).slice(0, limit).map((s) => s[1]);
}
