/* Headlines for a place: one or two, from the Atlas API's /v1/news (the Guardian's Open Platform, read by the Atlas Worker with its
   own key). Only the headline, the section, a link and a date come back; this browser never talks to the Guardian. The place name
   is what is asked, nothing about the person. Failure is silent: no headlines is a normal state, not an error. */

const mem = new Map();                      // answers kept for the session, so reopening a card does not ask again
const MAX_AGE = 30 * 60 * 1000;

export const newsQuery = name => String(name || "").trim();

/** "3 h ago", "yesterday", "5 Dec": how old a headline is, said short. */
export function ago(iso, nowMs = Date.now()) {
  const t = Date.parse(iso || ""); if (!Number.isFinite(t)) return "";
  const m = Math.round((nowMs - t) / 60000);
  if (m < 0) return "";
  if (m < 2) return "just now";
  if (m < 60) return `${m} min ago`;
  if (m < 36 * 60) return `${Math.round(m / 60)} h ago`;
  const d = Math.round(m / 1440);
  return d < 7 ? `${d} days ago` : new Date(t).toLocaleDateString("en", { day: "numeric", month: "short" });
}

/** [{title, source, section, link, published}] or [] (never throws). A link must be https; anything else is dropped here as well. */
export async function fetchHeadlines({ name, countryCode }, { apiBase, fetchImpl = fetch, timeoutMs = 6000, nowMs = Date.now() } = {}) {
  const q = newsQuery(name);
  if (!apiBase || q.length < 2) return [];
  const key = q.toLowerCase() + "|" + (countryCode || "");
  const hit = mem.get(key);
  if (hit && nowMs - hit.at < MAX_AGE) return hit.items;
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const cc = /^[A-Za-z]{2}$/.test(countryCode || "") ? `&country=${countryCode}` : "";
    const res = await fetchImpl(`${apiBase}/v1/news?q=${encodeURIComponent(q)}${cc}&limit=2`, { signal: ctl.signal });
    if (!res.ok) return [];
    const j = await res.json();
    const items = (Array.isArray(j.items) ? j.items : []).filter(i => i && typeof i.title === "string" && i.title && /^https:\/\//i.test(i.link || ""))
      .slice(0, 2).map(i => ({ title: String(i.title).slice(0, 240), source: String(i.source || "").slice(0, 80), section: String(i.section || "").slice(0, 60), link: i.link, published: i.published || null }));
    mem.set(key, { at: nowMs, items });
    return items;
  } catch { return []; }
  finally { clearTimeout(timer); }
}

export const _forget = () => mem.clear();
