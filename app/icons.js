// DEALPULSE product icons — original inline SVG line drawings, one per product
// type. No product photos, no scraped images, no hotlinks: the site loads zero
// external assets, so these icons are the only visuals a card needs.

const WRAP = (inner) =>
  `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  headphones: WRAP(
    `<path d="M10 30v-5a14 14 0 0 1 28 0v5"/><rect x="7" y="28" width="6" height="13" rx="3"/><rect x="35" y="28" width="6" height="13" rx="3"/>`,
  ),
  speaker: WRAP(
    `<rect x="8" y="18" width="32" height="12" rx="4"/><circle cx="16" cy="24" r="2.5"/><circle cx="32" cy="24" r="2.5"/><path d="M22 24h4"/>`,
  ),
  tv: WRAP(
    `<rect x="6" y="9" width="36" height="25" rx="2"/><path d="M24 34v5"/><path d="M15 39h18"/>`,
  ),
  laptop: WRAP(
    `<rect x="10" y="9" width="28" height="19" rx="2"/><path d="M4 34h40"/><path d="M20 34l2-3h4l2 3"/>`,
  ),
  monitor: WRAP(
    `<rect x="7" y="7" width="34" height="25" rx="2"/><path d="M24 32v6"/><path d="M15 38h18"/>`,
  ),
  doorbell: WRAP(
    `<rect x="15" y="6" width="18" height="34" rx="7"/><circle cx="24" cy="17" r="4"/><circle cx="24" cy="29" r="1.6"/>`,
  ),
  lock: WRAP(
    `<rect x="13" y="20" width="22" height="18" rx="3"/><path d="M18 20v-5a6 6 0 0 1 12 0v5"/><circle cx="24" cy="28" r="2"/>`,
  ),
  vacuum: WRAP(
    `<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4"/><path d="M24 9a15 15 0 0 1 9 3"/><path d="M12 36a15 15 0 0 1 4-8"/>`,
  ),
  frame: WRAP(
    `<rect x="8" y="9" width="32" height="30" rx="2"/><path d="M8 30l10-9 7 7 6-5 9 8"/><circle cx="16" cy="16" r="2.5"/>`,
  ),
  airfryer: WRAP(
    `<rect x="13" y="12" width="22" height="26" rx="5"/><path d="M13 21h22"/><rect x="19" y="25" width="10" height="6" rx="2"/>`,
  ),
  coffee: WRAP(
    `<path d="M12 16h20v11a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z"/><path d="M32 19h3a4.5 4.5 0 0 1 0 9h-3"/><path d="M18 11c0-2 2-2 2-4"/><path d="M24 11c0-2 2-2 2-4"/>`,
  ),
  mixer: WRAP(
    `<rect x="14" y="9" width="20" height="8" rx="3"/><path d="M30 17v9"/><path d="M12 35h24"/><path d="M16 27h16a8 7 0 0 1-16 0z"/>`,
  ),
  watch: WRAP(
    `<rect x="17" y="12" width="14" height="24" rx="5"/><path d="M20 12V6h8v6"/><path d="M20 36v6h8v-6"/><circle cx="24" cy="24" r="4"/><path d="M24 24l2-2"/>`,
  ),
  console: WRAP(
    `<rect x="7" y="14" width="34" height="20" rx="5"/><path d="M16 14v20"/><path d="M32 14v20"/><circle cx="11.5" cy="24" r="1.4"/><circle cx="36.5" cy="24" r="1.4"/>`,
  ),
  controller: WRAP(
    `<path d="M14 14h20a6 6 0 0 1 6 6v7a5 5 0 0 1-9 3l-2.2-3h-9.6L17 30a5 5 0 0 1-9-3v-7a6 6 0 0 1 6-6z"/><path d="M17 21h6"/><path d="M20 18v6"/><circle cx="31" cy="20" r="1.3"/><circle cx="34" cy="23" r="1.3"/>`,
  ),
  wheel: WRAP(
    `<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4"/><path d="M24 9v5"/><path d="M24 34v5"/><path d="M9 24h5"/><path d="M34 24h5"/>`,
  ),
  tag: WRAP(
    `<path d="M9 9h15l13 13-15 15L9 24z"/><circle cx="18" cy="18" r="2"/>`,
  ),
};

// The DEALPULSE bolt mark, used in the header logo.
export const LOGO =
  `<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M27 4L13 27h8l-2 17 15-24h-9z"/></svg>`;

export function iconFor(deal) {
  const t = `${deal.title} ${deal.category}`.toLowerCase();
  if (t.includes("watch")) return ICONS.watch;
  if (t.includes("headphone") || t.includes("beats") || t.includes("jbl") || t.includes("xm5") || t.includes("xm6")) return ICONS.headphones;
  if (t.includes("sonos") || t.includes("echo")) return ICONS.speaker;
  if (t.includes("monitor")) return ICONS.monitor;
  if (t.includes("tv")) return ICONS.tv;
  if (t.includes("laptop") || t.includes("aspire") || t.includes("loq") || t.includes("omnibook")) return ICONS.laptop;
  if (t.includes("doorbell")) return ICONS.doorbell;
  if (t.includes("lock")) return ICONS.lock;
  if (t.includes("vacuum") || t.includes("roborock")) return ICONS.vacuum;
  if (t.includes("photo frame")) return ICONS.frame;
  if (t.includes("air fryer") || t.includes("oven")) return ICONS.airfryer;
  if (t.includes("coffee") || t.includes("keurig")) return ICONS.coffee;
  if (t.includes("mixer")) return ICONS.mixer;
  if (t.includes("switch")) return ICONS.console;
  if (t.includes("controller") || t.includes("dualsense")) return ICONS.controller;
  if (t.includes("wheel") || t.includes("g29")) return ICONS.wheel;
  return ICONS.tag;
}
