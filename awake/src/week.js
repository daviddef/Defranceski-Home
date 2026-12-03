/* The week at a glance: for each of seven days, the best start and how kind it is to everyone, so "which day this week?" is one look.
 * Pure (zones.js only): runs unchanged in the browser and in `node --test`.
 *
 * Per day it takes bestStarts' first pick (the start whose worst hour for anyone is mildest). Days are then ranked by the worst
 * hour anyone faces, then by how many people it lands on a weekend or a whole-country public holiday for (a good hour on someone's day off is a worse
 * meeting than the same hour on a Tuesday), then by the sum. The weekend is Saturday and Sunday in the person's own place, read
 * from the platform's calendar; places whose weekend differs (Friday and Saturday in some countries) are not guessed at. */
import { partsAt, zonedMidnight, bestStarts } from "./zones.js?v=7740e13ffe";

const DAY = 86400000;
const isWeekend = (tz, ms) => { const d = partsAt(tz, ms).dow; return d === "Sat" || d === "Sun"; };

/** `from` is {y, mo, d} in the anchor zone. Returns {dayMs, startMs, worst, sum, comfortable, weekend: [place indexes], past, star} per day. */
export function weekPlan(zones, anchorTz, from, durMin, { days = 7, bands, nowMs = null, holiday = null } = {}) {
  if (!zones.length) return [];
  const out = [];
  for (let k = 0; k < days; k++) {
    const t = new Date(Date.UTC(from.y, from.mo - 1, from.d + k));            // Date.UTC carries a day past the end of a month
    const dayMs = zonedMidnight(anchorTz, t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
    const b = bestStarts(zones, dayMs, durMin, 1, { bands, conflicts: () => 0 })[0];
    if (!b) continue;
    const weekend = []; zones.forEach((tz, i) => { if (isWeekend(tz, b.startMs)) weekend.push(i); });
    // `holiday(i, startMs)` says whether place i has a public holiday that local day: {name, level} or null. Only a whole-country one ("n") is a day off.
    const holidays = []; if (holiday) zones.forEach((tz, i) => { const h = holiday(i, b.startMs); if (h) holidays.push({ i, ...h }); });
    const off = new Set([...weekend, ...holidays.filter(h => h.level === "n").map(h => h.i)]);
    out.push({ dayMs, startMs: b.startMs, worst: b.worst, sum: b.sum, comfortable: b.comfortable, weekend, holidays, off: off.size, past: nowMs != null && b.startMs + durMin * 60000 <= nowMs, star: false });
  }
  const open = out.filter(d => !d.past);                                      // a start already over is not on offer
  open.sort((a, b) => a.worst - b.worst || a.off - b.off || a.sum - b.sum || a.dayMs - b.dayMs);
  if (open[0]) open[0].star = true;
  return out;
}

/** The first day to show: today in the anchor zone when the chosen day is within the coming week, else the chosen day itself. */
export function weekStart(anchorTz, chosenMs, nowMs) {
  const c = partsAt(anchorTz, chosenMs), n = partsAt(anchorTz, nowMs);
  const chosen0 = zonedMidnight(anchorTz, c.y, c.mo, c.d), today0 = zonedMidnight(anchorTz, n.y, n.mo, n.d);
  const within = chosen0 >= today0 && chosen0 < today0 + 7 * DAY - 3 * 3600000;   // a day is 23 to 25 hours: leave room for a clock change
  return within ? { y: n.y, mo: n.mo, d: n.d } : { y: c.y, mo: c.mo, d: c.d };
}
