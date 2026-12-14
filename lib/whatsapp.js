import { SITE } from "./config";

export function waLink(message = "") {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${SITE.whatsapp}${text}`;
}

export function mailLink(subject, body) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildMessage(title, lines, name, phone, email) {
  const out = [`Hello Times Travels, ${title}.`, ...lines];
  if (name) out.push(`Name: ${name}`);
  if (email) out.push(`Email: ${email}`);
  if (phone) out.push(`Phone: ${phone}`);
  return out.join("\n");
}

export const GENERAL = "Hello Times Travels, I would like help planning a trip.";
