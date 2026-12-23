export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Turns a 12-value month score list into text like "Nov to Mar" for the months scored 3.
export function bestMonths(scores) {
  const best = scores.map((v, i) => (v === 3 ? i : -1)).filter((i) => i >= 0);
  if (!best.length) return "Year-round";
  // Find the start of the run (a best month whose previous month is not best), wrapping around the year.
  const isBest = (i) => scores[(i + 12) % 12] === 3;
  let start = best.find((i) => !isBest(i - 1));
  if (start === undefined) return "Year-round";
  let end = start;
  while (isBest(end + 1) && (end + 1) % 12 !== start) end += 1;
  const s = MONTHS[start];
  const e = MONTHS[end % 12];
  return s === e ? s : `${s} to ${e}`;
}

export const BUDGET_LABEL = { 1: "Value", 2: "Comfort", 3: "Premium" };

// 1299 -> "$1,299". All prices on the site are US dollars.
export function formatUSD(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}
