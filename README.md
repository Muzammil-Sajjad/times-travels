# Times Travel (timestravelsus.com)

Next.js (App Router), JavaScript only, no backend. Focus: **Air tickets, Hotels, Holidays**.

Every form opens one shared "Almost done" dialog where the visitor adds a name and chooses how to send the
request: WhatsApp, email, or phone. Nothing is stored on the website.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before launch

1. Open `lib/config.js` and set `whatsapp` (digits only, with country code), `phoneTel`, `phoneDisplay`, email, address and hours.
2. Replace the placeholder reviews, stats and the About page text.
3. Edit destinations, holidays, hotel cities and routes in the same file to match what you really sell.
4. Add real photos (see below), then deploy to Vercel and point timestravelsus.com at it.

## Using real photos

The site ships with illustrated skyline scenes so it works with no photo files.
To use photos, put them in `public/images/` and set the paths in `lib/config.js`:

```js
export const IMAGES = {
  hero: "/images/hero.jpg",           // wide, at least 2000px
  destinations: {
    dubai: "/images/dubai.jpg",       // one per destination slug, 4:3 works best
    paris: "/images/paris.jpg",
  },
};
```

Any destination without a photo keeps its illustration.

## Pages

- `/` hero with search tabs, three services, stats, destinations, trip finder, holidays, hotels, how it works, reviews, FAQ
- `/flights`, `/hotels`, `/holidays` the three services
- `/destinations` and `/destinations/[slug]` guides with best months, itinerary, where to stay and a quote form
- `/about`, `/contact`, plus sitemap and robots
