/* The clock-change watch. A call that repeats every week keeps ONE person's clock fixed (the first place's: "every Tuesday at 17:00
 * in Brisbane"). When another place changes its clocks on a different date, the same call lands an hour earlier or later for them.
 * This walks the next 52 weeks of that call and reports each week the gap between two places moves, so nobody is surprised. */
import { partsAt, offsetMin, zonedMidnight } from "./zones.js?v=f8b6093654";
import { zoneNames, timeText, dayText } from "./say.js?v=f8b6093654";

/** Occurrences of the weekly call at the same local time in the first place's zone. */
export function occurrences(anchorTz, startMs, weeks = 52) {
  const a = partsAt(anchorTz, startMs), minute = a.h * 60 + a.mi, out = [];
  for (let k = 0; k <= weeks; k++) {
    const d = new Date(Date.UTC(a.y, a.mo - 1, a.d + 7 * k));
    out.push(zonedMidnight(anchorTz, d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()) + minute * 60000);
  }
  return out;
}

/** [{ whenMs, place, shiftMin, before, after, why }] sorted by date. shiftMin is how far that place's local time for the call moves. */
export function clockChanges(places, startMs, weeks = 52) {
  if (places.length < 2) return [];
  const [home, ...others] = places, occ = occurrences(home.timeZone, startMs, weeks), out = [];
  for (const p of others) {
    for (let k = 1; k < occ.length; k++) {
      const t0 = occ[k - 1], t1 = occ[k];
      const dPlace = offsetMin(p.timeZone, t1) - offsetMin(p.timeZone, t0), dHome = offsetMin(home.timeZone, t1) - offsetMin(home.timeZone, t0);
      const shift = dPlace - dHome;
      if (!shift) continue;
      const c = p.country || p.wording, nb = zoneNames(p.timeZone, c, t0), na = zoneNames(p.timeZone, c, t1);
      out.push({
        whenMs: t1, place: p.name, shiftMin: shift,
        before: timeText(p.timeZone, c, t0), after: timeText(p.timeZone, c, t1),
        dayBefore: dayText(p.timeZone, t0), dayAfter: dayText(p.timeZone, t1),
        why: dPlace && dHome ? `${p.name} and ${home.name} both change clocks, on different dates`
          : dPlace ? `${p.name} goes from ${nb.abbr} to ${na.abbr}` : `${home.name} changes its clocks`,
      });
    }
  }
  return out.sort((x, y) => x.whenMs - y.whenMs);
}
