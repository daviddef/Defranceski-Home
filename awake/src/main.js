import { partsAt, zonedMidnight, tierAt, tierOfMinute, minuteOfDay, clock, zoneAbbr, dayShift, windowScore, bestStarts, TIER_WORDS } from "./zones.js?v=b534ff9390";
import { encode, decode, MAX_PLACES, DURATIONS } from "./share.js?v=b534ff9390";
import { findPlaces, hereFromBrowser, expandSeed, countryForZone } from "./places.js?v=b534ff9390";
import { API_BASE, SEED_URL } from "./config.js?v=b534ff9390";
import { fetchHeadlines, ago } from "./news.js?v=b534ff9390";
import { weekPlan, weekStart } from "./week.js?v=b534ff9390";
import { parseAsk } from "./ask.js?v=b534ff9390";
import { loadHolidays, holidayAt, nextHolidays, LEVEL_WORDS } from "./holidays.js?v=b534ff9390";
import { buildIcs } from "./ics.js?v=b534ff9390";
import { clockChanges } from "./watch.js?v=b534ff9390";
import { listGroups, saveGroup, deleteGroup } from "./groups.js?v=b534ff9390";
import { MODES, DEFAULT_ROUTINES } from "./profiles.js?v=b534ff9390";
import { loadStory, rulersOf, summary, flagTimeline, svgDataUrl, yearsText, presentFlag, loadFlagDoc } from "./story.js?v=b534ff9390";
import { saveLast, readLast } from "./last.js?v=b534ff9390";
import { sheetFor, sayLine } from "./zonesheet.js?v=b534ff9390";
import { createMap } from "./map.js?v=b534ff9390";
import { pinPoint } from "./geo.js?v=b534ff9390";
import { sunTimes } from "./sun.js?v=b534ff9390";
import { icon, moodOf } from "./icons.js?v=b534ff9390";
import { zoneNames, rangeText, dayText, relation, messageFor, AMBIGUOUS, utcLabel } from "./say.js?v=b534ff9390";

const $ = id => document.getElementById(id);
const STEP = 30 * 60000, SLOTS = 48;
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const cc = p => p.country || p.wording || "";
const pad = n => String(n).padStart(2, "0");
const nowStart = () => Math.floor(Date.now() / 60000) * 60000;
const clockS = (tz, ms) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).format(ms);

const state = { places: [], startMs: null, live: true, durMin: 60, mode: "work", routines: { ...DEFAULT_ROUTINES } };   // live: the meeting is "right now" and the clocks tick
const bands = () => MODES.work.bands;
let seed = [];

/* ---------- derived values ---------- */
const anchor = () => state.places[0] && state.places[0].timeZone;
function dayParts() { const p = partsAt(anchor(), state.startMs); return { y: p.y, mo: p.mo, d: p.d }; }
function dayStart() { const { y, mo, d } = dayParts(); return zonedMidnight(anchor(), y, mo, d); }
const slotIndex = () => Math.max(0, Math.min(SLOTS - 1, Math.round((state.startMs - dayStart()) / STEP)));
const fmtDay = (tz, ms) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "numeric", month: "short" }).format(ms);
const zones = () => state.places.map(p => p.timeZone);
/** Which day it is there, said against the first place's day: "tomorrow" when their date is one ahead of yours, "yesterday" when one behind. */
const dayWord = sh => (sh > 0 ? "tomorrow" : sh < 0 ? "yesterday" : "");
const dayChip = sh => { const c = el("span", "dw s" + (sh > 0 ? "p" : "m"), dayWord(sh)); c.title = sh > 0 ? "Already the next day there, counting from your first place's day" : "Still the day before there, counting from your first place's day"; return c; };

/* ---------- public holidays: loaded per country as places are added, then everything that shows a day re-renders ---------- */
const holDocs = new Map();                                   // country code -> doc
const ccOf = p => String((p && p.country) || "").toUpperCase();
function ensureHolidays() {
  let pending = 0;
  for (const p of state.places) {
    const c = ccOf(p);
    if (/^[A-Z]{2}$/.test(c) && !holDocs.has(c)) { holDocs.set(c, null); pending++; loadHolidays(c).then(doc => { holDocs.set(c, doc); if (--pending === 0) renderMeet(); }); }
  }
}
/** {name, level} when place i has a public holiday on the local day of `ms`, else null. */
const holidayFor = (i, ms) => { const p = state.places[i]; return p ? holidayAt(holDocs.get(ccOf(p)), p.timeZone, ms) : null; };

/* ---------- headlines: asked once per place as it is added; a small news icon shows where there are some ---------- */
const newsDocs = new Map();                                  // "name|CC" -> [{title, source, section, link, published}]
const newsKey = p => `${p.name}|${ccOf(p)}`.toLowerCase();
const newsFor = p => newsDocs.get(newsKey(p)) || [];
function ensureNews() {
  for (const p of state.places) {
    const k = newsKey(p);
    if (newsDocs.has(k)) continue;
    newsDocs.set(k, []);
    fetchHeadlines({ name: p.name, countryCode: ccOf(p) }, { apiBase: API_BASE }).then(items => {
      newsDocs.set(k, items);
      if (items.length) renderMeet();                          // the icon appears on the pin and the row
    });
  }
}

/* ---------- the timeline ---------- */
function renderBoard() {
  const board = $("board");
  board.replaceChildren();
  if (!state.places.length) { board.append(el("p", "empty-board", "Add a place to begin.")); return; }
  const ds = dayStart(), anchorTz = anchor();
  const names = el("div", "names"), tracks = el("div", "tracks");
  const rh = "60px";
  names.style.setProperty("--rh", rh); tracks.style.setProperty("--rh", rh);

  const axis = el("div", "axis");
  for (let i = 0; i < SLOTS; i += 4) axis.append(el("span", "", clock(anchorTz, ds + i * STEP)));
  tracks.append(axis);

  state.places.forEach((p, idx) => {
    const who = el("div", "who"), nm = el("div", "nm", p.name);
    if (p.country) nm.append(el("small", "", p.country));
    if (p.you) nm.append(el("small", "", "· your clock"));
    nm.tabIndex = 0; nm.setAttribute("role", "button"); nm.setAttribute("aria-label", `${p.name}: show the time in other zones`);
    nm.addEventListener("click", e => { e.stopPropagation(); openSheet(idx); });
    nm.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSheet(idx); } });
    who.append(nm, el("div", "lt")); who.dataset.i = idx;
    const rm = el("button", "rm", "×"); rm.type = "button"; rm.setAttribute("aria-label", "Remove " + p.name);
    rm.addEventListener("click", e => { e.stopPropagation(); removePlace(idx); });
    who.append(rm); names.append(who);

    const track = el("div", "track");
    for (let i = 0; i < SLOTS; i++) {
      const ms = ds + i * STEP, pr = partsAt(p.timeZone, ms);
      const mm = pr.h * 60 + pr.mi, c = el("div", "cell t" + tierOfMinute(mm, bands()));
      if (pr.mi === 0) c.append(el("span", "", String(pr.h)));
      if (pr.h === 0 && pr.mi === 0) { c.classList.add("day"); c.append(el("em", "", pr.dow)); }
      track.append(c);
    }
    tracks.append(track);
  });

  const meet = el("div", "meet"); meet.id = "meet"; meet.tabIndex = 0; meet.setAttribute("role", "slider");
  meet.setAttribute("aria-label", "Meeting start"); meet.setAttribute("aria-valuemin", "0"); meet.setAttribute("aria-valuemax", String(SLOTS - 1));
  meet.append(el("span", "lbl"));
  tracks.append(meet);

  const now = Date.now();
  if (now >= ds && now < ds + SLOTS * STEP) { const n = el("div", "now"); n.title = "Now"; n.style.left = ((now - ds) / (SLOTS * STEP) * 100) + "%"; tracks.append(n); }

  board.append(names, tracks);
  wireTracks(tracks, meet);
  renderMeet();
  centerMeet();
}

/** On a phone the timeline scrolls sideways inside its box; bring the meeting into view. */
function centerMeet() {
  const sc = document.querySelector(".scroller"), m = $("meet");
  if (!sc || !m) return;
  sc.scrollLeft = m.offsetLeft + $("board").querySelector(".names").offsetWidth - sc.clientWidth / 2 + m.offsetWidth / 2;
}

function wireTracks(tracks, meet) {
  let grab = null;
  const slotAt = clientX => { const r = tracks.getBoundingClientRect(); return Math.max(0, Math.min(SLOTS - 1, Math.floor((clientX - r.left) / r.width * SLOTS))); };
  tracks.addEventListener("pointerdown", e => {
    if (e.target.closest(".rm")) return;
    const onMeet = !!e.target.closest(".meet"), s = slotAt(e.clientX);
    grab = onMeet ? s - slotIndex() : 0;
    tracks.setPointerCapture(e.pointerId);
    setSlot(s - grab); e.preventDefault();
  });
  tracks.addEventListener("pointermove", e => { if (grab !== null) setSlot(slotAt(e.clientX) - grab); });
  const end = () => { grab = null; };
  tracks.addEventListener("pointerup", end); tracks.addEventListener("pointercancel", end);
  meet.addEventListener("keydown", e => {
    const k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[e.key];
    if (k) setSlot(slotIndex() + k * (e.shiftKey ? 2 : 1));
    else if (e.key === "Home") setSlot(0); else if (e.key === "End") setSlot(SLOTS - 1); else return;
    e.preventDefault();
  });
}

function setSlot(i) {
  i = Math.max(0, Math.min(SLOTS - 1, i));
  state.live = false; syncLive();
  state.startMs = dayStart() + i * STEP;
  renderMeet();
}

/* ---------- the map (satellite, the sun's shadow, a pin per person) ---------- */
let mapView = null;
function initMap() {
  const parts = ["map", "rail"];                           // shown first: Leaflet measures its box when it starts, and a hidden box measures zero
  $("stage").classList.add("hasmap"); for (const id of parts) $(id).hidden = false;
  mapView = createMap($("map"), { onPick: i => openSheet(i) });
  if (!mapView) { $("stage").classList.remove("hasmap"); for (const id of parts) $(id).hidden = true; return; }   // Leaflet did not load: the page works without a map
  $("zin").addEventListener("click", () => mapView.zoomIn());
  $("zout").addEventListener("click", () => mapView.zoomOut());
  $("fit").addEventListener("click", () => mapView.fit());
  $("chip").addEventListener("click", () => openSheet(0));
  $("chip").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSheet(0); } });
  $("nightbtn").addEventListener("click", () => $("nightbtn").setAttribute("aria-pressed", String(mapView.setNight(!mapView.night))));
  mapView.invalidate();
  window.addEventListener("load", () => mapView.invalidate());
}
/** Tell the map who is where and how their hour is for this meeting. It shows what the timeline decided; it decides nothing. */
function syncMap() {
  if (!mapView) return;
  if (!state.places.length || state.startMs == null) { mapView.update({ places: [], sunMs: Date.now() }); $("chip").hidden = true; return; }
  const startMs = state.startMs, endMs = startMs + state.durMin * 60000, tz0 = anchor(), score = windowScore(zones(), startMs, state.durMin, bands());
  const rows = state.places.map(p => {
    const sc = windowScore([p.timeZone], startMs, state.durMin, bands()), sh = dayShift(p.timeZone, tz0, startMs), pt = pinPoint(p, seed);
    const zone = zoneNames(p.timeZone, cc(p), startMs).abbr;
    return { name: p.name, pt, zone, mood: moodOf(sc.worst), tier: sc.worst, time: `${clock(p.timeZone, startMs)}–${clock(p.timeZone, endMs)}`, day: dayWord(sh), dshift: sh, news: newsFor(p).length > 0,
      tip: `${p.name}: ${clock(p.timeZone, startMs)} to ${clock(p.timeZone, endMs)} ${zone}, ${TIER_WORDS[sc.worst]}${pt && pt.approx ? " (pin is the largest place in this time zone)" : ""}`, ok: sc.worst === 0 };
  });
  mapView.update({ places: rows, sunMs: state.live ? Date.now() : startMs + state.durMin * 30000 });
  const chip = $("chip"), good = rows.filter(r => r.ok).length;
  chip.hidden = false; chip.className = "chip glass w" + score.worst + (state.live ? " live" : "");
  chipText();
  $("chipsub").textContent = (good === rows.length ? (rows.length === 1 ? "In " + TIER_WORDS[0] : `Everyone is in ${TIER_WORDS[0]}`) : `${good} of ${rows.length} in ${TIER_WORDS[0]}`) + " · other zones ›";
}

/** The headline in the map's corner: the live clock (ticking each second) or the meeting window. */
function chipText() {
  if (!state.places.length || state.startMs == null) return;
  const tz0 = anchor(), name = state.places[0].name;
  $("chipwhen").textContent = state.live
    ? `Now: ${fmtDay(tz0, Date.now())}, ${clockS(tz0, Date.now())} ${zoneNames(tz0, cc(state.places[0]), Date.now()).abbr} ${name}`
    : `${fmtDay(tz0, state.startMs)}, ${clock(tz0, state.startMs)}–${clock(tz0, state.startMs + state.durMin * 60000)} ${name}`;
}

/* ---------- the places you last used (this device only) ---------- */
let lastTimer = 0;
function queueSaveLast() { clearTimeout(lastTimer); lastTimer = setTimeout(() => saveLast(store(), state), 400); }   // dragging the meeting must not write on every move
window.addEventListener("pagehide", () => { clearTimeout(lastTimer); saveLast(store(), state); });

/* ---------- a place's sheet: its time in the zones people say, and its country and flag ---------- */
let sheetSeq = 0;
const countryName = code => { try { return code ? new Intl.DisplayNames(["en"], { type: "region" }).of(code) || "" : ""; } catch { return ""; } };
/** A place's local day as a 24-hour ribbon: each hour tinted by how that hour is for a meeting (the timeline's own colours), the meeting boxed. */
function ribbon(tz, startMs, durMin, marks = []) {
  const strip = el("div", "rstrip");
  for (let h = 0; h < 24; h++) strip.append(el("i", "t" + tierOfMinute(h * 60 + 30, bands())));
  for (const [kind, min] of marks) { const t = el("u", "sunmk " + kind); t.style.left = (min / 14.4) + "%"; strip.append(t); }
  const m = minuteOfDay(tz, startMs), box = el("b", "rmeet");
  box.style.left = (m / 14.4) + "%"; box.style.width = (Math.min(durMin, 1440 - m) / 14.4) + "%";
  strip.append(box);
  return strip;
}
const offsetShort = u => (u === "UTC" ? "±0" : u.replace("UTC", ""));
/** One zone as a small card: its name and offset, the meeting time in it, and where that falls in its day. */
function tile(r, label, startMs) {
  const w = windowScore([r.tz], startMs, state.durMin, bands()).worst, li = el("li", "tile");
  const top = el("div", "tt"); top.append(el("b", "", r.abbr), el("i", "", offsetShort(r.utc)), el("span", "", label));
  const mid = el("div", "tm2"), dot = el("span", "tdot t" + w); dot.title = TIER_WORDS[w]; dot.append(icon(moodOf(w)));
  mid.append(dot, el("span", "", r.time)); if (r.shift) mid.append(el("em", "dd", r.shift < 0 ? "−1d" : "+1d"));
  li.title = `${r.long} (${r.utc}): ${TIER_WORDS[w]}${r.dst ? ", daylight time" : ""}`;
  li.append(top, mid, ribbon(r.tz, startMs, state.durMin));
  return li;
}
function sunLine(tz, pt, startMs) {
  const p = partsAt(tz, startMs), ds = zonedMidnight(tz, p.y, p.mo, p.d), st = sunTimes(pt.lat, pt.lon, ds);
  if (st.rise == null && st.set == null) return { text: st.up ? "Sun up all day" : "No sunrise today", marks: [] };
  return {
    rise: st.rise != null ? clock(tz, st.rise) : "", set: st.set != null ? clock(tz, st.set) : "", approx: pt.approx,
    marks: [st.rise != null && ["rise", minuteOfDay(tz, st.rise)], st.set != null && ["set", minuteOfDay(tz, st.set)]].filter(Boolean),
  };
}
function openSheet(i) {
  const p = state.places[i];
  if (!p || state.startMs == null) return;
  const startMs = state.startMs, endMs = startMs + state.durMin * 60000, sh = sheetFor(p, state.places, startMs, endMs), seq = ++sheetSeq;
  const code = (p.country || p.wording || "").toUpperCase(), body = $("sheet-body"), flag = $("sheet-flag"), tz = p.timeZone;
  $("sheet-title").textContent = p.name;
  $("sheet-country").textContent = countryName(code);
  flag.hidden = true; flag.removeAttribute("src"); $("sheet-more").hidden = true;
  body.replaceChildren();

  // One card for this place: its time, how that hour is for them, the sun, and their whole day with the meeting in it.
  const w = windowScore([tz], startMs, state.durMin, bands()).worst, m = minuteOfDay(tz, startMs), rel = relation(tz, anchor(), state.places[0].name, startMs);
  const hero = el("section", "hero w" + w), top = el("div", "htop"), big = el("div", "hbig");
  big.append(el("b", "", `${sh.own.time} ${sh.own.abbr}`), el("span", "", `${sh.own.day} · ${sh.own.utc}${sh.own.dst ? " · daylight time" : ""}${i > 0 ? " · " + rel.text : ""}`));
  { const dsh = i > 0 ? dayShift(tz, anchor(), startMs) : 0; if (dsh) big.lastChild.append(" ", dayChip(dsh)); }
  const badge = el("span", "badge t" + w); badge.append(icon(moodOf(w)), document.createTextNode(TIER_WORDS[w]));
  top.append(big, badge); hero.append(top);
  const pt = pinPoint(p, seed), sunInfo = pt ? sunLine(tz, pt, startMs) : null;
  hero.append(ribbon(tz, startMs, state.durMin, sunInfo ? sunInfo.marks : []));
  const foot = el("div", "hfoot"), ticks = el("span", "hticks", "00 · 06 · 12 · 18 · 24"); foot.append(ticks);
  if (sunInfo && sunInfo.rise !== undefined) { const s = el("span", "hsun"); s.title = sunInfo.approx ? "For the largest place in this time zone" : "Sunrise and sunset";
    s.append(icon("sunrise"), document.createTextNode(` ${sunInfo.rise}   `), icon("sunset"), document.createTextNode(` ${sunInfo.set}${sunInfo.approx ? " ≈" : ""}`)); foot.append(s); }
  else if (sunInfo) foot.append(el("span", "hsun", sunInfo.text));
  hero.append(foot);
  {
    const doc = holDocs.get(ccOf(p)), now = holidayFor(i, startMs);
    if (now) { const n = el("p", "hnote"); n.append(el("b", "", LEVEL_WORDS[now.level] + ": "), document.createTextNode(now.name)); hero.append(n); }
    const nx = nextHolidays(doc, tz, startMs + 86400000, 3);
    if (nx.length) {
      const n = el("p", "hnote"), day = ds => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(Date.parse(ds + "T12:00:00Z"));
      n.append(el("b", "", "Next holidays: "), document.createTextNode(nx.map(h => `${day(h.date)} ${h.name}${h.level === "m" ? " (most regions)" : ""}`).join(" · ")));
      hero.append(n);
    } else if (!doc) hero.append(el("p", "hnote", "Public holidays for this country are not listed yet."));
  }
  if (sh.own.ambiguous) hero.append(el("p", "hamb", `${sh.own.abbr} also means ${sh.own.ambiguous}: add the UTC offset when you say it.`));

  // Say it: one line to paste.
  const say = el("div", "ssay"), line = el("pre", "msg", sayLine(sh)), copy = el("button", "primary", "Copy"), note = el("span", "fine");
  copy.type = "button"; note.setAttribute("role", "status");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(line.textContent); note.textContent = "Copied"; } catch { note.textContent = "Select and copy"; }
    setTimeout(() => { note.textContent = ""; }, 2500);
  });
  say.append(line, el("div", "srow", ""));
  say.lastChild.append(copy, note);
  body.append(hero, say);

  const all = el("ul", "tiles");
  all.append(...sh.others.map(r => { const t = tile(r, r.label, startMs); t.classList.add("who2"); return t; }), ...sh.common.map(r => tile(r, r.label, startMs)));
  const key = el("p", "fine rkey");
  for (const t of [0, 1, 2, 3]) { const sw = el("span", "rki"), c = el("i", "rkd t" + t); sw.append(c, document.createTextNode(TIER_WORDS[t])); key.append(sw); }
  body.append(all, key);

  // In the news: one or two headlines for this place, filled in when they arrive. No headlines, no section.
  const news = el("section", "news"); news.hidden = true; body.insertBefore(news, all);
  fetchHeadlines({ name: p.name, countryCode: code }, { apiBase: API_BASE }).then(items => {
    if (seq !== sheetSeq || !items.length) return;
    const ul = el("ul", "nlist");
    for (const it of items) {
      const li = el("li"), a = el("a", "", it.title); a.href = it.link; a.target = "_blank"; a.rel = "noopener noreferrer";
      li.append(a, el("span", "nsrc", [it.section ? `${it.source} · ${it.section}` : it.source, ago(it.published)].filter(Boolean).join(" · ")));
      ul.append(li);
    }
    const h = el("h3"); h.append(icon("news"), document.createTextNode(" In the news"));
    news.replaceChildren(h, ul, el("p", "fine", "Headlines from the Guardian, matched on the place's name (it may be a namesake)."));
    news.hidden = false;
  });
  if (!$("sheet").open) $("sheet").showModal();

  loadFlagDoc(code).then(doc => {
    if (seq !== sheetSeq || !doc) return;
    const era = presentFlag(doc);
    if (doc.name) $("sheet-country").textContent = doc.name;
    if (era) { flag.src = svgDataUrl(era.art); flag.alt = "Flag of " + (doc.name || countryName(code)); flag.hidden = false; }
    if (typeof doc.page === "string" && doc.page.startsWith("https://recordatlas.org/")) { $("sheet-more").href = doc.page; $("sheet-more").hidden = false; }
  });
}
$("sheet-close").addEventListener("click", () => $("sheet").close());
$("sheet").addEventListener("click", e => { if (e.target === $("sheet")) $("sheet").close(); });   // a click on the backdrop

/* ---------- the meeting: frame, per-place clocks, share link ---------- */
function renderMeet() {
  ensureHolidays(); ensureNews();
  syncMap(); queueSaveLast();
  if (!state.places.length) { $("when").replaceChildren(); $("best").replaceChildren(); return; }
  const ds = dayStart(), i = slotIndex(), tz0 = anchor(), startMs = state.startMs, endMs = startMs + state.durMin * 60000;
  const meet = $("meet");
  if (meet) {
    const w = Math.min(state.durMin / 30, SLOTS - i);
    meet.style.left = (i / SLOTS * 100) + "%"; meet.style.width = (w / SLOTS * 100) + "%";
    meet.setAttribute("aria-valuenow", String(i));
    meet.setAttribute("aria-valuetext", `${fmtDay(tz0, startMs)} ${clock(tz0, startMs)} to ${clock(tz0, endMs)} in ${state.places[0].name}`);
    meet.querySelector(".lbl").textContent = `${clock(tz0, startMs)}–${clock(tz0, endMs)}`;
  }
  document.querySelectorAll(".who").forEach(w => {
    const idx = +w.dataset.i, p = state.places[idx], lt = w.querySelector(".lt");
    let inp = lt.querySelector("input");
    if (!inp) {                                              // type a time in any row and every place follows: that is the converter
      inp = el("input", "lti"); inp.type = "time"; inp.setAttribute("aria-label", `Time in ${p.name}. Type a time to see it everywhere`);
      inp.addEventListener("change", () => { if (!inp.value) return; const [h, m] = inp.value.split(":").map(Number); setLocalTime(state.places[idx].timeZone, h, m); });
      lt.append(inp, el("span", "ltx"));
    }
    if (document.activeElement !== inp) inp.value = clock(p.timeZone, startMs);
    const rel = idx ? relation(p.timeZone, tz0, state.places[0].name, startMs).text : "your reference clock";
    const ltx = lt.querySelector(".ltx"), rsh = idx ? dayShift(p.timeZone, tz0, startMs) : 0;
    ltx.textContent = `${zoneNames(p.timeZone, cc(p), startMs).abbr} · ${fmtDay(p.timeZone, startMs)}`;
    if (rsh) ltx.append(" ", dayChip(rsh));
    lt.title = `${p.name}: ${rel}`;
    const nm = w.querySelector(".nm"); let tag = nm.querySelector(".hol");
    let nw = nm.querySelector(".nw"); const hasNews = newsFor(p).length > 0;
    if (hasNews && !nw) { nw = el("span", "nw"); nw.append(icon("news")); nw.title = "There are headlines for this place: open its card"; nm.append(nw); }
    else if (!hasNews && nw) nw.remove(); const h = holidayFor(idx, startMs);
    if (h) { if (!tag) { tag = el("span", "hol"); nm.append(tag); } tag.textContent = h.level === "n" ? "Holiday" : "Regional holiday"; tag.title = `${h.name}: ${LEVEL_WORDS[h.level]}`; tag.className = "hol " + h.level; }
    else if (tag) tag.remove();
  });

  let msg = messageFor(state.places, startMs, endMs, state.durMin, null);
  $("msg").textContent = msg + "\n\n" + location.href;
  renderHowto(startMs);
  renderWatch(startMs);
  renderBest(ds);
  renderWeek(ds);
  if ($("story").open) renderStory();
  $("day").value = `${dayParts().y}-${pad(dayParts().mo)}-${pad(dayParts().d)}`;
  $("dur").value = String(state.durMin);
  try { history.replaceState(null, "", "#" + encode(state)); } catch { /* sandboxed frame */ }
}

/** What the sky is doing for someone at this local minute. */
function skyIcon(m) {
  if (m < 300 || m >= 1320) return "moon";
  if (m < 480) return "sunrise";
  if (m < 1020) return "sun";
  if (m < 1200) return "sunset";
  return "moon";
}
const VERDICT = ["Everyone in working hours", "Everyone awake; someone early or in the evening", "Someone is up very early or late", "Someone is asleep"];

/** What ranks the starts: the day's bands. */
const bestOpts = () => ({ bands: bands(), conflicts: () => 0 });

function renderBest(ds) {
  const out = $("best"); out.replaceChildren();
  const best = bestStarts(zones(), ds, state.durMin, 4, bestOpts()), tz0 = anchor();
  if (best.length && !best[0].comfortable) out.append(el("li", "note", "No time that day keeps everyone out of the very early hours or the night. The best compromises are below."));
  best.forEach((b, rank) => {
    const li = el("li"), btn = el("button", "card w" + b.worst); btn.type = "button";
    btn.setAttribute("aria-pressed", String(b.startMs === state.startMs));
    const head = el("span", "card-head");
    head.append(el("span", "rank", rank === 0 ? "★ Best fit" : b.comfortable ? "Also good" : "Compromise"));
    btn.append(head);
    const big = el("span", "big");
    big.append(el("b", "", clock(tz0, b.startMs)), el("small", "", ` ${state.places[0].name}`));
    btn.append(big);
    const who = el("span", "pills");
    for (const p of state.places) {
      const sc = windowScore([p.timeZone], b.startMs, state.durMin, bands()), m = minuteOfDay(p.timeZone, b.startMs), sh = dayShift(p.timeZone, tz0, b.startMs);
      const pill = el("span", "pill t" + sc.worst);
      pill.title = `${p.name}: ${TIER_WORDS[sc.worst]}`;
      pill.append(icon(moodOf(sc.worst)), el("span", "pn", p.name), el("span", "pt", clock(p.timeZone, b.startMs)));
      if (sh) pill.lastChild.append(" ", dayChip(sh));
      who.append(pill);
    }
    btn.append(who);
    btn.append(el("span", "verdict w" + b.worst, VERDICT[b.worst]));
    const offs = state.places.map((p, i) => ({ p, h: holidayFor(i, b.startMs) })).filter(x => x.h && x.h.level === "n");
    if (offs.length) btn.append(el("span", "hnote", "Public holiday: " + offs.map(x => `${x.p.name} (${x.h.name})`).join(", ")));
    btn.addEventListener("click", () => { setSlot(b.i); centerMeet(); });
    li.append(btn); out.append(li);
  });
}

/** This week: one chip a day with the best start, how kind it is to everyone, and whose weekend it lands on. Tap one to go there. */
function renderWeek(ds) {
  const ol = $("week"); ol.replaceChildren();
  const tz0 = anchor(), plan = weekPlan(zones(), tz0, weekStart(tz0, state.startMs, Date.now()), state.durMin, { bands: bands(), nowMs: Date.now(), holiday: holidayFor });
  const dayName = ms => new Intl.DateTimeFormat("en-GB", { timeZone: tz0, weekday: "short" }).format(ms), dayNum = ms => new Intl.DateTimeFormat("en-GB", { timeZone: tz0, day: "numeric", month: "short" }).format(ms);
  for (const d of plan) {
    const li = el("li"), btn = el("button", "wk w" + d.worst + (d.star ? " star" : "") + (d.weekend.length ? " wkend" : "")); btn.type = "button";
    const hn = d.holidays.filter(h => h.level === "n"), hr = d.holidays.filter(h => h.level !== "n");
    const names = [...new Set([...d.weekend, ...hn.map(h => h.i)])].map(i => state.places[i].name);
    const why = [...d.weekend.filter(i => !hn.some(h => h.i === i)).map(i => `${state.places[i].name}: weekend`), ...hn.map(h => `${state.places[h.i].name}: ${h.name}`), ...hr.map(h => `${state.places[h.i].name}: ${h.name} (${h.level === "m" ? "most regions" : "some regions"})`)];
    btn.disabled = d.past; btn.setAttribute("aria-pressed", String(d.dayMs === ds));
    btn.title = `${dayName(d.dayMs)} ${dayNum(d.dayMs)}: ${clock(tz0, d.startMs)} ${state.places[0].name}. ${TIER_WORDS[d.worst][0].toUpperCase() + TIER_WORDS[d.worst].slice(1)} for the worst-placed person${names.length ? ". Day off for " + names.join(", ") : ""}${why.length ? " (" + why.join("; ") + ")" : ""}${d.past ? ". Already over" : ""}.`;
    const top = el("span", "wd"); top.append(el("b", "", dayName(d.dayMs)), el("small", "", dayNum(d.dayMs)));
    const mid = el("span", "wm"); mid.append(icon(moodOf(d.worst)), el("span", "wt", clock(tz0, d.startMs)));
    btn.append(top, mid, el("span", "wx", d.star ? "★ best day" : names.length ? "day off: " + names.join(", ") : hr.length ? "holiday in parts of " + state.places[hr[0].i].name : TIER_WORDS[d.worst]));
    btn.addEventListener("click", () => { state.live = false; syncLive(); const before = dayStart(); state.startMs = d.startMs; if (dayStart() !== before) renderBoard(); else renderMeet(); });
    li.append(btn); ol.append(li);
  }
}

/** The weekly-call watch: each week in the next year when a clock change moves this call for someone. */
function renderWatch(ms) {
  const box = $("watch"), ul = $("watchlist");
  box.hidden = state.places.length < 2; ul.replaceChildren();
  if (box.hidden) return;
  const changes = clockChanges(state.places, ms), tz0 = anchor();
  if (!changes.length) { ul.append(el("li", "calm", `No clock change in the next year moves a weekly call at ${clock(tz0, ms)} ${state.places[0].name} for anyone here.`)); return; }
  for (const c of changes) {
    const li = el("li"), later = c.shiftMin > 0, h = Math.abs(c.shiftMin) / 60;
    li.append(el("b", "", new Intl.DateTimeFormat("en-GB", { timeZone: tz0, weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(c.whenMs)));
    li.append(el("span", "", `${c.why}. The call moves ${h} h ${later ? "later" : "earlier"} for ${c.place}: ${c.before} becomes ${c.after}.`));
    ul.append(li);
  }
  ul.append(el("li", "fine", `Holding ${state.places[0].name}'s clock fixed. Changes are by date, so a week either side can differ for a place that changes on another day.`));
}

function renderHowto(ms) {
  const box = $("howto"); box.replaceChildren();
  const add = (...t) => { const p = el("p"); p.append(...t); box.append(p); };
  const [a, b] = state.places;
  add(el("b", "", "UTC"), " is the world's reference clock. Every place's time is UTC plus or minus some hours, so ", el("b", "", "UTC+10"), " means ten hours ahead of it. ", el("b", "", "GMT"), " is the same clock for everyday use; it is also the British winter name.");
  add(el("b", "", "Standard and daylight time. "), "Where clocks change, the name changes too (EST in winter, EDT in summer; CET, then CEST) and the offset moves by an hour. The list above uses the date you picked, so it is right for that day.");
  if (a && b) {
    const na = zoneNames(a.timeZone, a.country, ms), nb = zoneNames(b.timeZone, b.country, ms), gap = (nb.offsetMin - na.offsetMin) / 60;
    add(el("b", "", "How it converts. "), `${a.name} is ${na.utc} and ${b.name} is ${nb.utc}. The gap is ${gap === 0 ? "nothing" : Math.abs(gap) + " hours"}` + (gap ? `, so ${gap > 0 ? "add" : "take"} ${Math.abs(gap)} h ${gap > 0 ? "to" : "from"} ${a.name}'s time to get ${b.name}'s (the date can change too).` : "."));
  } else add(el("b", "", "How it converts. "), "Add a second place and the exact sum appears here. Subtract one place's UTC offset from the other's and that is the gap.");
  const seen = [...new Set(state.places.map(p => zoneNames(p.timeZone, cc(p), ms).abbr))].filter(x => AMBIGUOUS[x]);
  if (seen.length) add(el("b", "", "Careful with these. "), seen.map(x => `${x} can mean ${AMBIGUOUS[x]}`).join("; ") + ". That is why each line also shows the UTC offset: the offset cannot be misread.");
  add(el("span", "fine", "Zones are where each place is today. Names come from your browser's time zone database."));
}

/* ---------- places ---------- */
function addPlace(p) {
  if (state.places.length >= MAX_PLACES) { setSource(`That is ${MAX_PLACES} places, the most a link can hold.`); return; }
  const same = state.places.some(q => q.timeZone === p.timeZone && q.name === p.name && (q.country || "") === (p.country || ""));
  if (same) return;
  const first = !state.places.length;
  state.places.push({ name: p.name, country: p.country || "", timeZone: p.timeZone, lat: p.lat ?? null, lon: p.lon ?? null });
  if (first || state.startMs == null) chooseStart();
  renderBoard();
}
function removePlace(i) {
  state.places.splice(i, 1);
  if (state.places.length && i === 0) chooseStart(state.startMs);
  renderBoard();
}
/** The first start on this day: keep the given instant if there is one, else today's best. */
function chooseStart(keep) {
  const tz = anchor();
  if (!tz) return;
  if (state.live) { state.startMs = nowStart(); return; }
  if (keep != null) { const p = partsAt(tz, keep); state.startMs = zonedMidnight(tz, p.y, p.mo, p.d) + Math.round((keep - zonedMidnight(tz, p.y, p.mo, p.d)) / STEP) * STEP; return; }
  const t = partsAt(tz, Date.now()), ds = zonedMidnight(tz, t.y, t.mo, t.d);
  state.startMs = (bestStarts(zones(), ds, state.durMin, 1, bestOpts())[0] || { startMs: ds + 18 * STEP }).startMs;
}

/* ---------- search box ---------- */
let seq = 0, picks = [], active = -1;
function setSource(msg) { $("source").textContent = msg || ""; }
function renderResults(res, q) {
  const ul = $("results"); ul.replaceChildren(); picks = res.places; active = res.places.length ? 0 : -1;
  if (!res.places.length) {
    const li = el("li", "empty", res.source === "atlas"
      ? `Nothing under "${q}" in the Record Atlas. That is not a finding that the place does not exist.`
      : `Not in the built-in list of ${seed.length.toLocaleString("en-GB")} larger places, and the Record Atlas could not be reached. That says nothing about whether "${q}" exists.`); li.setAttribute("role", "option"); ul.append(li);
  }
  res.places.forEach((p, i) => {
    const li = el("li"); li.setAttribute("role", "option"); li.id = "r" + i; li.setAttribute("aria-selected", String(i === 0));
    li.append(el("span", "nm", `${p.name}${p.country ? ", " + p.country : ""}`));
    const bits = [p.timeZone];
    if (p.writtenAs) bits.push(`also written “${p.writtenAs}”`);
    if (typeof p.size === "string" && p.size) bits.push(p.size);
    li.append(el("span", "sub", bits.join(" · ")));
    li.addEventListener("pointerdown", e => { e.preventDefault(); choose(i); });
    ul.append(li);
  });
  ul.hidden = false; $("q").setAttribute("aria-expanded", "true");
  setSource(res.source === "atlas"
    ? (res.ambiguous ? "" : "Searched the Record Atlas.")             // several places sharing a name is plain from the list itself
    : "Record Atlas place search could not be reached, so this searched a built-in list of " + seed.length.toLocaleString("en-GB") + " larger places (small towns and villages are missing).");
}
function closeResults() { $("results").hidden = true; $("q").setAttribute("aria-expanded", "false"); }
function choose(i) { const p = picks[i]; if (!p) return; if (p.ask) { closeResults(); $("q").value = ""; runAsk(p.ask); return; } addPlace(p); $("q").value = ""; closeResults(); $("q").focus(); }
function markActive() {
  [...$("results").children].forEach((li, i) => li.setAttribute("aria-selected", String(i === active)));
  const a = $("results").children[active]; if (a) $("q").setAttribute("aria-activedescendant", a.id);
}
let timer;
$("q").addEventListener("input", () => {
  clearTimeout(timer);
  const q = $("q").value.trim();
  if (q.length < 2) { closeResults(); setSource(""); return; }
  const ask = parseAsk(q);
  if (ask) { seq++; renderAsk(ask); return; }                // a plan, not a place name: show what it means and wait for Enter
  timer = setTimeout(async () => {
    const mine = ++seq, res = await findPlaces(q, { apiBase: API_BASE, seed });
    if (mine === seq && $("q").value.trim() === q) renderResults(res, q);
  }, 160);
});
$("q").addEventListener("keydown", e => {
  if (e.key === "ArrowDown" && picks.length) { active = (active + 1) % picks.length; markActive(); e.preventDefault(); }
  else if (e.key === "ArrowUp" && picks.length) { active = (active - 1 + picks.length) % picks.length; markActive(); e.preventDefault(); }
  else if (e.key === "Enter" && active >= 0 && !$("results").hidden) { choose(active); e.preventDefault(); }
  else if (e.key === "Escape") closeResults();
});
$("q").addEventListener("blur", () => setTimeout(closeResults, 120));

/* ---------- typing a plan: "meet with someone in Montreal at 8pm", "best time from Montreal, Brisbane, Singapore" ---------- */
const nice = n => n.replace(/\b\p{L}/gu, c => c.toUpperCase());
function describeAsk(a) {
  const bits = [];
  if (a.places.length) bits.push(a.replace ? `show ${a.places.map(nice).join(", ")}` : `add ${a.places.map(nice).join(", ")}`);
  if (a.time) { const t = `${String(a.time.h).padStart(2, "0")}:${String(a.time.m).padStart(2, "0")}`; bits.push(`at ${t} ${a.timeFor != null && a.places[a.timeFor] ? "in " + nice(a.places[a.timeFor]) : "your first place's time"}`); }
  else bits.push("find the best time");
  if (a.day) bits.push(a.day.kind === "weekday" ? (a.day.next ? "next " : "on ") + ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][a.day.dow] : a.day.kind);
  if (a.durMin) bits.push(`for ${a.durMin} min`);
  return bits.join(" · ");
}
function renderAsk(a) {
  const ul = $("results"); ul.replaceChildren(); picks = [{ ask: a }]; active = 0;
  const li = el("li"); li.setAttribute("role", "option"); li.id = "r0"; li.setAttribute("aria-selected", "true");
  li.append(el("span", "nm", "Plan it"), el("span", "sub", describeAsk(a) + " · press Enter"));
  li.addEventListener("pointerdown", e => { e.preventDefault(); choose(0); });
  ul.append(li); ul.hidden = false; $("q").setAttribute("aria-expanded", "true"); setSource("");
}
async function runAsk(a) {
  setSource(a.places.length ? `Looking up ${a.places.map(nice).join(", ")}…` : "");
  const found = await Promise.all(a.places.map(q => findPlaces(q, { apiBase: API_BASE, seed, limit: 8 })));
  const chosen = found.map(r => r.places[0] || null), notes = [], shared = [];
  found.forEach((r, i) => {
    if (!r.places[0]) notes.push(`Could not find "${nice(a.places[i])}" in the Record Atlas (that does not mean it does not exist).`);
    else {                                                   // only a real namesake (the same name in another country) is worth saying
      const exact = r.places.filter(p => p.match === "name" || p.match === "other name");
      if (new Set(exact.map(p => p.country)).size > 1) shared.push(`${r.places[0].name}, ${r.places[0].country}`);
    }
  });
  if (shared.length) notes.push(`Several places share the name${shared.length > 1 ? "s" : ""}; I used the largest: ${shared.join("; ")}. Search it by name to pick another.`);
  const picked = chosen.filter(Boolean), toPlace = p => ({ name: p.name, country: p.country || "", timeZone: p.timeZone, lat: p.lat ?? null, lon: p.lon ?? null });
  const undo = { places: state.places.map(p => ({ ...p })), startMs: state.startMs, live: state.live, durMin: state.durMin };
  const sameP = (x, y) => x.timeZone === y.timeZone && x.name === y.name && (x.country || "") === (y.country || "");
  if (a.replace && picked.length >= 2) state.places = picked.filter((p, i) => picked.findIndex(q => sameP(q, p)) === i).map(toPlace).slice(0, MAX_PLACES);
  else for (const p of picked) if (state.places.length < MAX_PLACES && !state.places.some(q => sameP(q, p))) state.places.push(toPlace(p));
  if (!state.places.length) { setSource(notes.join(" ")); return; }
  const target = a.timeFor != null && chosen[a.timeFor] ? Math.max(0, state.places.findIndex(q => sameP(q, chosen[a.timeFor]))) : 0;
  const tz0 = state.places[0].timeZone, tzT = state.places[target].timeZone, nowMs = Date.now();
  state.live = false; syncLive();
  if (a.durMin) { state.durMin = a.durMin; $("dur").value = String(a.durMin); }
  // the day: the one asked for, else the day on screen (today when it was live)
  const baseMs = undo.live || undo.startMs == null ? nowMs : undo.startMs;
  const dayOf = (tz, shift) => {
    const p = partsAt(tz, baseMs); let k = shift;
    if (a.day && a.day.kind === "tomorrow") k += 1;
    if (a.day && a.day.kind === "weekday") { k += a.day.next ? 1 : 0; while (new Date(Date.UTC(p.y, p.mo - 1, p.d + k)).getUTCDay() !== a.day.dow) k++; }
    const t = new Date(Date.UTC(p.y, p.mo - 1, p.d + k)); return zonedMidnight(tz, t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
  };
  const over = ms => ms + state.durMin * 60000 <= nowMs;
  if (a.time) {
    let ms = dayOf(tzT, 0) + (a.time.h * 60 + a.time.m) * 60000;
    if (!a.day && over(ms)) ms = dayOf(tzT, 1) + (a.time.h * 60 + a.time.m) * 60000;   // "at 8pm" said after 8pm means the next one
    state.startMs = ms;
  } else {
    const ds = dayOf(tz0, 0), list = bestStarts(zones(), ds, state.durMin, 12, bestOpts());
    state.startMs = (list.find(b => !over(b.startMs)) || list[0] || { startMs: ds + 18 * STEP }).startMs;
  }
  renderBoard();
  const src = $("source"), undoBtn = el("button", "linkbtn", "Undo"); undoBtn.type = "button";
  undoBtn.addEventListener("click", () => { state.places = undo.places; state.startMs = undo.startMs; state.durMin = undo.durMin; $("dur").value = String(undo.durMin); state.live = undo.live; syncLive(); setSource(""); renderBoard(); });
  const when = `${fmtDay(tz0, state.startMs)}, ${clock(tz0, state.startMs)} ${state.places[0].name}`;
  src.replaceChildren(document.createTextNode(`${a.time ? "Meeting set to" : "Best fit:"} ${when}. ${notes.join(" ")} `), undoBtn);
  document.querySelector(".best") && document.querySelector(".best").scrollIntoView({ block: "nearest", behavior: "smooth" });
}

/* ---------- controls ---------- */
/** "It is 15:00 in this zone": move the meeting so that place's clock reads that, on the date it already has there. */
function setLocalTime(tz, h, m) {
  if (!anchor() || state.startMs == null) return;
  const p = partsAt(tz, state.startMs), before = dayStart();
  state.live = false; syncLive();
  state.startMs = zonedMidnight(tz, p.y, p.mo, p.d) + (h * 60 + m) * 60000;
  if (dayStart() !== before) renderBoard(); else renderMeet();   // the same day keeps the box you are typing in
}
function stepHours(n) {
  if (state.startMs == null) return;
  state.live = false; syncLive();
  const before = dayStart(); state.startMs += n * 3600000;
  if (dayStart() !== before) renderBoard(); else renderMeet();
}
$("earlier").addEventListener("click", () => stepHours(-1));
$("later").addEventListener("click", () => stepHours(1));
$("dur").addEventListener("change", () => { state.durMin = +$("dur").value; renderMeet(); });
$("day").addEventListener("change", () => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec($("day").value);
  if (!m || !anchor()) return;
  const mins = minuteOfDay(anchor(), state.startMs);
  state.live = false; syncLive();
  state.startMs = zonedMidnight(anchor(), +m[1], +m[2], +m[3]) + mins * 60000;
  renderBoard();
});
$("copy").addEventListener("click", async () => {
  const out = $("copied");
  try { await navigator.clipboard.writeText(location.href); out.textContent = "Link copied."; }
  catch { out.textContent = "Copy the address from the bar: it holds this meeting."; }
  setTimeout(() => { out.textContent = ""; }, 3000);
});
function syncMode() { $("modenote").textContent = MODES.work.note; }
$("copymsg").addEventListener("click", async () => {
  const out = $("copiedmsg");
  try { await navigator.clipboard.writeText($("msg").textContent); out.textContent = "Message copied."; }
  catch { out.textContent = "Select the text above and copy it."; }
  setTimeout(() => { out.textContent = ""; }, 3000);
});
$("ics").addEventListener("click", () => {
  if (!state.places.length) return;
  const names = state.places.map(p => p.name), startMs = state.startMs, endMs = startMs + state.durMin * 60000;
  const text = buildIcs({ title: `Call: ${names.slice(0, 3).join(", ")}${names.length > 3 ? " +" + (names.length - 3) : ""}`, startMs, durMin: state.durMin,
    description: messageFor(state.places, startMs, endMs, state.durMin, null), url: location.href });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  a.download = "awake-meeting.ics"; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

/* ---------- the story of each place (optional; from the Atlas's era maps and flag histories) ---------- */
let storyDoc = null, storyDrawn = "";
const storyKey = () => state.places.map(p => `${p.name}|${p.lat}|${p.lon}`).join(";");
function flagImg(art, alt, cls) {
  const img = el("img", cls); img.alt = alt; img.loading = "lazy"; img.decoding = "async";
  img.src = svgDataUrl(art); return img;
}
function storyCard(p, st) {
  const card = el("article", "scard"), cname = p.country || p.wording || "";
  const head = el("div", "shead");
  const era = st.flags ? flagTimeline(st.flags)[0] : null;
  if (era && era.art) head.append(flagImg(era.art, `The flag of ${st.flags.name} today`, "sflag"));
  const ht = el("div", "stitle");
  ht.append(el("h3", "", p.name), el("span", "fine", cname || "No country on record"));
  head.append(ht); card.append(head);

  const main = st.regions[0];
  if (main) {
    const rulers = rulersOf(main);
    card.append(el("p", "ssum", summary(p.name, rulers)));
    const tl = el("ol", "rulers");
    for (const r of rulers) {
      const li = el("li", r.to >= 2026 ? "cur" : "");
      li.append(el("span", "ryrs", r.years), el("span", "rpol", r.polity));
      tl.append(li);
    }
    card.append(el("p", "slabel", `Who ruled the ground · ${main.label}`), tl);
    const more = st.regions.slice(1, 4).map(r => r.label);
    if (more.length) card.append(el("p", "fine", "Also within: " + more.join("; ") + "."));
  } else {
    card.append(el("p", "fine", "The Atlas has no era map covering this spot yet. That is a gap in the Atlas, not a finding about the place."));
  }

  if (st.flags && st.flags.eras.length) {
    const eras = flagTimeline(st.flags);
    card.append(el("p", "slabel", `Flags of ${st.flags.name}, newest first`));
    const strip = el("ul", "flags");
    for (const e of eras) {
      const li = el("li", "flagera" + (e.present ? " cur" : ""));
      if (e.art) li.append(flagImg(e.art, `Flag of ${e.polity}, ${e.dates}`, "fimg"));
      li.append(el("b", "", e.polity), el("span", "fdates", e.dates));
      const tags = (e.tags || []).slice(0, 3);
      if (tags.length) li.append(el("span", "ftags", tags.join(" · ")));
      strip.append(li);
    }
    strip.tabIndex = 0; strip.setAttribute("aria-label", `Flags of ${st.flags.name}`);
    card.append(strip);
    if (st.flags.page && /^https:\/\/recordatlas\.org\//.test(st.flags.page)) {
      const a = el("a", "slink", "All the flags on Record Atlas"); a.href = st.flags.page; a.target = "_blank"; a.rel = "noopener";
      card.append(a);
    }
  } else if (/^[A-Za-z]{2}$/.test(p.country || "")) {
    card.append(el("p", "fine", "The Atlas has no flag page for this country yet. That is a gap in the Atlas, not a finding."));
  }
  return card;
}
async function renderStory() {
  const box = $("storybody"), key = storyKey();
  if (key === storyDrawn || !state.places.length) return;
  storyDrawn = key;
  box.replaceChildren(el("p", "fine", "Reading the Atlas…"));
  const out = [];
  for (const p of state.places) {
    const st = await loadStory(p, { regionsDoc: storyDoc });
    storyDoc = st.regionsDoc || storyDoc;
    out.push(storyCard(p, st));
    if (storyDrawn !== key) return;   // places changed while loading: a newer draw owns the box
  }
  const grid = el("div", "sgrid"); grid.append(...out);
  box.replaceChildren(grid, el("p", "fine sfoot", "This is history from the Record Atlas's era maps and flag pages, not advice on manners, and nothing in it is about any person. Dates are the Atlas's own words; the borders are drawn loosely."));
}
$("story").addEventListener("toggle", () => { if ($("story").open) renderStory(); });

/* ---------- saved groups (this device only) ---------- */
const store = () => { try { return window.localStorage; } catch { return null; } };
function renderGroups(note) {
  const ul = $("grouplist"), s = store(); ul.replaceChildren();
  $("groupmsg").textContent = note || "";
  if (!s) { $("groupmsg").textContent = "This browser will not keep groups (storage is blocked)."; return; }
  const groups = listGroups(s);
  if (!groups.length) { ul.append(el("li", "fine", "Nothing saved yet. Set up the places, then save them here to come back to.")); return; }
  for (const g of groups) {
    const li = el("li", "group"), head = el("div", "ghead");
    head.append(el("b", "", g.name), el("span", "gmeta", `${g.durMin} min`));
    const pills = el("div", "gpl"); for (const p of g.places) pills.append(el("span", "pill t0", p.name));
    const act = el("div", "gact"), load = el("button", "ghost", "Load"), del = el("button", "ghost", "Delete");
    load.type = del.type = "button";
    load.addEventListener("click", () => {
      state.places = g.places.map(p => ({ ...p })); state.durMin = g.durMin;
      for (const p of state.places) if (!p.country) p.wording = countryForZone(seed, p.timeZone);
      syncMode(); chooseStart(); renderBoard(); window.scrollTo({ top: 0, behavior: "smooth" });
    });
    del.addEventListener("click", () => { deleteGroup(s, g.id); renderGroups(`Deleted "${g.name}".`); });
    act.append(load, del); li.append(head, pills, act); ul.append(li);
  }
}
$("groupform").addEventListener("submit", e => {
  e.preventDefault();
  const s = store(); if (!s) return renderGroups();
  const r = saveGroup(s, { name: $("groupname").value, places: state.places, mode: state.mode, durMin: state.durMin, routines: state.routines });
  if (r.ok) $("groupname").value = "";
  renderGroups(r.ok ? "Saved on this device." : r.reason);
});

$("theme").addEventListener("click", () => {
  const root = document.documentElement, dark = matchMedia("(prefers-color-scheme: dark)").matches;
  const cur = root.dataset.theme || (dark ? "dark" : "light"), next = cur === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("samesun-theme", next); } catch { /* private window */ }
});
try { const t = localStorage.getItem("samesun-theme"); if (t === "dark" || t === "light") document.documentElement.dataset.theme = t; } catch { /* ignore */ }

/* ---------- right now: the clocks tick ---------- */
function syncLive() {
  const b = $("nowbtn");
  b.setAttribute("aria-pressed", String(state.live));
  b.textContent = state.live ? "Live now" : "Back to now";
  b.classList.toggle("on", state.live);
}
$("nowbtn").addEventListener("click", () => {
  if (state.live) return;
  state.live = true; syncLive(); chooseStart(); renderBoard();
});
/** Each second the corner clock moves; each minute the meeting moves to the new minute and the pins, shadow and lists follow. */
function tick() {
  if (!state.live || !state.places.length || state.startMs == null) return;
  const s = nowStart();
  if (s !== state.startMs) {
    const before = dayStart();
    state.startMs = s;
    if (dayStart() !== before) renderBoard(); else renderMeet();
    const ds = dayStart(), n = document.querySelector(".tracks .now");
    if (n) n.style.left = ((Date.now() - ds) / (SLOTS * STEP) * 100) + "%";
  }
  chipText();
}
setInterval(tick, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });

/* ---------- start ---------- */
function load() {
  const from = decode(location.hash), q = new URLSearchParams(location.hash.replace(/^#/, ""));
  // A link with places is the plan. A bare address reopens on the places you last used on this device, then where you are.
  const last = from.places.length ? null : readLast(store()), keep = last && !q.has("m") && !q.has("d");
  state.durMin = keep ? last.durMin : DURATIONS.includes(from.durMin) ? from.durMin : 60;
  state.mode = "work"; state.routines = { ...DEFAULT_ROUTINES }; syncMode();          // links and saved groups from the old family mode open as plain work meetings
  state.places = from.places.length ? from.places : last ? last.places : [hereFromBrowser(Intl.DateTimeFormat().resolvedOptions().timeZone)];
  for (const p of state.places) if (!p.country) p.wording = countryForZone(seed, p.timeZone);
  state.live = from.startMs == null;                    // a link with a time is that meeting; a bare address is "right now"
  syncLive();
  chooseStart(from.startMs);
  if (from.startMs == null) chooseStart();
  renderBoard();
}
// replaceState (our own writes) never fires hashchange; a pasted or edited link does, and is read as a new plan.
window.addEventListener("hashchange", load);
(async () => {
  initMap();
  try { seed = expandSeed(await (await fetch(SEED_URL)).json()); } catch { seed = []; }
  load();
  renderGroups();
})();
