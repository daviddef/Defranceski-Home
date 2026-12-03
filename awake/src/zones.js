/* Zone maths. Pure functions over the browser's own IANA database (Intl), so daylight saving is the platform's, not ours.
 * Nothing here knows about places or the page: it runs unchanged in the browser and in `node --test`. */

const dtfs = new Map();
function dtf(tz) {
  let f = dtfs.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", weekday: "short" });
    dtfs.set(tz, f);
  }
  return f;
}

export function isZone(tz) {
  if (typeof tz !== "string" || !tz || tz.length > 64) return false;
  try { dtf(tz); return true; } catch { return false; }
}

/** The wall clock in `tz` at instant `ms`. */
export function partsAt(tz, ms) {
  const o = {};
  for (const p of dtf(tz).formatToParts(ms)) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, dow: o.weekday };
}

/** Minutes east of UTC at that instant (Kathmandu 345, Chatham in summer 825). */
export function offsetMin(tz, ms) {
  const p = partsAt(tz, ms), s = Math.floor(ms / 60000) * 60000;
  return Math.round((Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi) - s) / 60000);
}

/** The instant at which `tz` reads 00:00 on y-m-d (handles the days a clock jumps over midnight). */
export function zonedMidnight(tz, y, mo, d) {
  const wall = Date.UTC(y, mo - 1, d);
  let t = wall - offsetMin(tz, wall) * 60000;
  const again = wall - offsetMin(tz, t) * 60000;
  return again === t ? t : again;
}

export const minuteOfDay = (tz, ms) => { const p = partsAt(tz, ms); return p.h * 60 + p.mi; };

/** Bands are [fromMinute, toMinute, tier] in local minutes of the day; anything not covered is night (3).
 *  0 good, 1 early or evening, 2 very early or late, 3 night. Work mode and family mode (profiles.js) differ only in their bands. */
export const WORK_BANDS = [[540, 1080, 0], [420, 540, 1], [1080, 1320, 1], [360, 420, 2], [1320, 1440, 2]];

export function tierOfMinute(m, bands = WORK_BANDS) {
  for (const [a, b, t] of bands) if (m >= a && m < b) return t;
  return 3;
}
export const tierAt = (tz, ms, bands = WORK_BANDS) => tierOfMinute(minuteOfDay(tz, ms), bands);

export const TIER_WORDS = ["working hours", "early or evening", "very early or late", "night"];

/** Short zone name as the platform writes it ("CET", "GMT+5:45"). */
export function zoneAbbr(tz, ms) {
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" }).formatToParts(ms).find(p => p.type === "timeZoneName").value;
  } catch { return tz; }
}

/** "10:30" in tz. */
export function clock(tz, ms) {
  const p = partsAt(tz, ms);
  return String(p.h).padStart(2, "0") + ":" + String(p.mi).padStart(2, "0");
}

/** Whole calendar days between the date in `tz` and the date in `anchorTz` at the same instant (-1, 0, +1). */
export function dayShift(tz, anchorTz, ms) {
  const a = partsAt(anchorTz, ms), b = partsAt(tz, ms);
  return Math.round((Date.UTC(b.y, b.mo - 1, b.d) - Date.UTC(a.y, a.mo - 1, a.d)) / 86400000);
}

/** For a meeting [startMs, startMs+durMin): the worst tier anyone meets, sampled every 15 minutes, and the sum of worst-per-person. */
export function windowScore(zones, startMs, durMin, bands = WORK_BANDS) {
  let worst = 0, sum = 0;
  for (const tz of zones) {
    let w = 0;
    for (let m = 0; m < durMin; m += 15) w = Math.max(w, tierAt(tz, startMs + m * 60000, bands));
    worst = Math.max(worst, w); sum += w;
  }
  return { worst, sum };
}

/** The best start times in the 24 hours from `dayStartMs`, on a half-hour grid.
 *  Ranked by the worst hour anyone faces, then by how many people are inside working hours; starts less than an hour apart are
 *  collapsed to the better one. `comfortable` is false when no start keeps everyone out of the night. */
export function bestStarts(zones, dayStartMs, durMin, limit = 4, { bands = WORK_BANDS, conflicts = () => 0 } = {}) {
  if (!zones.length) return [];
  const all = [];
  for (let i = 0; i < 48; i++) {
    const startMs = dayStartMs + i * 30 * 60000;
    all.push({ i, startMs, ...windowScore(zones, startMs, durMin, bands), clashes: conflicts(startMs) });
  }
  // The worst hour anyone faces first; then how many routines (school run, dinner, bedtime) the call lands on; then who is in the good band.
  all.sort((a, b) => a.worst - b.worst || a.clashes - b.clashes || a.sum - b.sum || a.i - b.i);
  const out = [];
  for (const c of all) {
    if (out.some(o => Math.abs(o.i - c.i) < 2)) continue;
    out.push({ ...c, comfortable: c.worst <= 1 });
    if (out.length >= limit) break;
  }
  return out;
}
