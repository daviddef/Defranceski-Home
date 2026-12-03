/* Saved groups ("Grandparents", "Zagreb office"): the places, the mode, the length and the family's routine times, kept on THIS
 * device only (localStorage). There is no account and no server, so nothing leaves the browser; clearing site data clears them.
 * Whatever is read back is treated as untrusted (a corrupted or hand-edited store must not break the page). */
import { isZone } from "./zones.js?v=f8b6093654";
import { MAX_PLACES, DURATIONS } from "./share.js?v=f8b6093654";
import { MODE_IDS, cleanRoutines } from "./profiles.js?v=f8b6093654";

export const KEY = "samesun-groups";
export const MAX_GROUPS = 20;
const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n);

const newId = () => "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);   // two saves in one millisecond must not share an id

/** A safe group from anything, or null. */
export function normaliseGroup(g) {
  if (!g || typeof g !== "object") return null;
  const name = clean(g.name, 40);
  const places = (Array.isArray(g.places) ? g.places : []).filter(p => p && isZone(p.timeZone) && clean(p.name, 80)).slice(0, MAX_PLACES)
    .map(p => ({ name: clean(p.name, 80), country: clean(p.country, 3).toUpperCase(), timeZone: p.timeZone,
      lat: Number.isFinite(p.lat) && Math.abs(p.lat) <= 90 ? p.lat : null, lon: Number.isFinite(p.lon) && Math.abs(p.lon) <= 180 ? p.lon : null }));
  if (!name || !places.length) return null;
  return {
    id: clean(g.id, 40) || newId(), name, places,
    mode: MODE_IDS.includes(g.mode) ? g.mode : "work", durMin: DURATIONS.includes(g.durMin) ? g.durMin : 60,
    routines: cleanRoutines(g.routines), savedAt: Number.isFinite(g.savedAt) ? g.savedAt : 0,
  };
}

export function listGroups(storage) {
  try { const raw = JSON.parse(storage.getItem(KEY) || "[]"); return (Array.isArray(raw) ? raw : []).map(normaliseGroup).filter(Boolean).slice(0, MAX_GROUPS); }
  catch { return []; }
}

/** Save (a group with the same name, ignoring case, is replaced). Returns { ok, groups, reason }. */
export function saveGroup(storage, group, now = Date.now()) {
  const g = normaliseGroup({ ...group, savedAt: now });
  if (!g) return { ok: false, groups: listGroups(storage), reason: "Give the group a name and at least one place." };
  const rest = listGroups(storage).filter(x => x.name.toLowerCase() !== g.name.toLowerCase() && x.id !== g.id);
  if (rest.length >= MAX_GROUPS) return { ok: false, groups: rest, reason: `That is ${MAX_GROUPS} groups, the most kept here. Delete one first.` };
  const groups = [g, ...rest];
  try { storage.setItem(KEY, JSON.stringify(groups)); } catch { return { ok: false, groups: rest, reason: "This browser would not keep it (private window or storage blocked)." }; }
  return { ok: true, groups };
}

export function deleteGroup(storage, id) {
  const groups = listGroups(storage).filter(g => g.id !== id);
  try { storage.setItem(KEY, JSON.stringify(groups)); } catch { /* nothing to do */ }
  return groups;
}
