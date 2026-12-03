/* Work mode and family mode, and the routines a family call can land on.
 *
 * Work asks "is everyone in a working day?". Family asks "is everyone awake and not in the middle of something?": the day is longer
 * (8:00 to 17:30 is good, evenings are fine), and three routines are named when a call touches them: the school run, dinner and the
 * kids' bedtime. The routine times are TYPICAL defaults, set at the top of the panel, and they travel in the link so the people you
 * send it to see your family's times, not ours. Nothing here is a fact about a country. */
import { WORK_BANDS, minuteOfDay } from "./zones.js?v=f8b6093654";

export const FAMILY_BANDS = [[480, 1050, 0], [420, 480, 1], [1050, 1230, 1], [360, 420, 2], [1230, 1350, 2]];

export const MODES = {
  work: { id: "work", label: "Work", bands: WORK_BANDS, note: "Working day: 9:00 to 18:00 is good; early mornings and evenings are marked." },
  family: { id: "family", label: "Family", bands: FAMILY_BANDS, note: "Family call: 8:00 to 17:30 is good; the school run, dinner and bedtime are called out." },
};
export const MODE_IDS = Object.keys(MODES);

/** Minutes of the day, "HH:MM" <-> number. */
export const toMin = hhmm => { const m = /^(\d{1,2}):?(\d{2})$/.exec(String(hhmm)); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };
export const fromMin = n => String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");

export const DEFAULT_ROUTINES = { school: [450, 540], dinner: [1080, 1170], bed: 1170 };   // 07:30-09:00, 18:00-19:30, bedtime 19:30
/** A routine's window on the clock. Bedtime is a 45 minute wind-down before it and 15 after. */
export function routineWindows(r = DEFAULT_ROUTINES) {
  return [
    { id: "school", label: "School run", icon: "school", from: r.school[0], to: r.school[1] },
    { id: "dinner", label: "Dinner", icon: "dinner", from: r.dinner[0], to: r.dinner[1] },
    { id: "bed", label: "Kids' bedtime", icon: "bed", from: r.bed - 45, to: r.bed + 15 },
  ];
}

/** Valid routines from untrusted values, else the defaults. */
export function cleanRoutines(r) {
  const ok = (a, b) => Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b <= 1439 && b > a && b - a <= 240;
  const out = { school: DEFAULT_ROUTINES.school, dinner: DEFAULT_ROUTINES.dinner, bed: DEFAULT_ROUTINES.bed };
  if (r && Array.isArray(r.school) && ok(r.school[0], r.school[1])) out.school = r.school;
  if (r && Array.isArray(r.dinner) && ok(r.dinner[0], r.dinner[1])) out.dinner = r.dinner;
  if (r && Number.isInteger(r.bed) && r.bed >= 60 && r.bed <= 1439) out.bed = r.bed;
  return out;
}

/** Do local-minute spans [a,b) and [c,d) overlap, treating the day as a circle (a call at 23:30 can run into 00:15)? */
export function overlaps(a, b, c, d) {
  for (const k of [-1440, 0, 1440]) if (a < d + k && c + k < b) return true;
  return false;
}

/** The routines a call touches for someone in `tz`: [{id, label, icon, from, to}] */
export function routinesHit(tz, startMs, durMin, routines = DEFAULT_ROUTINES) {
  const s = minuteOfDay(tz, startMs), e = s + durMin;
  return routineWindows(routines).filter(w => overlaps(s, e, w.from, w.to));
}

/** How many routine clashes the call has across everyone: what family mode breaks ties on. */
export const clashCount = (zones, startMs, durMin, routines) => zones.reduce((n, tz) => n + routinesHit(tz, startMs, durMin, routines).length, 0);

/** What to say about a clash, in words a person would use. */
export function promptText(w, placeName) {
  return {
    school: `${placeName}: the school run`,
    dinner: `${placeName}: dinnertime`,
    bed: `${placeName}: kids' bedtime`,
  }[w.id];
}
