// DEALPULSE deal math — every number on the site comes from here, computed from
// the raw price / was in data.js. Nothing is stored twice, so the card, the
// detail page, the stats and the rankings can never disagree.
//
// RANKING METHOD (also shown in short on the Top Deals page):
//   trustWeight: TRUE DEAL = 1, CHECK PRICE = 0.6, WEAK DEAL = 0.3.
//   score = discount% x trustWeight; ties go to the larger savings in dollars.
//   Best Overall        = highest score of all deals.
//   Biggest Verified Discount = highest discount% among TRUE DEAL deals.
//   Best Electronics / Best Gaming / Best Home
//                       = highest score in that category ("Home" = Home & Kitchen).
//                       An empty category shows "No deals in this category yet."
//   Best Value          = largest savings in dollars among TRUE DEAL deals.
// A small discount % can still win on trust: e.g. the Switch 2 bundle is only 9%
// off, but the $79.99 game is effectively free — its TRUE DEAL weight keeps it
// honest instead of punishing it for a low percentage.

export const TRUST_WEIGHT = { "TRUE DEAL": 1, "CHECK PRICE": 0.6, "WEAK DEAL": 0.3 };

// Discount %, rounded to a whole number: round((1 - price / was) * 100).
// The +1e-9 corrects one IEEE-754 artifact: (1 - 170/400) * 100 is exactly
// 57.5 in decimal, but the float stores it as 57.49999999999999, which a plain
// Math.round would wrongly floor to 57. No other deal sits within 1e-6 of a
// .5 boundary, so the epsilon cannot flip any other value.
export function discount(d) {
  return Math.round((1 - d.price / d.was) * 100 + 1e-9);
}

// Dollars saved, rounded to cents so float noise (e.g. 1400.0000000000002) never shows.
export function savings(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function trustWeight(d) {
  return TRUST_WEIGHT[d.trust] ?? 0.3;
}

export function score(d) {
  return discount(d) * trustWeight(d);
}

// Highest score first; ties break to the larger savings.
export function byScore(a, b) {
  return score(b) - score(a) || savings(b) - savings(a);
}

export function bestOverall(list) {
  return [...list].sort(byScore)[0] ?? null;
}

export function biggestVerified(list) {
  const verified = list.filter((d) => d.trust === "TRUE DEAL");
  return verified.sort((a, b) => discount(b) - discount(a) || savings(b) - savings(a))[0] ?? null;
}

export function bestInCategory(list, category) {
  const inCat = list.filter((d) => d.category === category);
  return inCat.length === 0 ? null : [...inCat].sort(byScore)[0];
}

export function bestValue(list) {
  const verified = list.filter((d) => d.trust === "TRUE DEAL");
  return verified.sort((a, b) => savings(b) - savings(a))[0] ?? null;
}

export function totalSavings(list) {
  return Math.round(list.reduce((sum, d) => sum + savings(d), 0) * 100) / 100;
}

export function trueDealCount(list) {
  return list.filter((d) => d.trust === "TRUE DEAL").length;
}

// Money: whole dollars print without cents ($348, $1,400); cents print with two
// decimals ($369.99, $29.95). Thousands get a comma.
export function usd(n) {
  const rounded = Math.round(n * 100) / 100;
  if (Number.isInteger(rounded)) return `$${rounded.toLocaleString("en-US")}`;
  return `$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// "2026-11-28T02:47:00Z" -> "NOV 28, 2026 · 02:47 UTC". Parsed by hand (not via
// Date) so the displayed time is exactly the recorded UTC check time.
export function checkedLabel(iso) {
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return iso;
  const [, year, month, day, hour, minute] = m;
  return `${months[Number(month) - 1]} ${Number(day)}, ${year} · ${hour}:${minute} UTC`;
}

export function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function categories(list) {
  return [...new Set(list.map((d) => d.category))];
}

export function stores(list) {
  return [...new Set(list.map((d) => d.store))];
}
