/* Saying a time the way people there say it: "9:00 am EST", "15:00 CET", "Mountain Standard Time", and what that is against UTC
 * and against your own clock. Everything comes from the platform's tz database (Intl); nothing is hand-typed except the few
 * abbreviations the platform has no name for, and a note about the ones that mean different things in different countries. */
import { offsetMin, partsAt } from "./zones.js?v=b534ff9390";

const loc = (cc, ok = Intl.DateTimeFormat.supportedLocalesOf) => {
  const l = "en-" + String(cc || "").toUpperCase();
  try { return cc && ok.call(Intl.DateTimeFormat, [l]).length ? l : null; } catch { return null; }
};
const part = (locale, tz, ms, style) => {
  try { return new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: style }).formatToParts(ms).find(p => p.type === "timeZoneName").value; }
  catch { return ""; }
};
const isOffsetName = s => /^(GMT|UTC)[+\-−]/.test(s);

// Zones the platform only knows as "GMT+9" although everyone there says the abbreviation.
const COMMON_ABBR = { "Asia/Tokyo": "JST", "Asia/Seoul": "KST", "Asia/Hong_Kong": "HKT", "Asia/Singapore": "SGT", "Europe/Moscow": "MSK", "America/Sao_Paulo": "BRT", "Asia/Manila": "PHT", "Asia/Jakarta": "WIB" };

// Abbreviations that name more than one zone. The UTC offset is what settles it, so the page always prints both.
export const AMBIGUOUS = {
  CST: "US Central, China or Cuba", IST: "India, Ireland or Israel", BST: "British Summer or Bangladesh", AST: "Atlantic (Canada) or Arabia",
  EST: "US/Canada Eastern or a name sometimes used in Australia", PST: "US Pacific or Philippine", MST: "US Mountain (or Myanmar)", CDT: "US Central Daylight or Cuba",
};

export function utcLabel(min) {
  if (!min) return "UTC";
  const a = Math.abs(min), h = Math.floor(a / 60), m = a % 60;
  return "UTC" + (min < 0 ? "-" : "+") + h + (m ? ":" + String(m).padStart(2, "0") : "");
}

/** Is daylight / summer time in force at `ms`? True when the clock is on the larger of that year's two offsets. */
export function isDaylight(tz, ms) {
  const y = partsAt(tz, ms).y, a = offsetMin(tz, Date.UTC(y, 0, 1)), b = offsetMin(tz, Date.UTC(y, 6, 1));
  return a !== b && offsetMin(tz, ms) === Math.max(a, b);
}

/** { abbr, long, offsetMin, utc, dst } for a zone at an instant. `cc` picks the regional spelling (AEST in AU, MST in US). */
export function zoneNames(tz, cc, ms) {
  const off = offsetMin(tz, ms);
  let abbr = "";
  for (const l of [loc(cc), "en-US", "en-GB"]) {
    if (!l) continue;
    const s = part(l, tz, ms, "short");
    if (s && !isOffsetName(s)) { abbr = s; break; }
  }
  if (!abbr) abbr = COMMON_ABBR[tz] || utcLabel(off);
  return { abbr, long: part("en-US", tz, ms, "long") || tz, offsetMin: off, utc: utcLabel(off), dst: isDaylight(tz, ms) };
}

// Where people say "9 am" rather than "09:00". A short list on purpose: the platform answers "12-hour" for almost any en-XX tag,
// so it cannot be asked.
const TWELVE_HOUR = new Set(["US", "CA", "AU", "NZ", "IN", "PK", "BD", "PH"]);
const uses12h = cc => TWELVE_HOUR.has(String(cc || "").toUpperCase());

/** "9:00 am" or "15:00", in the way that country writes the clock. */
export function timeText(tz, cc, ms) {
  const p = partsAt(tz, ms), mm = String(p.mi).padStart(2, "0");
  if (!uses12h(cc)) return String(p.h).padStart(2, "0") + ":" + mm;
  return `${p.h % 12 || 12}:${mm} ${p.h < 12 ? "am" : "pm"}`;
}
/** A range, sharing the am/pm where it can: "9:00–10:00 am", "11:30 am – 12:30 pm", "15:00–16:00". */
export function rangeText(tz, cc, a, b) {
  const x = timeText(tz, cc, a), y = timeText(tz, cc, b);
  const mx = / (am|pm)$/.exec(x), my = / (am|pm)$/.exec(y);
  return mx && my && mx[1] === my[1] ? x.replace(mx[0], "") + "–" + y : x + (mx ? " – " : "–") + y;
}
export const dayText = (tz, ms, long = false) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: long ? "long" : "short", day: "numeric", month: long ? "long" : "short" }).format(ms);

/** How `tz` sits against the reference clock: ahead or behind by how much, and the sum to do. */
export function relation(tz, anchorTz, anchorName, ms) {
  const d = offsetMin(tz, ms) - offsetMin(anchorTz, ms);
  if (tz === anchorTz || d === 0) return { diffMin: 0, text: tz === anchorTz ? `${anchorName} is the reference clock` : `same time as ${anchorName}`, sum: "" };
  const h = Math.abs(d) / 60, hs = Number.isInteger(h) ? String(h) : h.toFixed(2).replace(/0$/, "");
  return d > 0
    ? { diffMin: d, text: `${hs} h ahead of ${anchorName}`, sum: `add ${hs} h to ${anchorName}'s time` }
    : { diffMin: d, text: `${hs} h behind ${anchorName}`, sum: `take ${hs} h from ${anchorName}'s time` };
}

/** One person's line, ready to say or paste: "Mon 7 Dec, 9:00–10:00 am EST (UTC-5)". */
export function lineFor(p, startMs, endMs, withDay = true) {
  const c = p.country || p.wording, n = zoneNames(p.timeZone, c, startMs);
  return `${withDay ? dayText(p.timeZone, startMs) + ", " : ""}${rangeText(p.timeZone, c, startMs, endMs)} ${n.abbr} (${n.utc})`;
}

/** The message you can paste into chat or an invite. */
export function messageFor(places, startMs, endMs, durMin, link) {
  const anchorDay = places.length ? dayText(places[0].timeZone, startMs) : "";
  const len = durMin % 60 === 0 ? `${durMin / 60} hour${durMin === 60 ? "" : "s"}` : `${durMin} min`;
  const out = [`Meeting, ${len}. Times as each place says them:`];
  for (const p of places) {
    const day = dayText(p.timeZone, startMs);
    out.push(`• ${p.name}: ${lineFor(p, startMs, endMs, day !== anchorDay)}`);
  }
  if (link) out.push("", link);
  return out.join("\n");
}
