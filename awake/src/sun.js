/* Where the sun is, for the day and night shadow on the map. Pure maths, no Intl and no network.
 *
 * The low-precision solar position from the Astronomical Almanac (good to about 0.01 degree for 1950-2050, far finer than a
 * shadow drawn in 8-pixel cells needs). It says where the sun is overhead, so how high it stands at any latitude and longitude.
 * It is a drawing aid for the map: the hours in the timeline still come from each place's own clock, never from the sun. */

const RAD = Math.PI / 180;
const wrap = (d, n) => ((d % n) + n) % n;

/** The sun's declination and the longitude it is directly over, at an instant (ms since 1970). */
export function sunAt(ms) {
  const n = ms / 86400000 + 2440587.5 - 2451545.0;                 // days since J2000.0
  const L = wrap(280.460 + 0.9856474 * n, 360);                    // mean longitude
  const g = wrap(357.528 + 0.9856003 * n, 360) * RAD;              // mean anomaly
  const lambda = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * RAD;   // ecliptic longitude
  const eps = (23.439 - 0.0000004 * n) * RAD;                      // obliquity
  const decl = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / RAD;
  const gmst = wrap(280.46061837 + 360.98564736629 * n, 360);      // Greenwich sidereal angle
  const lon = wrap(ra - gmst + 180, 360) - 180;                    // -180 .. 180, east positive
  return { decl: decl / RAD, lon };
}

/** How high the sun stands (degrees above the horizon; negative is below) at a place, for a sunAt() result. */
export function altitudeDeg(lat, lon, sun) {
  const phi = lat * RAD, d = sun.decl * RAD, h = (lon - sun.lon) * RAD;
  const s = Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(h);
  return Math.asin(Math.max(-1, Math.min(1, s))) / RAD;
}

/** How dark to paint a point at that sun height, 0 (full day) to MAX_SHADE (deep night), eased through twilight. */
export const MAX_SHADE = 0.68;
export function shadeAlpha(alt) {
  if (!(alt < 4)) return 0;                                        // 4 degrees up and higher: day
  const k = Math.min(1, (4 - alt) / 20);                           // twilight runs from 4 down to -16 degrees
  return MAX_SHADE * k * k * (3 - 2 * k);
}

/** When the sun comes up and goes down over the 24 hours from `fromMs` (a place's local midnight), as instants. `rise` and `set` are
 *  null when it does not happen that day (polar day or night): then `up` says whether the sun is up all day. Steps of five minutes with
 *  a straight-line crossing, which is within a minute or two: a drawing aid, never a time to promise. */
export function sunTimes(lat, lon, fromMs) {
  const H = -0.833, STEP = 5 * 60000, alt = ms => altitudeDeg(lat, lon, sunAt(ms));
  let prev = alt(fromMs), rise = null, set = null; const up = prev >= H;
  for (let ms = fromMs + STEP; ms <= fromMs + 86400000; ms += STEP) {
    const a = alt(ms), cross = () => ms - STEP + STEP * (H - prev) / (a - prev);
    if (prev < H && a >= H && rise == null) rise = cross();
    if (prev >= H && a < H && set == null) set = cross();
    prev = a;
  }
  return { rise, set, up: rise == null && set == null ? up : null };
}
