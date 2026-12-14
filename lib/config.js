// ─── Edit this file to change business details across the whole site ───

export const SITE = {
  name: "Times Travel",
  domain: "timestravelsus.com",
  url: "https://timestravelsus.com",
  est: 1985,
  tagline: "Air tickets, hotels and holidays from a travel agency trusted since 1985.",
  // WhatsApp number: international format, digits only (no +, spaces or dashes).
  whatsapp: "923264055261",
  phoneTel: "+923264055261", // used for tap-to-call
  phoneDisplay: "+92 326 4055261",
  email: "info@timestravelsus.com",
  address: "Times Travels LLC 5900 BALCONES DR STE 100 AUSTIN TEXAS 78731-4298 USA",
  hours: "Mon–Sat, 9:00 am – 7:00 pm",
};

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
];

// Numbers shown in the stats strip. Replace with your real figures.
export const STATS = [
  { value: new Date().getFullYear() - 1985, suffix: "", label: "years in business" },
  { value: 50, suffix: "+", label: "destinations arranged" },
  { value: 10000, suffix: "+", label: "trips booked" },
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

export const HOLIDAYS = [
  { name: "Dubai city break", type: "City", dest: "dubai", days: "5 days", includes: ["Return flights", "4-star hotel", "Desert safari", "Airport transfers"], badge: "Short trip" },
  { name: "Turkey in 8 days", type: "City", dest: "istanbul", days: "8 days", includes: ["Return flights", "Hotels in both regions", "Balloon ride", "Internal flight"], badge: "Best seller" },
  { name: "Maldives honeymoon", type: "Beach", dest: "maldives", days: "6 days", includes: ["Return flights", "Resort stay", "Speedboat or seaplane", "Candlelight dinner"], badge: "Romance" },
  { name: "Northern Pakistan tour", type: "Adventure", dest: "northern-pakistan", days: "10 days", includes: ["Private car and driver", "Local guide", "Hotels", "Breakfast daily"], badge: "Seasonal" },
  { name: "Malaysia and Singapore", type: "Family", dest: "kuala-lumpur", days: "9 days", includes: ["Return flights", "Hotels", "Theme park tickets", "City tours"], badge: "Family pick" },
  { name: "Paris long weekend", type: "City", dest: "paris", days: "4 days", includes: ["Return flights", "Central hotel", "Seine cruise", "Museum pass"], badge: "Weekend" },
  { name: "London family trip", type: "Family", dest: "london", days: "7 days", includes: ["Return flights", "Family room", "Day trip", "Oyster travel card"], badge: "Family pick" },
  { name: "Lahore family visit", type: "Family", dest: "lahore", days: "Flexible", includes: ["Flexible-date flights", "Hotel for part of the stay", "Airport pickup", "Extra baggage options"], badge: "Flexible" },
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

export const REVIEWS = [
  { name: "Customer name", trip: "Return flight, USA to Lahore", text: "Replace this with a real review. Short and specific works best." },
  { name: "Customer name", trip: "Hotel booking, Istanbul", text: "Replace this with a real review. Mention what was easy or what went well." },
  { name: "Customer name", trip: "Family holiday, Dubai", text: "Replace this with a real review from a recent customer." },
  { name: "Customer name", trip: "Holiday package, Maldives", text: "Replace this with a real review about a holiday package." },
];

// Row of short reassurance points under the search widget. Only keep claims you can honor.
export const SEARCH_TRUST = [
  { icon: "tag", text: "Best price guarantee" },
  { icon: "shield", text: "Secure booking" },
  { icon: "headset", text: "24/7 travel support" },
  { icon: "doc", text: "Flexible options" },
];
