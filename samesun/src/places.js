/* Place search. The Record Atlas API is the source (every name a place has been written under, with its IANA zone). Until that
 * endpoint is deployed, or if the network is down, a small bundled list answers instead, and the page says which one it used.
 * Neither guesses: a name that matches nothing returns nothing, and a name shared by several places returns them all. */

export const fold = s => String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

/** Expand the compact bundled file ({zones, rows}) and fold every name once, so each keystroke is a scan, not 40,000 folds. */
export function expandSeed(doc) {
  if (!doc || !Array.isArray(doc.rows)) return [];
  return doc.rows.map(([name, country, z, lat, lon, size, otherNames]) => ({
    name, country, lat, lon, size, otherNames: otherNames || [], timeZone: doc.zones[z],
    _n: fold(name), _o: (otherNames || []).map(fold),
  }));
}

/** Rank the bundled list: exact name, exact other name, prefix, then a word inside; larger places first within a tier. */
export function searchSeed(seed, q, limit = 8) {
  const f = fold(q);
  if (f.length < 2) return [];
  const hits = [];
  for (const p of seed) {
    const n = p._n ?? fold(p.name), others = p._o ?? (p.otherNames || []).map(fold);
    let tier = -1, writtenAs;
    if (n === f) tier = 0;
    else if (others.includes(f)) { tier = 1; writtenAs = p.otherNames[others.indexOf(f)]; }
    else if (n.startsWith(f)) tier = 2;
    else if (others.some(o => o.startsWith(f))) { tier = 2; writtenAs = p.otherNames[others.findIndex(o => o.startsWith(f))]; }
    else if (f.length >= 3 && n.split(" ").some(w => w.startsWith(f))) tier = 3;
    if (tier >= 0) hits.push({ tier, p, writtenAs });
  }
  hits.sort((a, b) => a.tier - b.tier || (b.p.size || 0) - (a.p.size || 0) || a.p.name.localeCompare(b.p.name));
  return hits.slice(0, limit).map(({ tier, p, writtenAs }) => ({
    ...Object.fromEntries(Object.entries(p).filter(([k]) => k[0] !== "_")), match: ["name", "other name", "prefix", "within its names"][tier], ...(writtenAs ? { writtenAs } : {}),
  }));
}

/** Ask the Atlas first; fall back to the bundled list. Returns { source, places, ambiguous, note }. */
export async function findPlaces(q, { apiBase, seed, fetchImpl = fetch, timeoutMs = 3500, limit = 8 } = {}) {
  if (fold(q).length >= 3 && apiBase) {
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), timeoutMs);
      const res = await fetchImpl(`${apiBase}/v1/place?q=${encodeURIComponent(q)}&limit=${limit}`, { signal: ctl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const body = await res.json();
        if (Array.isArray(body.places)) {
          // A place with no zone (open sea) cannot be planned around, so it is not offered.
          const places = body.places.filter(p => p.timeZone);
          return { source: "atlas", places, ambiguous: !!body.ambiguous, note: body.note || "" };
        }
      }
    } catch { /* offline, blocked or not deployed yet: use the bundled list */ }
  }
  const places = searchSeed(seed || [], q, limit);
  const exact = places.filter(p => p.match === "name" || p.match === "other name");
  return { source: "sample", places, ambiguous: exact.length > 1, note: "" };
}

/** Default first row: where this browser is, from its own clock. No location permission is asked. */
export function hereFromBrowser(tz) {
  const city = String(tz || "").split("/").pop().replace(/_/g, " ");
  return { name: city || "You", country: "", timeZone: tz, lat: null, lon: null, you: true };
}

/** The country a zone most belongs to, from the largest bundled place in it ("Australia/Brisbane" -> AU). Used only to pick how
 *  a time is worded (AEST, 9 am), never shown as a fact about the person. "" when the zone is not in the list. */
export function countryForZone(seed, tz) {
  const hit = seed.find(p => p.timeZone === tz);
  return hit ? hit.country : "";
}
