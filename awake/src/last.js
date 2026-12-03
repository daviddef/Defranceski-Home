/* The places you last used, kept on THIS device only (localStorage) so the app opens on them instead of starting from scratch.
 * Same promise as the saved groups: no account, no server, nothing leaves the browser. What is read back is untrusted (a corrupted
 * or hand-edited store must not break the page), so it goes through the same checks as a saved group. */
import { normaliseGroup } from "./groups.js?v=b534ff9390";

export const LAST_KEY = "samesun-last";

/** Keep the places in the plan (never the "your clock" row: it is where you are NOW, and may not be next time). With no places,
 *  forget. Returns true if something was written. */
export function saveLast(storage, state) {
  if (!storage) return false;
  const places = (state.places || []).filter(p => !p.you);
  try {
    if (!places.length) { storage.removeItem(LAST_KEY); return false; }
    storage.setItem(LAST_KEY, JSON.stringify({ places, mode: state.mode, durMin: state.durMin, routines: state.routines }));
    return true;
  } catch { return false; }          // storage full or blocked (private window): the app simply starts fresh next time
}

/** { places, mode, durMin, routines } as last saved, or null when there is nothing usable. */
export function readLast(storage) {
  if (!storage) return null;
  try {
    const g = normaliseGroup({ name: "last", ...JSON.parse(storage.getItem(LAST_KEY) || "null") });
    return g ? { places: g.places, mode: g.mode, durMin: g.durMin, routines: g.routines } : null;
  } catch { return null; }
}

export const forgetLast = storage => { try { storage && storage.removeItem(LAST_KEY); } catch { /* nothing to do */ } };
