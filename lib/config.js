// ─── Edit this file to change business details across the whole site ───

export const SITE = {
  name: "Times Travels",
  legalName: "Times Travels LLC",
  domain: "timestravelsus.com",
  url: "https://timestravelsus.com",
  tagline: "Air tickets, hotels and holidays from Austin, Texas. Quotes are free and prices are shown in US dollars.",
  currency: "USD",
  email: "info@timestravelsus.com",
  hours: "Mon–Sat, 9:00 am – 7:00 pm (Central Time)",

  // US business phone. Leave both empty until you have a verified US number: every
  // "Call us" button and phone line on the site then hides itself automatically.
  // Example: phoneTel: "+15125550123", phoneDisplay: "+1 (512) 555-0123"
  phoneTel: "",
  phoneDisplay: "",

  // WhatsApp number: international format, digits only (no +, spaces or dashes).
  whatsapp: "923264055261",
};

// Official US business address (shown in the footer, contact page, About page and legal pages).
export const ADDRESS = {
  line1: "5900 Balcones Drive, Suite 100",
  city: "Austin",
  state: "Texas",
  zip: "78731",
  country: "USA",
};
export const ADDRESS_ONE_LINE = `${ADDRESS.line1}, ${ADDRESS.city}, ${ADDRESS.state} ${ADDRESS.zip}, ${ADDRESS.country}`;

// Two separate chapters. Keep them clearly apart: the London agency is history,
// Times Travels LLC is the current US company that sells and services bookings on this website.
export const HISTORY = {
  heritage: {
    name: "Times Travel",
    place: "London, United Kingdom",
    year: 1985,
    summary: "Times Travel was founded in London in 1985 as a travel agency.",
    // Add real milestones here (short, factual). They appear on the About page timeline.
    points: [],
  },
  llc: {
    name: "Times Travels LLC",
    place: "Austin, Texas, USA",
    year: 2026,
    summary: "Times Travels LLC is a newly established limited liability company based in Austin, Texas. It is a separate US company, and it is the company that sells and services every booking made on this website.",
    points: [
      "Based in Austin, Texas",
      "Prices quoted and charged in US dollars (USD)",
      "US customer support and US business address",
    ],
  },
  // One sentence explaining how the two are connected. Confirm the exact wording with your attorney.
  relationship: "Times Travels LLC carries forward the Times Travel name. The London agency and Times Travels LLC are separate businesses, and bookings made on this website are contracts with Times Travels LLC only.",
};

// Company registration details. ONLY fill in numbers you have checked against the official record
// (for example Texas Secretary of State SOSDirect). Empty values are not shown on the website.
export const COMPANY = {
  legalName: "Times Travels LLC",
  entityType: "Limited liability company",
  stateOfFormation: "", // for example "Texas"
  formationDate: "", // for example "January 15, 2026"
  registrationNumber: "", // state filing / SOS file number
  registrationAuthority: "", // for example "Texas Secretary of State"
  // Seller of Travel registrations (California, Florida, Hawaii and Washington require them when you sell to their residents).
  sellerOfTravel: [
    // { state: "California", number: "" },
    // { state: "Florida", number: "" },
  ],
  // Industry accreditations, only if you really hold them.
  accreditations: [
    // { name: "IATA", number: "" },
    // { name: "ARC", number: "" },
  ],
};

// Social profiles. Paste full https:// links. Icons with an empty link are hidden, so nothing points nowhere.
export const SOCIAL = {
  facebook: "",
  instagram: "",
  x: "",
  linkedin: "",
  youtube: "",
  tiktok: "",
};

export const LEGAL_UPDATED = "December 22, 2026";

// Optional real media. Put files in /public/media (video) and /public/images (photos), then set the paths.
// While a value is null, the site shows its built-in illustrated scenes instead.
// Full instructions are in MEDIA-GUIDE.md.
export const IMAGES = {
  // Hero video: an MP4 is enough. Add a WebM too if you want smaller files in Chrome and Firefox.
  heroVideo: "/media/hero.mp4", // for example "/media/hero.mp4"
  heroVideoWebm: null, // for example "/media/hero.webm"
  // Hero photo. Used as the poster while the video loads, and on its own if there is no video.
  hero: null, // for example "/images/hero.jpg"
  // One photo per destination slug. Any slug left out keeps its illustration.
  destinations: {
    dubai: "/images/dubai.jpg",
    paris: "/images/paris.jpg",
    istanbul: "/images/istanbul.jpg",
    "northern-pakistan": "/images/northern-pakistan.jpg",
    "kuala-lumpur": "/images/kuala-lumpur.jpg",
    london: "/images/london.jpg",
    maldives: "/images/maldives.jpg",
    lahore: "/images/lahore.jpg",
  },
};

export const NAV = [
  { href: "/flights", label: "Air tickets" },
  { href: "/hotels", label: "Hotels" },
  { href: "/holidays", label: "Holidays" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact Us" },
];

// Facts shown in the stats strip. Plain text, so nothing counts up or animates.
export const STATS = [
  { value: "1985", label: "Times Travel founded in London" },
  { value: "2026", label: "Times Travels LLC founded in Austin, Texas" },
  { value: "3", label: "services: air tickets, hotels, holidays" },
];

export const SERVICES = [
  {
    key: "air", title: "Air tickets", href: "/flights", icon: "plane",
    text: "One-way, return and multi-city fares on major airlines, with fare rules explained before you pay.",
    points: ["Compare direct and one-stop fares", "Flexible-date searches", "Extra baggage and seat help"],
  },
  {
    key: "hotels", title: "Hotels", href: "/hotels", icon: "bed",
    text: "City hotels, beach resorts and family suites in the right neighborhood, confirmed in writing.",
    points: ["Hotels matched to your budget", "Advice on which area to stay in", "Family rooms and long stays"],
  },
  {
    key: "holidays", title: "Holidays", href: "/holidays", icon: "palm",
    text: "Flights, hotel and transfers bundled into one trip, for families, couples and friends.",
    points: ["Ready-made and custom trips", "Tours, transfers and activities", "One contact for the whole trip"],
  },
];

// months: 12 values (Jan to Dec). 0 = avoid, 1 = fair, 2 = good, 3 = best.
export const DESTINATIONS = [
  {
    slug: "dubai", art: "dubai", name: "Dubai", country: "United Arab Emirates", region: "Middle East",
    tagline: "Skyscrapers, desert and beaches in one short flight.",
    blurb: "Dubai suits first-time travelers and repeat visitors alike. Days can be spent in malls, on beaches or out in the dunes, and the airport connects to almost everywhere.",
    duration: "4 to 7 days", budget: 2, vibes: ["city", "family", "beach"],
    months: [3, 3, 3, 2, 1, 0, 0, 0, 1, 2, 3, 3],
    highlights: ["Burj Khalifa observation deck", "Desert safari with dinner", "Dubai Marina and JBR beach", "Old Dubai souks and abra ride"],
    itinerary: ["Arrive, hotel check-in, evening at Dubai Marina", "Burj Khalifa, Dubai Mall and the fountain show", "Desert safari with dune drive and dinner", "Old Dubai, gold and spice souks, departure"],
  },
  {
    slug: "paris", art: "paris", name: "Paris", country: "France", region: "Europe",
    tagline: "Cafés, museums and the Eiffel Tower after dark.",
    blurb: "Paris works as a long weekend or a full week. We pair flights with hotels near the Metro so days are spent seeing the city, not commuting.",
    duration: "4 to 7 days", budget: 3, vibes: ["city", "culture", "romantic"],
    months: [1, 1, 2, 3, 3, 3, 2, 2, 3, 2, 1, 1],
    highlights: ["Eiffel Tower at sunset", "The Louvre", "Seine river cruise", "Day trip to Versailles"],
    itinerary: ["Arrive, café stop and Seine walk", "Louvre and Tuileries Garden", "Montmartre and Sacré-Cœur", "Day trip to Versailles, departure"],
  },
  {
    slug: "istanbul", art: "istanbul", name: "Istanbul and Cappadocia", country: "Türkiye", region: "Europe",
    tagline: "Domes, bazaars and balloons at sunrise.",
    blurb: "Spend a few days among mosques, palaces and the Bosphorus, then fly to Cappadocia for valley hikes and an early balloon ride.",
    duration: "7 to 9 days", budget: 2, vibes: ["culture", "city", "adventure"],
    months: [1, 1, 2, 3, 3, 2, 2, 2, 3, 3, 2, 1],
    highlights: ["Hagia Sophia and Blue Mosque", "Bosphorus boat cruise", "Hot air balloon over Cappadocia", "Grand Bazaar and Spice Bazaar"],
    itinerary: ["Arrive in Istanbul, Sultanahmet walk", "Old city sights and Bosphorus cruise", "Fly to Cappadocia, valley tour", "Sunrise balloon ride, return flight"],
  },
  {
    slug: "northern-pakistan", art: "mountains", name: "Northern Pakistan", country: "Pakistan", region: "Pakistan",
    tagline: "Hunza, Skardu and Naran in a private car with a guide.",
    blurb: "Mountain valleys, turquoise lakes and old forts. Routes depend on the season, and we plan around road conditions.",
    duration: "8 to 12 days", budget: 1, vibes: ["adventure", "family", "culture"],
    months: [0, 0, 1, 2, 3, 3, 3, 3, 3, 2, 0, 0],
    highlights: ["Attabad Lake and Passu Cones", "Baltit and Altit forts", "Shangrila Lake in Skardu", "Saif ul Malook near Naran"],
    itinerary: ["Fly to Islamabad, drive toward Naran", "Lake Saif ul Malook, overnight in Naran", "Drive the Karakoram route to Hunza", "Forts, Attabad Lake and return"],
  },
  {
    slug: "kuala-lumpur", art: "towers", name: "Kuala Lumpur and Singapore", country: "Malaysia and Singapore", region: "Asia",
    tagline: "Two cities, great food and easy travel between them.",
    blurb: "A relaxed city trip with night markets in Kuala Lumpur, Gardens by the Bay in Singapore and plenty of halal food options throughout.",
    duration: "7 to 10 days", budget: 2, vibes: ["city", "family", "culture"],
    months: [2, 2, 2, 2, 2, 3, 3, 2, 1, 1, 1, 2],
    highlights: ["Petronas Towers at night", "Batu Caves", "Gardens by the Bay", "Sentosa Island"],
    itinerary: ["Arrive in Kuala Lumpur, evening food street", "City tour, towers and Batu Caves", "Fly to Singapore, Marina Bay walk", "Gardens by the Bay and Sentosa"],
  },
  {
    slug: "london", art: "london", name: "London", country: "United Kingdom", region: "Europe",
    tagline: "Museums, markets and family visits.",
    blurb: "Whether you are visiting relatives or sightseeing, we can match flights with central hotels and day trips to Windsor, Oxford or Cambridge.",
    duration: "5 to 10 days", budget: 3, vibes: ["city", "culture", "family"],
    months: [1, 1, 2, 3, 3, 3, 3, 3, 3, 2, 1, 1],
    highlights: ["Tower of London", "British Museum (free entry)", "Thames walk to Big Ben", "Day trip to Oxford"],
    itinerary: ["Arrive, settle in, evening walk along the Thames", "Westminster, Buckingham Palace and the London Eye", "Museums and Borough Market", "Day trip to Windsor or Oxford"],
  },
  {
    slug: "maldives", art: "maldives", name: "Maldives", country: "Maldives", region: "Asia",
    tagline: "Overwater villas and clear lagoons for honeymoons and anniversaries.",
    blurb: "Resorts range from simple guesthouses to private-island villas. Tell us your budget and we match you with the right island.",
    duration: "4 to 7 nights", budget: 3, vibes: ["beach", "romantic"],
    months: [3, 3, 3, 3, 1, 1, 1, 1, 1, 2, 2, 3],
    highlights: ["Overwater or beach villa", "Snorkeling on house reef", "Sunset dolphin cruise", "Seaplane or speedboat transfer"],
    itinerary: ["Arrive in Malé, transfer to resort", "Snorkeling and free beach day", "Sunset cruise and dinner on the sand", "Spa morning, transfer back to Malé"],
  },
  {
    slug: "lahore", art: "lahore", name: "Lahore", country: "Pakistan", region: "Pakistan",
    tagline: "Family visits, food streets and Mughal landmarks.",
    blurb: "Most of our Lahore bookings are family visits. Tell us your dates and baggage needs and we compare direct and one-stop fares.",
    duration: "2 to 6 weeks", budget: 1, vibes: ["family", "culture", "city"],
    months: [3, 3, 3, 2, 0, 0, 0, 1, 2, 3, 3, 3],
    highlights: ["Badshahi Mosque and Lahore Fort", "Food Street near the Fort", "Shalimar Gardens", "Wagah border ceremony"],
    itinerary: ["Arrive and rest after the flight", "Walled City, fort and mosque", "Gardens and local markets", "Day trip to Wagah border"],
  },
];

export const REGIONS = ["All", "Middle East", "Asia", "Europe", "Pakistan"];

// Add price: 1299 (US dollars, per person) to any holiday to show "From $1,299 per person".
// With price: null the card shows "Request price" instead. Never leave a placeholder number in.
export const HOLIDAYS = [
  { name: "Dubai city break", type: "City", dest: "dubai", days: "5 days", includes: ["Return flights", "4-star hotel", "Desert safari", "Airport transfers"], badge: "Short trip", price: null },
  { name: "Turkey in 8 days", type: "City", dest: "istanbul", days: "8 days", includes: ["Return flights", "Hotels in both regions", "Balloon ride", "Internal flight"], badge: "Best seller", price: null },
  { name: "Maldives honeymoon", type: "Beach", dest: "maldives", days: "6 days", includes: ["Return flights", "Resort stay", "Speedboat or seaplane", "Candlelight dinner"], badge: "Romance", price: null },
  { name: "Northern Pakistan tour", type: "Adventure", dest: "northern-pakistan", days: "10 days", includes: ["Private car and driver", "Local guide", "Hotels", "Breakfast daily"], badge: "Seasonal", price: null },
  { name: "Malaysia and Singapore", type: "Family", dest: "kuala-lumpur", days: "9 days", includes: ["Return flights", "Hotels", "Theme park tickets", "City tours"], badge: "Family pick", price: null },
  { name: "Paris long weekend", type: "City", dest: "paris", days: "4 days", includes: ["Return flights", "Central hotel", "Seine cruise", "Museum pass"], badge: "Weekend", price: null },
  { name: "London family trip", type: "Family", dest: "london", days: "7 days", includes: ["Return flights", "Family room", "Day trip", "Oyster travel card"], badge: "Family pick", price: null },
  { name: "Lahore family visit", type: "Family", dest: "lahore", days: "Flexible", includes: ["Flexible-date flights", "Hotel for part of the stay", "Airport pickup", "Extra baggage options"], badge: "Flexible", price: null },
];
export const HOLIDAY_TYPES = ["All", "City", "Beach", "Adventure", "Family"];

export const FLIGHT_ROUTES = [
  



    // UAE
  { from: "Chicago (ORD)", to: "Dubai (DXB)" },
  { from: "New York (JFK)", to: "Abu Dhabi (AUH)" },
  { from: "London (LHR)", to: "Dubai (DXB)" },



  // India
  { from: "New York (JFK)", to: "Delhi (DEL)" },
  { from: "Chicago (ORD)", to: "Mumbai (BOM)" },
  { from: "San Francisco (SFO)", to: "Bengaluru (BLR)" },

  // Bangladesh
  { from: "New York (JFK)", to: "Dhaka (DAC)" },
  { from: "London (LHR)", to: "Dhaka (DAC)" },



  // Pakistan
  { from: "New York (JFK)", to: "Lahore (LHE)" },
  { from: "New York (JFK)", to: "Karachi (KHI)" },
  { from: "Houston (IAH)", to: "Islamabad (ISB)" },

  

  

  // Saudi Arabia
  { from: "New York (JFK)", to: "Jeddah (JED)" },
  { from: "Washington (IAD)", to: "Riyadh (RUH)" },
  { from: "London (LHR)", to: "Medina (MED)" },

  // United Kingdom
  { from: "New York (JFK)", to: "London (LHR)" },
  { from: "Los Angeles (LAX)", to: "Manchester (MAN)" },

  // France
  { from: "New York (JFK)", to: "Paris (CDG)" },
  { from: "Chicago (ORD)", to: "Paris (CDG)" },

  // Germany
  { from: "New York (JFK)", to: "Frankfurt (FRA)" },
  { from: "Chicago (ORD)", to: "Munich (MUC)" },

  // Turkey
  { from: "Los Angeles (LAX)", to: "Istanbul (IST)" },
  { from: "New York (JFK)", to: "Istanbul (IST)" },

  // China
  { from: "New York (JFK)", to: "Shanghai (PVG)" },
  { from: "Los Angeles (LAX)", to: "Beijing (PEK)" },
  { from: "San Francisco (SFO)", to: "Hong Kong (HKG)" },

  // Japan
  { from: "Los Angeles (LAX)", to: "Tokyo (NRT)" },
  { from: "New York (JFK)", to: "Tokyo (HND)" },

  // South Korea
  { from: "Los Angeles (LAX)", to: "Seoul (ICN)" },
  { from: "New York (JFK)", to: "Seoul (ICN)" },

  // Singapore
  { from: "New York (JFK)", to: "Singapore (SIN)" },
  { from: "Los Angeles (LAX)", to: "Singapore (SIN)" },

  // Thailand
  { from: "New York (JFK)", to: "Bangkok (BKK)" },

  // Australia
  { from: "Los Angeles (LAX)", to: "Sydney (SYD)" },
  { from: "San Francisco (SFO)", to: "Melbourne (MEL)" },

  // Canada
  { from: "New York (JFK)", to: "Toronto (YYZ)" },
  { from: "Los Angeles (LAX)", to: "Vancouver (YVR)" },

  // Qatar
  { from: "New York (JFK)", to: "Doha (DOH)" },

  // Egypt
  { from: "New York (JFK)", to: "Cairo (CAI)" },

  // Italy
  { from: "New York (JFK)", to: "Rome (FCO)" },

  // Spain
  { from: "Miami (MIA)", to: "Madrid (MAD)" }

];

export const FLIGHT_PERKS = [
  { title: "Fare rules in plain words", text: "Before you pay, we explain changes, cancellations and baggage for that exact fare." },
  { title: "Flexible dates", text: "Not sure when to fly? Give us a range and we look for the cheaper days." },
  { title: "Group and family bookings", text: "Booking for five or fifty? We keep everyone on the same flights." },
  { title: "Help after booking", text: "Name corrections, date changes and delays: contact us instead of an airline queue." },
];

export const HOTEL_TYPES = [
  { title: "City hotels", text: "Central, close to transit and sights, from simple 3-star to business-class.", icon: "city" },
  { title: "Beach resorts", text: "Sea view, pool and all-inclusive options for relaxed trips.", icon: "palm" },
  { title: "Family suites", text: "Connecting rooms and apartments with kitchens for longer stays.", icon: "users" },
  { title: "Luxury stays", text: "Five-star hotels and private villas for anniversaries and special trips.", icon: "star" },
];

// Where to stay in popular cities. Edit freely.
export const HOTEL_CITIES = [
  { slug: "dubai", art: "dubai", name: "Dubai", areas: ["Dubai Marina for beaches and dining", "Downtown for Burj Khalifa and the mall", "Deira for budget stays and souks"], stars: "3 to 5 stars" },
  { slug: "istanbul", art: "istanbul", name: "Istanbul", areas: ["Sultanahmet for the old city", "Beyoğlu for nightlife and food", "Şişli for shopping and business"], stars: "3 to 5 stars" },
  { slug: "london", art: "london", name: "London", areas: ["Westminster for sightseeing", "Kensington for museums and parks", "Paddington for airport trains"], stars: "3 to 5 stars" },
  { slug: "paris", art: "paris", name: "Paris", areas: ["Le Marais for walkable streets", "Latin Quarter for cafés and museums", "Near Gare de Lyon for fast trains"], stars: "3 to 5 stars" },
  { slug: "kuala-lumpur", art: "towers", name: "Kuala Lumpur", areas: ["KLCC near the Petronas Towers", "Bukit Bintang for shopping and food", "Chinatown for budget stays"], stars: "3 to 5 stars" },
  { slug: "maldives", art: "maldives", name: "Maldives", areas: ["Resort islands for full-service stays", "Local-island guesthouses for lower budgets", "Overwater villas for honeymoons"], stars: "Guesthouse to 5 stars" },
];

export const STEPS = [
  { title: "Tell us the trip", text: "Share where, when and who is travelling. A rough idea is enough." },
  { title: "Compare options", text: "We send fares, hotels or full holidays that fit, in plain language." },
  { title: "Confirm and pay", text: "Choose what suits you. Your booking is confirmed in writing." },
  { title: "Travel with support", text: "Changes, delays or questions on the way: you have a contact to reach." },
];

export const FAQ = [
  { q: "How do I get a quote?", a: "Use any form on this site. Enter your trip details, then pick how you want to send them: WhatsApp, email or phone." },
  { q: "Do I pay anything to ask for a quote?", a: "No. Quotes are free. You pay only when you choose a fare or package and confirm the booking." },
  { q: "Can you change or cancel a ticket after booking?", a: "That depends on the airline's fare rules. We check the rules before you pay and tell you what is allowed." },
  { q: "Can I book only a hotel, or only a flight?", a: "Yes. Every service can be booked on its own, or combined into a holiday." },
  { q: "Can you plan a trip for a big group?", a: "Yes. We arrange group fares and block hotel bookings for ten or more travelers." },
  { q: "How fast do you reply?", a: "During office hours we usually reply within a few minutes. Messages sent after hours are answered the next morning." },
];

// export const REVIEWS = [
//   { name: "Customer name", trip: "Return flight, USA to Lahore", text: "Replace this with a real review. Short and specific works best." },
//   { name: "Customer name", trip: "Hotel booking, Istanbul", text: "Replace this with a real review. Mention what was easy or what went well." },
//   { name: "Customer name", trip: "Family holiday, Dubai", text: "Replace this with a real review from a recent customer." },
//   { name: "Customer name", trip: "Holiday package, Maldives", text: "Replace this with a real review about a holiday package." },
// ];

export const REVIEWS = [
  {
    name: "James Whitfield",
    date: "Aug 2026",
    trip: "Maldives honeymoon",
    text: "Our consultant knew exactly which resort would suit us. Seaplane, villa, transfers, all sorted in one call. We didn't have to worry about a thing.",
    color: "#138b70",
  },
  {
    name: "Ayesha Malik",
    date: "Mar 2026",
    trip: "Umrah package",
    text: "Hotel was a short walk from the Haram, just as promised. My parents were well looked after throughout the entire journey.",
    color: "#c04b19",
  },
  {
    name: "Bertie Savan",
    date: "Jul 2026",
    trip: "Dubai family break",
    text: "Quick replies and excellent support. When our flight time changed, the team helped us rearrange everything without any stress.",
    color: "#7840dc",
  },
  {
    name: "Imran Qureshi",
    date: "Sep 2026",
    trip: "Flights to Islamabad",
    text: "I've used Times Travels for years. Honest prices, no hidden extras, and they always pick up the phone when I need help.",
    color: "#087c9b",
  },
  {
    name: "Sophie Turner",
    date: "Jun 2026",
    trip: "Sri Lanka tour",
    text: "Eleven nights, five hotels and a driver who understood exactly what we wanted to see. Everything was planned beautifully.",
    color: "#c02768",
  },
  {
    name: "Mark Den",
    date: "May 2026",
    trip: "Malta getaway",
    text: "Recently booked our Malta trip with Times Travels. The team was helpful from the beginning and made everything straightforward.",
    color: "#259c7c",
  },
  {
    name: "Fatima Hussain",
    date: "Aug 2026",
    trip: "Flights to Karachi",
    text: "Needed to fly urgently for a family emergency. They helped me find suitable seats and kept checking in on me.",
    color: "#1767cb",
  },
  {
    name: "Daniel Okafor",
    date: "Apr 2026",
    trip: "New York city break",
    text: "Great hotel in Midtown at a price I couldn't match myself. The recommendations made planning our trip much easier.",
    color: "#c04b19",
  },
  {
    name: "Hina Rashid",
    date: "Jul 2026",
    trip: "Thailand with kids",
    text: "Travelling with two little ones is never easy, but the hotel recommendations and transfers made our holiday so much easier.",
    color: "#8438df",
  },
  {
    name: "Tom Bradley",
    date: "Feb 2026",
    trip: "Kenya safari",
    text: "Saw the Big Five in three days. The whole experience was fantastic and the itinerary was thoughtfully arranged.",
    color: "#087c9b",
  },
  {
    name: "Zara Ahmed",
    date: "Sep 2026",
    trip: "Istanbul & Antalya",
    text: "Two cities, one smooth holiday. Everything was organised in advance and we could simply enjoy our time away.",
    color: "#c02768",
  },
  {
    name: "Michael Reed",
    date: "Oct 2026",
    trip: "Flights to London",
    text: "A very straightforward booking experience. Clear communication, competitive fares and helpful staff throughout.",
    color: "#138b70",
  },
];


// Row of short reassurance points under the search widget. Only keep claims you can honor.
export const SEARCH_TRUST = [
  { icon: "tag", text: "Best price guarantee" },
  { icon: "shield", text: "Secure booking" },
  { icon: "headset", text: "24/7 travel support" },
  { icon: "doc", text: "Flexible options" },
];
