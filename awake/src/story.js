/* The story of a place, from what the Record Atlas has published and nothing else: who ruled the ground in which years (its era
 * maps) and how the country's flag changed with them (its flag histories). Optional, and honest about gaps: where the Atlas has no
 * map or no flag page the card says so, which is a gap in the Atlas and not a finding about the place.
 * It is history, not manners: nothing here says how people behave, and nothing is about a person. */

/** Is (lat, lon) inside a ring of [lat, lon] points? Standard ray casting. */
export function pointInRing(lat, lon, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [ai, bi] = ring[i], [aj, bj] = ring[j];
    if ((bi > lon) !== (bj > lon) && lat < ((aj - ai) * (lon - bi)) / (bj - bi) + ai) inside = !inside;
  }
  return inside;
}
const area = ring => { const la = ring.map(p => p[0]), lo = ring.map(p => p[1]); return (Math.max(...la) - Math.min(...la)) * (Math.max(...lo) - Math.min(...lo)); };

/** Every era-mapped region around a point, the smallest first (the most local map is the one to tell the story from). */
export function regionsAt(regions, lat, lon, cc) {
  if (!Array.isArray(regions) || !Number.isFinite(lat) || !Number.isFinite(lon)) return [];
  const hits = regions.filter(r => pointInRing(lat, lon, r.ring));
  hits.sort((a, b) => (cc && a.countries.includes(cc) ? 0 : 1) - (cc && b.countries.includes(cc) ? 0 : 1) || area(a.ring) - area(b.ring));
  return hits;
}

/** An era's years, as the Atlas holds them: 2026 means "to the present". */
export const yearsText = (from, to) => (to >= 2026 ? `${from} to now` : `${from}–${to}`);

/** The rulers of a region in order: [{from, to, polity, regime, years}]. */
export const rulersOf = region => region.eras.map(([from, to, polity, regime]) => ({ from, to, polity, regime, years: yearsText(from, to) })).sort((a, b) => a.from - b.from);

/** A plain sentence about the changes, built only from the eras: no adjectives, no judgement. */
export function summary(placeName, rulers) {
  if (!rulers.length) return "";
  const names = [], last = rulers[rulers.length - 1];
  for (const r of rulers) if (names[names.length - 1] !== r.polity) names.push(r.polity);
  if (names.length === 1) return `${placeName}'s ground has been mapped under one named rule since ${rulers[0].from}: ${names[0]}.`;
  return `Since ${rulers[0].from} the ground ${placeName} stands on has been mapped under ${names.length} named rules. Today: ${last.polity} (${yearsText(last.from, last.to)}).`;
}

/** Flag eras: the flag in use today first, then the rest newest first; eras the Atlas dates only in words go last, unflattened. */
export function flagTimeline(doc) {
  if (!doc || !Array.isArray(doc.eras)) return [];
  const num = e => (Number.isFinite(e.from) ? e.from : null);
  return [...doc.eras].sort((a, b) => (b.present ? 1 : 0) - (a.present ? 1 : 0) || (num(b) ?? -Infinity) - (num(a) ?? -Infinity));
}

/** A data: URL for an <img>. The artwork is shown as an image, never inserted as markup, so nothing inside it can run. */
export const svgDataUrl = svg => {
  const doc = /<svg[^>]*\sxmlns=/.test(svg) ? svg : String(svg).replace(/^\s*<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');   // inline SVG may omit it; an <img> cannot
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(doc);
};

/** Load what the Atlas bundle holds for a place: { regions: [...smallest first], flags: doc|null, regionsLoaded }. */
export async function loadStory(place, { base = "./data/story/", fetchImpl = fetch, regionsDoc = null } = {}) {
  const cc = String(place.country || "").toUpperCase();
  let regions = [], flags = null;
  try {
    const rd = regionsDoc || await (await fetchImpl(base + "regions.json")).json();
    regions = regionsAt(rd.regions, place.lat, place.lon, cc);
    regionsDoc = rd;
  } catch { /* offline or not bundled: no era map */ }
  if (/^[A-Z]{2}$/.test(cc)) {
    try { const res = await fetchImpl(`${base}flags/${cc}.json`); if (res.ok) flags = await res.json(); } catch { /* no flag file */ }
  }
  return { regions, flags, regionsDoc };
}

/** The flag in use today from a country's flag document: the era marked present, else the newest dated one, else null. */
export function presentFlag(doc) {
  const eras = flagTimeline(doc).filter(e => e && typeof e.art === "string" && e.art.includes("<svg"));
  return eras.find(e => e.present) || eras[0] || null;
}

/** Just a country's flag document (the sheet needs the flag and the country's name, not the era maps). null if the Atlas bundle has none. */
export async function loadFlagDoc(cc, { base = "./data/story/", fetchImpl = fetch } = {}) {
  const code = String(cc || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  try { const res = await fetchImpl(`${base}flags/${code}.json`); return res.ok ? await res.json() : null; } catch { return null; }
}
