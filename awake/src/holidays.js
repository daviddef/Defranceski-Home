/* Public holidays, from the per-country files built by scripts/build-holidays.py (Nager.Date, MIT), fetched when a country is in use.
 *
 * A place here has a country and a zone but no region, so a holiday carries how widely it applies: "n" the whole country, "m" most
 * regions, "r" some regions. Only "n" counts as a day off in the planning; the others are shown and worded as regional. Years
 * covered are 2026 to 2028; a date outside them says "not listed", never "no holiday". School terms and breaks are not held. */
import { partsAt } from "./zones.js?v=b534ff9390";

const docs = new Map();                              // country code -> Promise<doc|null>, one fetch per country per session

export const keyOf = (y, mo, d) => `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export function loadHolidays(cc, { base = "./data/holidays/", fetchImpl = fetch } = {}) {
  cc = String(cc || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return Promise.resolve(null);
  if (!docs.has(cc)) docs.set(cc, fetchImpl(`${base}${cc}.json`).then(r => (r.ok ? r.json() : null)).then(j => (j && j.days ? j : null)).catch(() => null));
  return docs.get(cc);
}

/** {name, level} for that calendar day in that doc, or null. */
export function holidayOn(doc, y, mo, d) {
  const h = doc && doc.days && doc.days[keyOf(y, mo, d)];
  return h ? { name: h[0], level: h[1] } : null;
}

/** The holiday on the local day of instant `ms` in zone `tz`. */
export function holidayAt(doc, tz, ms) { const p = partsAt(tz, ms); return holidayOn(doc, p.y, p.mo, p.d); }

/** The next `n` holidays on or after the local day of `ms`, whole-country first: [{date, name, level}]. */
export function nextHolidays(doc, tz, ms, n = 3) {
  if (!doc || !doc.days) return [];
  const p = partsAt(tz, ms), from = keyOf(p.y, p.mo, p.d);
  return Object.entries(doc.days).filter(([k, v]) => k >= from && v[1] !== "r").slice(0, n).map(([date, v]) => ({ date, name: v[0], level: v[1] }));
}

export const LEVEL_WORDS = { n: "Public holiday", m: "Public holiday in most regions", r: "Holiday in some regions" };

export const _forget = () => docs.clear();
