/* The page address is the saved meeting: places, day, start and length live in the hash, so a link is the whole plan and there is
 * no account or server. The hash is untrusted input (anyone can hand you one): everything is checked here before it is used. */
import { isZone } from "./zones.js?v=7740e13ffe";
import { MODE_IDS, DEFAULT_ROUTINES, cleanRoutines, toMin } from "./profiles.js?v=7740e13ffe";

const hhmm = n => String(Math.floor(n / 60)).padStart(2, "0") + String(n % 60).padStart(2, "0");

export const MAX_PLACES = 8;
export const DURATIONS = [30, 60, 90, 120];

const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n);

export function encode(state) {
  const q = new URLSearchParams();
  if (!state.live && Number.isFinite(state.startMs)) q.set("t", new Date(Math.floor(state.startMs / 60000) * 60000).toISOString().slice(0, 16) + "Z");
  q.set("d", String(state.durMin));
  if (state.mode && state.mode !== "work") q.set("m", state.mode);
  const r = state.routines;
  if (state.mode === "family" && r) {                       // only what differs from the defaults, so a plain link stays short
    const D = DEFAULT_ROUTINES;
    if (r.school[0] !== D.school[0] || r.school[1] !== D.school[1]) q.set("sch", hhmm(r.school[0]) + "-" + hhmm(r.school[1]));
    if (r.dinner[0] !== D.dinner[0] || r.dinner[1] !== D.dinner[1]) q.set("din", hhmm(r.dinner[0]) + "-" + hhmm(r.dinner[1]));
    if (r.bed !== D.bed) q.set("bed", hhmm(r.bed));
  }
  for (const p of state.places) q.append("p", [p.name, p.country || "", p.timeZone, p.lat ?? "", p.lon ?? ""].join("|"));
  return q.toString();
}

export function decode(hash) {
  const q = new URLSearchParams(String(hash || "").replace(/^#/, ""));
  const places = [];
  for (const raw of q.getAll("p")) {
    const [name, country, tz, lat, lon] = raw.split("|");
    if (!isZone(tz) || !clean(name, 80)) continue;
    const la = Number(lat), lo = Number(lon);
    places.push({ name: clean(name, 80), country: clean(country, 3).toUpperCase(), timeZone: tz,
      lat: lat !== "" && Math.abs(la) <= 90 ? la : null, lon: lon !== "" && Math.abs(lo) <= 180 ? lo : null });
    if (places.length >= MAX_PLACES) break;
  }
  const t = Date.parse(q.get("t") || "");
  const d = Number(q.get("d"));
  const span = key => { const m = /^(\d{4})-(\d{4})$/.exec(q.get(key) || ""); return m ? [toMin(m[1]), toMin(m[2])] : undefined; };
  const bed = toMin(q.get("bed") || "");
  const routines = cleanRoutines({ school: span("sch"), dinner: span("din"), bed: bed ?? undefined });
  return { places, startMs: Number.isFinite(t) ? t : null, durMin: DURATIONS.includes(d) ? d : 60,
    mode: MODE_IDS.includes(q.get("m")) ? q.get("m") : "work", routines };
}
