import { SITE, DESTINATIONS } from "@/lib/config";

export default function sitemap() {
  const pages = ["", "/flights", "/hotels", "/holidays", "/destinations", "/about", "/contact", "/privacy-policy", "/terms-and-conditions", "/refund-policy"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() })),
    ...DESTINATIONS.map((d) => ({ url: `${SITE.url}/destinations/${d.slug}`, lastModified: new Date() })),
  ];
}
