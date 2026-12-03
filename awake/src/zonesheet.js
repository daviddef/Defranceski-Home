/* "What do I call this time?" For one place and one meeting: the same moment in the zones people actually say (UTC/GMT, US Eastern,
 * Central, Mountain, Pacific, UK, Europe, India, Japan, Australia...), each with its abbreviation, so you can say it the way the other
 * person will hear it. Every name and offset comes from the platform's tz database through say.js; nothing is hand-typed except the
 * list of zones to show, and the labels people use for them. Pure, so it is tested without a browser. */
import { zoneNames, rangeText, dayText, AMBIGUOUS } from "./say.js?v=f8b6093654";
import { dayShift } from "./zones.js?v=f8b6093654";

/** Zones people ask about. `cc` picks the regional spelling and 12/24-hour habit (AEST in AU, 9 am in US). */
export const COMMON_ZONES = [
  { tz: "UTC", cc: "", label: "UTC (the same as GMT)" },
  { tz: "Europe/London", cc: "GB", label: "UK" },
  { tz: "Europe/Paris", cc: "FR", label: "Central Europe" },
  { tz: "America/New_York", cc: "US", label: "US Eastern" },
  { tz: "America/Chicago", cc: "US", label: "US Central" },
  { tz: "America/Denver", cc: "US", label: "US Mountain" },
  { tz: "America/Los_Angeles", cc: "US", label: "US Pacific" },
  { tz: "Asia/Kolkata", cc: "IN", label: "India" },
  { tz: "Asia/Shanghai", cc: "CN", label: "China" },
  { tz: "Asia/Tokyo", cc: "JP", label: "Japan" },
  { tz: "Australia/Sydney", cc: "AU", label: "Sydney and Melbourne" },
  { tz: "Australia/Brisbane", cc: "AU", label: "Queensland (no daylight saving)" },
  { tz: "Pacific/Auckland", cc: "NZ", label: "New Zealand" },
];

/** One row: the meeting [startMs, endMs) as `tz` says it. `relativeTo` is the zone whose date the day tag is compared with. */
export function rowFor(label, tz, cc, startMs, endMs, relativeTo) {
  const n = zoneNames(tz, cc, startMs), shift = relativeTo ? dayShift(tz, relativeTo, startMs) : 0;
  return {
    label, tz, abbr: n.abbr, long: n.long, utc: n.utc, dst: n.dst, time: rangeText(tz, cc, startMs, endMs),
    day: shift ? dayText(tz, startMs) : "", shift, ambiguous: AMBIGUOUS[n.abbr] || "",
  };
}

/** Everything the sheet shows for `place` ({ name, timeZone, country|wording }) in `places` (the whole meeting). */
export function sheetFor(place, places, startMs, endMs) {
  const cc = place.country || place.wording || "", tz = place.timeZone;
  const own = { ...rowFor(place.name, tz, cc, startMs, endMs, tz), day: dayText(tz, startMs) };
  const others = places.filter(p => p !== place && p.timeZone !== tz).map(p => rowFor(p.name, p.timeZone, p.country || p.wording || "", startMs, endMs, tz));
  const common = COMMON_ZONES.filter(c => c.tz !== tz).map(c => rowFor(c.label, c.tz, c.cc, startMs, endMs, tz));
  return { own, others, common };
}

const SAY = ["UTC (the same as GMT)", "US Eastern", "US Central", "US Mountain", "US Pacific"];
/** One line to paste: "10:00–11:00 AEST = 00:00–01:00 UTC = 7:00–8:00 pm EST (Wed 2 Dec) = ...". Day tags only where the date differs. */
export function sayLine(sheet) {
  const part = r => `${r.time} ${r.abbr}${r.shift ? ` (${r.day})` : ""}`;
  return [part({ ...sheet.own, shift: 0 }), ...SAY.map(l => sheet.common.find(r => r.label === l)).filter(Boolean).map(part)].join(" = ");
}
