/* Map geometry the planner needs. Pure, so it is tested without a browser. */

const RAD = Math.PI / 180;

/** The shorter way round: smallest [west, east] interval holding every longitude. East may pass 180 (a trip across the Pacific
 *  is west 150, east 250, not 400 degrees wide the long way). One longitude gives west = east. */
export function lonSpan(lons) {
  const v = lons.filter(Number.isFinite).map(x => ((x + 180) % 360 + 360) % 360 - 180).sort((a, b) => a - b);
  if (!v.length) return null;
  if (v.length === 1) return { west: v[0], east: v[0] };
  let gap = -1, at = 0;                                            // the widest empty stretch is the one to leave out
  for (let i = 0; i < v.length; i++) {
    const next = i + 1 < v.length ? v[i + 1] : v[0] + 360;
    if (next - v[i] > gap) { gap = next - v[i]; at = i; }
  }
  const west = v[(at + 1) % v.length];                             // the arc starts just after the gap
  let east = v[at];                                                // and ends at the point just before it
  while (east < west) east += 360;
  return { west, east };
}

/** Points along the great circle from a to b as [lat, lon], with the longitude kept continuous (no jump at the date line), so a
 *  line is drawn the short way. Two coincident or opposite points give a plain two-point line. */
export function gcArc(a, b, n = 48) {
  const p1 = a.lat * RAD, l1 = a.lon * RAD, p2 = b.lat * RAD, l2 = b.lon * RAD;
  const d = 2 * Math.asin(Math.sqrt(Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2));
  if (!(d > 1e-9) || Math.abs(Math.PI - d) < 1e-6) return [[a.lat, a.lon], [b.lat, b.lon]];
  const out = []; let prev = a.lon;
  for (let i = 0; i <= n; i++) {
    const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    let lon = Math.atan2(y, x) / RAD;
    while (lon - prev > 180) lon -= 360;
    while (lon - prev < -180) lon += 360;
    prev = lon;
    out.push([Math.atan2(z, Math.hypot(x, y)) / RAD, lon]);
  }
  return out;
}

/** Where to put a place's pin. Its own coordinates if it has them; otherwise (the "your clock" row knows only a zone) the
 *  biggest bundled place in that zone, flagged `approx` so the map can say it is a guess; otherwise null (no pin). */
export function pinPoint(place, seed = []) {
  if (Number.isFinite(place.lat) && Number.isFinite(place.lon)) return { lat: place.lat, lon: place.lon, approx: false };
  const hit = seed.find(s => s.timeZone === place.timeZone && Number.isFinite(s.lat) && Number.isFinite(s.lon));
  return hit ? { lat: hit.lat, lon: hit.lon, approx: true } : null;
}

/** How far from "me" the farthest other place is, each way, so a map centred on me can show everyone. `lon` is the shortest way
 *  round (never more than 180); `lat` is capped where the web map ends. Both are 0 when there is nobody else. */
export function reachFrom(me, others) {
  let lon = 0, lat = 0;
  for (const o of others) {
    let d = Math.abs(((o.lon - me.lon) % 360 + 540) % 360 - 180);
    if (d > lon) lon = d;
    const a = Math.abs(o.lat - me.lat);
    if (a > lat) lat = a;
  }
  return { lon, lat: Math.min(lat, 80) };
}

/** The smallest box that holds every point: latitude is simply min to max; longitude is the shortest arc that covers them all, which is
 *  the circle minus its biggest empty gap (Brisbane, Singapore, Zagreb and Montréal are covered going west from Brisbane, not by
 *  walking east across the Pacific). `east` may pass 180 (a box over the dateline); `lonSpan` is its width in degrees. */
export function coverBox(points) {
  if (!points.length) return null;
  const lons = points.map(p => ((p.lon % 360) + 540) % 360 - 180).sort((a, b) => a - b);
  let gap = -1, at = 0;                                          // the gap that follows lons[at] (the last wraps to the first)
  lons.forEach((l, i) => { const g = i === lons.length - 1 ? lons[0] + 360 - l : lons[i + 1] - l; if (g > gap) { gap = g; at = i; } });
  const west = lons[(at + 1) % lons.length], east = west + (360 - gap);
  const lats = points.map(p => p.lat);
  return { south: Math.min(...lats), north: Math.max(...lats), west, east, lonSpan: east - west };
}
