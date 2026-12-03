import { partsAt, zonedMidnight, tierAt, tierOfMinute, minuteOfDay, clock, zoneAbbr, dayShift, windowScore, bestStarts, TIER_WORDS } from "./zones.js";
import { encode, decode, MAX_PLACES, DURATIONS } from "./share.js";
import { findPlaces, hereFromBrowser, expandSeed, countryForZone } from "./places.js";
import { API_BASE, SEED_URL } from "./config.js";
import { buildIcs } from "./ics.js";
import { clockChanges } from "./watch.js";
import { listGroups, saveGroup, deleteGroup } from "./groups.js";
import { MODES, routinesHit, routineWindows, clashCount, promptText, toMin, fromMin, cleanRoutines, DEFAULT_ROUTINES } from "./profiles.js";
import { loadStory, rulersOf, summary, flagTimeline, svgDataUrl, yearsText, presentFlag, loadFlagDoc } from "./story.js";
import { saveLast, readLast } from "./last.js";
import { sheetFor, sayLine } from "./zonesheet.js";
import { createMap } from "./map.js";
import { pinPoint } from "./geo.js";
import { zoneNames, rangeText, dayText, relation, messageFor, AMBIGUOUS, utcLabel } from "./say.js";

const $ = id => document.getElementById(id);
const STEP = 30 * 60000, SLOTS = 48;
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const cc = p => p.country || p.wording || "";
const pad = n => String(n).padStart(2, "0");

const state = { places: [], startMs: null, durMin: 60, mode: "work", routines: { ...DEFAULT_ROUTINES } };
const bands = () => MODES[state.mode].bands;
const family = () => state.mode === "family";
let seed = [];

/* ---------- derived values ---------- */
const anchor = () => state.places[0] && state.places[0].timeZone;
function dayParts() { const p = partsAt(anchor(), state.startMs); return { y: p.y, mo: p.mo, d: p.d }; }
function dayStart() { const { y, mo, d } = dayParts(); return zonedMidnight(anchor(), y, mo, d); }
const slotIndex = () => Math.max(0, Math.min(SLOTS - 1, Math.round((state.startMs - dayStart()) / STEP)));
const fmtDay = (tz, ms) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "short", day: "numeric", month: "short" }).format(ms);
const zones = () => state.places.map(p => p.timeZone);

/* ---------- the timeline ---------- */
function renderBoard() {
  const board = $("board");
  board.replaceChildren();
  if (!state.places.length) { board.append(el("p", "empty-board", "Add a place to begin.")); return; }
  const ds = dayStart(), anchorTz = anchor();
  const names = el("div", "names"), tracks = el("div", "tracks");
  const rh = "50px";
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
      if (family()) { const w = [...routineWindows(state.routines)].reverse().find(x => mm >= x.from && mm < x.to); if (w) c.classList.add("rt", "r-" + w.id); }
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
    return { name: p.name, pt, tier: sc.worst, time: clock(p.timeZone, startMs), day: sh ? fmtDay(p.timeZone, startMs).split(" ")[0] : "",
      tip: `${p.name}: ${clock(p.timeZone, startMs)}, ${TIER_WORDS[sc.worst]}${pt && pt.approx ? " (pin is the largest place in this time zone)" : ""}`, ok: sc.worst === 0 };
  });
  mapView.update({ places: rows, sunMs: startMs + state.durMin * 30000 });
  const chip = $("chip"), good = rows.filter(r => r.ok).length;
  chip.hidden = false; chip.className = "chip glass w" + score.worst;
  $("chipwhen").textContent = `${fmtDay(tz0, startMs)}, ${clock(tz0, startMs)}–${clock(tz0, endMs)} ${state.places[0].name}`;
  $("chipsub").textContent = good === rows.length ? (rows.length === 1 ? "In " + TIER_WORDS[0] : `Everyone is in ${TIER_WORDS[0]}`) : `${good} of ${rows.length} in ${TIER_WORDS[0]}`;
}

/* ---------- the places you last used (this device only) ---------- */
let lastTimer = 0;
function queueSaveLast() { clearTimeout(lastTimer); lastTimer = setTimeout(() => saveLast(store(), state), 400); }   // dragging the meeting must not write on every move
window.addEventListener("pagehide", () => { clearTimeout(lastTimer); saveLast(store(), state); });

/* ---------- a place's sheet: its time in the zones people say, and its country and flag ---------- */
let sheetSeq = 0;
const countryName = code => { try { return code ? new Intl.DisplayNames(["en"], { type: "region" }).of(code) || "" : ""; } catch { return ""; } };
function zoneRow(r) {
  const li = el("li", "zr"), left = el("div", "zl"), right = el("div", "zt");
  left.append(el("b", "", r.abbr), el("span", "", r.label));
  right.append(el("span", "tm", r.time)); if (r.day) right.append(el("em", "dd", r.day));
  li.append(left, right, el("div", "zu", `${r.long} · ${r.utc}${r.dst ? " · daylight time" : ""}`));
  return li;
}
function openSheet(i) {
  const p = state.places[i];
  if (!p || state.startMs == null) return;
  const startMs = state.startMs, endMs = startMs + state.durMin * 60000, sh = sheetFor(p, state.places, startMs, endMs), seq = ++sheetSeq;
  const code = (p.country || p.wording || "").toUpperCase(), body = $("sheet-body"), flag = $("sheet-flag");
  $("sheet-title").textContent = p.name;
  $("sheet-country").textContent = countryName(code);
  flag.hidden = true; flag.removeAttribute("src"); $("sheet-more").hidden = true;
  body.replaceChildren();

  const when = el("div", "swhen");
  when.append(el("b", "", `${sh.own.day}, ${sh.own.time} ${sh.own.abbr}`), el("span", "", `${sh.own.long} · ${sh.own.utc}${sh.own.dst ? " · daylight time" : ""}`));
  if (sh.own.ambiguous) when.append(el("span", "samb", `${sh.own.abbr} also means ${sh.own.ambiguous}: add the UTC offset when you say it.`));
  const say = el("div", "ssay"), line = el("pre", "msg", sayLine(sh)), copy = el("button", "primary", "Copy"), note = el("span", "fine");
  copy.type = "button"; note.setAttribute("role", "status");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(line.textContent); note.textContent = "Copied."; } catch { note.textContent = "Select the text and copy it."; }
    setTimeout(() => { note.textContent = ""; }, 2500);
  });
  say.append(el("h3", "", "Say it"), line, el("div", "srow", ""), );
  say.lastChild.append(copy, note);
  body.append(when, say);
  if (sh.others.length) { const ul = el("ul", "zlist"); ul.append(...sh.others.map(zoneRow)); body.append(el("h3", "", "The others in this meeting"), ul); }
  const ul = el("ul", "zlist"); ul.append(...sh.common.map(zoneRow));
  body.append(el("h3", "", "Zones people ask about"), ul, el("p", "fine", "Names and offsets come from the time zone database for this date, so summer and winter names are right. The same abbreviation can mean different zones in different countries: say the UTC offset if in doubt."));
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
    const p = state.places[+w.dataset.i], lt = w.querySelector(".lt");
    lt.replaceChildren(el("b", "", clock(p.timeZone, startMs)), document.createTextNode(`${zoneNames(p.timeZone, cc(p), startMs).abbr} · ${fmtDay(p.timeZone, startMs)}`));
  });

  const list = $("when"); list.replaceChildren();
  for (const p of state.places) {
    const li = el("li"), sc = windowScore([p.timeZone], startMs, state.durMin, bands()), nm = zoneNames(p.timeZone, cc(p), startMs);
    const rel = relation(p.timeZone, tz0, state.places[0].name, startMs);
    const top = el("div", "line1");
    top.append(el("span", "pl", p.name + (p.country ? ", " + p.country : "")));
    top.append(el("span", "tm", `${dayText(p.timeZone, startMs)}, ${rangeText(p.timeZone, cc(p), startMs, endMs)} ${nm.abbr}`));
    top.append(el("span", "badge t" + sc.worst, TIER_WORDS[sc.worst]));
    const what = el("div", "what");
    what.append(el("span", "", `${nm.long}${nm.abbr !== nm.long && !nm.abbr.startsWith("UTC") ? " (" + nm.abbr + ")" : ""}`), el("span", "utc", nm.utc + (nm.dst ? " · daylight time" : "")), el("span", "rel", rel.text + (rel.sum ? ": " + rel.sum : "")));
    li.append(top, what);
    if (family()) { const hits = routinesHit(p.timeZone, startMs, state.durMin, state.routines); if (hits.length) li.append(chipRow(hits, p.name)); }
    list.append(li);
  }
  let msg = messageFor(state.places, startMs, endMs, state.durMin, null);
  if (family()) {
    const heads = state.places.flatMap(p => routinesHit(p.timeZone, startMs, state.durMin, state.routines).map(w => "• " + promptText(w, p.name)));
    if (heads.length) msg += "\n\nHeads-up:\n" + heads.join("\n");
  }
  $("msg").textContent = msg + "\n\n" + location.href;
  renderHowto(startMs);
  renderWatch(startMs);
  renderBest(ds);
  if ($("story").open) renderStory();
  $("day").value = `${dayParts().y}-${pad(dayParts().mo)}-${pad(dayParts().d)}`;
  $("dur").value = String(state.durMin);
  try { history.replaceState(null, "", "#" + encode(state)); } catch { /* sandboxed frame */ }
}

const SVG_NS = "http://www.w3.org/2000/svg";
const ICONS = {
  sun: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"],
  moon: ["M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"],
  sunrise: ["M17 18a5 5 0 0 0-10 0", "M12 3v6M9 6l3-3 3 3", "M2 18h20M4.9 11.1l1.4 1.4M19.1 11.1l-1.4 1.4"],
  sunset: ["M17 18a5 5 0 0 0-10 0", "M12 9V3M9 6l3 3 3-3", "M2 18h20M4.9 11.1l1.4 1.4M19.1 11.1l-1.4 1.4"],
  school: ["M22 10 12 5 2 10l10 5 10-5z", "M6 12v5c3 2.5 9 2.5 12 0v-5"],
  dinner: ["M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 11v10", "M17 3c-2 2-2.5 5-2.5 8H17v10"],
  bed: ["M2 19V8M2 15h20v4M22 19v-6a3 3 0 0 0-3-3h-8v5", "M6.5 12.5h.01"],
  star: ["M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"],
};
function icon(name, cls = "ic") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", cls); svg.setAttribute("aria-hidden", "true");
  for (const d of ICONS[name]) { const p = document.createElementNS(SVG_NS, "path"); p.setAttribute("d", d); svg.append(p); }
  return svg;
}
/** The routine chips for one place: an icon and a sentence each ("Denver: kids' bedtime"). */
function chipRow(hits, placeName) {
  const row = el("div", "chips");
  for (const w of hits) { const c = el("span", "chip r-" + w.id); c.append(icon(w.icon), document.createTextNode(promptText(w, placeName))); row.append(c); }
  return row;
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

/** What ranks the starts: the day's bands for this mode, and in family mode how few routines the call lands on. */
const bestOpts = () => ({ bands: bands(), conflicts: family() ? ms => clashCount(zones(), ms, state.durMin, state.routines) : () => 0 });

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
      pill.append(icon(skyIcon(m)), el("span", "pn", p.name), el("span", "pt", clock(p.timeZone, b.startMs) + (sh ? (sh > 0 ? " +1d" : " −1d") : "")));
      who.append(pill);
    }
    btn.append(who);
    btn.append(el("span", "verdict w" + b.worst, VERDICT[b.worst]));
    if (family()) {
      const hits = state.places.flatMap(p => routinesHit(p.timeZone, b.startMs, state.durMin, state.routines).map(w => ({ w, p })));
      const heads = el("span", "heads");
      if (!hits.length) heads.append(el("span", "clear", "Clear of school run, dinner and bedtime"));
      for (const { w, p } of hits) { const c = el("span", "chip r-" + w.id); c.append(icon(w.icon), document.createTextNode(promptText(w, p.name))); heads.append(c); }
      btn.append(heads);
    }
    btn.addEventListener("click", () => { setSlot(b.i); centerMeet(); });
    li.append(btn); out.append(li);
  });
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
function choose(i) { const p = picks[i]; if (!p) return; addPlace(p); $("q").value = ""; closeResults(); $("q").focus(); }
function markActive() {
  [...$("results").children].forEach((li, i) => li.setAttribute("aria-selected", String(i === active)));
  const a = $("results").children[active]; if (a) $("q").setAttribute("aria-activedescendant", a.id);
}
let timer;
$("q").addEventListener("input", () => {
  clearTimeout(timer);
  const q = $("q").value.trim();
  if (q.length < 2) { closeResults(); setSource(""); return; }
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

/* ---------- controls ---------- */
$("dur").addEventListener("change", () => { state.durMin = +$("dur").value; renderMeet(); });
$("day").addEventListener("change", () => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec($("day").value);
  if (!m || !anchor()) return;
  const i = slotIndex();
  state.startMs = zonedMidnight(anchor(), +m[1], +m[2], +m[3]) + i * STEP;
  renderBoard();
});
$("copy").addEventListener("click", async () => {
  const out = $("copied");
  try { await navigator.clipboard.writeText(location.href); out.textContent = "Link copied."; }
  catch { out.textContent = "Copy the address from the bar: it holds this meeting."; }
  setTimeout(() => { out.textContent = ""; }, 3000);
});
function syncMode() {
  document.querySelectorAll(".seg [data-mode]").forEach(b => b.setAttribute("aria-checked", String(b.dataset.mode === state.mode)));
  $("routines").hidden = !family(); $("rlegend").hidden = !family();
  $("modenote").textContent = MODES[state.mode].note;
  const r = state.routines;
  $("r-sch-a").value = fromMin(r.school[0]); $("r-sch-b").value = fromMin(r.school[1]);
  $("r-din-a").value = fromMin(r.dinner[0]); $("r-din-b").value = fromMin(r.dinner[1]); $("r-bed").value = fromMin(r.bed);
}
document.querySelectorAll(".seg [data-mode]").forEach(b => b.addEventListener("click", () => {
  if (state.mode === b.dataset.mode) return;
  state.mode = b.dataset.mode; syncMode();
  chooseStart(state.startMs); renderBoard();
}));
for (const id of ["r-sch-a", "r-sch-b", "r-din-a", "r-din-b", "r-bed"]) $(id).addEventListener("change", () => {
  const v = i => toMin($(i).value);
  state.routines = cleanRoutines({ school: [v("r-sch-a"), v("r-sch-b")], dinner: [v("r-din-a"), v("r-din-b")], bed: v("r-bed") ?? undefined });
  syncMode(); renderBoard();
});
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
    head.append(el("b", "", g.name), el("span", "gmeta", `${g.mode === "family" ? "Family" : "Work"} · ${g.durMin} min`));
    const pills = el("div", "gpl"); for (const p of g.places) pills.append(el("span", "pill t0", p.name));
    const act = el("div", "gact"), load = el("button", "ghost", "Load"), del = el("button", "ghost", "Delete");
    load.type = del.type = "button";
    load.addEventListener("click", () => {
      state.places = g.places.map(p => ({ ...p })); state.mode = g.mode; state.durMin = g.durMin; state.routines = g.routines;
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

/* ---------- start ---------- */
function load() {
  const from = decode(location.hash), q = new URLSearchParams(location.hash.replace(/^#/, ""));
  // A link with places is the plan. A bare address reopens on the places you last used on this device, then where you are.
  const last = from.places.length ? null : readLast(store()), keep = last && !q.has("m") && !q.has("d");
  state.durMin = keep ? last.durMin : DURATIONS.includes(from.durMin) ? from.durMin : 60;
  state.mode = keep ? last.mode : from.mode; state.routines = keep ? last.routines : from.routines; syncMode();
  state.places = from.places.length ? from.places : last ? last.places : [hereFromBrowser(Intl.DateTimeFormat().resolvedOptions().timeZone)];
  for (const p of state.places) if (!p.country) p.wording = countryForZone(seed, p.timeZone);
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
