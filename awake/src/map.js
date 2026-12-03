/* The map: satellite imagery with the sun's real shadow across it, a pin for each person (ringed by how their hour is for this
 * meeting), and dashed lines from the first place to the others. It is the Record Atlas look, drawn with Leaflet.
 *
 * Leaflet is loaded by index.html from a CDN. If it did not load (offline, blocked) createMap returns null and the page works
 * exactly as before without a map. Everything on the map is drawn from DOM nodes with textContent, never innerHTML, because place
 * names come from the link a visitor was sent. The map only DISPLAYS what the timeline already decided; it never decides an hour. */
import { sunAt, altitudeDeg, shadeAlpha } from "./sun.js";
import { gcArc, lonSpan } from "./geo.js";

const TILES = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
const ATTRIBUTION = "Imagery &copy; Esri, Maxar, Earthstar Geographics";   // a fixed string of ours, not user text
const CELL = 8;                                                              // the shadow is drawn in 8-pixel cells
const COPIES = [-360, 0, 360];                                               // the world repeats; pins and lines are drawn in each copy

const node = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

export function createMap(host, { onPick } = {}) {
  const L = typeof window !== "undefined" && window.L;
  if (!L || !host) return null;
  const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // How far out it may zoom: far enough that a narrow phone can show the whole world (256 px at zoom 0), never so far out that a wide screen repeats it.
  const minZoomFor = () => Math.max(0, Math.min(1, Math.log2(Math.max(host.clientWidth, 1) / 256) - 1));
  const map = L.map(host, { zoomControl: false, minZoom: minZoomFor(), maxZoom: 12, worldCopyJump: true, zoomSnap: 0.25, attributionControl: true, zoomAnimation: !calm, fadeAnimation: !calm, markerZoomAnimation: !calm })
    .setView([25, 15], 2);
  L.tileLayer(TILES, { attribution: ATTRIBUTION, maxNativeZoom: 12, maxZoom: 12 }).addTo(map);

  map.on("resize", () => map.setMinZoom(minZoomFor()));

  /* ---- the shadow of the night ---- */
  map.createPane("night").style.zIndex = 250;
  map.getPane("night").style.pointerEvents = "none";
  let sun = sunAt(Date.now()), nightOn = true, raf = 0;
  const Night = L.Layer.extend({
    onAdd(m) {
      this._m = m; const c = this._c = document.createElement("canvas");
      c.style.cssText = "position:absolute;pointer-events:none"; c.setAttribute("aria-hidden", "true");
      m.getPane("night").appendChild(c); m.on("moveend zoomend resize viewreset", this.draw, this); this.draw();
    },
    onRemove(m) { m.off("moveend zoomend resize viewreset", this.draw, this); this._c.remove(); },
    draw() {
      const m = this._m, c = this._c, size = m.getSize(), w = Math.ceil(size.x / CELL), h = Math.ceil(size.y / CELL);
      if (!(w > 0 && h > 0)) return;                                         // the map has no size yet (still hidden or collapsed)
      L.DomUtil.setPosition(c, m.containerPointToLayerPoint([0, 0]));
      c.width = w; c.height = h; c.style.width = size.x + "px"; c.style.height = size.y + "px";
      const ctx = c.getContext("2d"), img = ctx.createImageData(w, h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const ll = m.containerPointToLatLng([i * CELL + CELL / 2, j * CELL + CELL / 2]), alt = altitudeDeg(ll.lat, ll.lng, sun), o = (j * w + i) * 4;
        const twilight = alt > -3 && alt < 4;                                // a faint warm-violet edge where the sun is setting
        img.data[o] = twilight ? 60 : 6; img.data[o + 1] = twilight ? 30 : 10; img.data[o + 2] = twilight ? 60 : 34;
        img.data[o + 3] = Math.round(shadeAlpha(alt) * 255);
      }
      ctx.putImageData(img, 0, 0);
    },
  });
  const night = new Night().addTo(map);
  const redraw = () => { if (!nightOn || raf) return; raf = requestAnimationFrame(() => { raf = 0; night.draw(); }); };   // dragging the meeting moves the shadow, at most once a frame

  /* ---- pins and lines ---- */
  const lines = L.layerGroup().addTo(map), pinLayer = L.layerGroup().addTo(map);
  let pins = [], built = "", points = [];

  function pinNode(name) {
    const root = node("div", "pin t0"), dot = node("span", "dot"), lab = node("span", "lab"), nm = node("b", "pn", name), tm = node("span", "pt"), dd = node("i", "pd");
    lab.append(nm, tm, dd); root.append(dot, lab); root.setAttribute("role", "button"); root.tabIndex = 0;
    return { root, tm, dd };
  }

  function rebuild(places) {
    lines.clearLayers(); pinLayer.clearLayers(); pins = []; points = [];
    places.forEach((p, i) => {
      if (!p.pt) { pins.push(null); return; }
      points.push(p.pt);
      const copies = COPIES.map(shift => {
        const parts = pinNode(p.name);
        if (onPick) {
          parts.root.addEventListener("click", () => onPick(i));
          parts.root.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(i); } });
        }
        parts.marker = L.marker([p.pt.lat, p.pt.lon + shift], { icon: L.divIcon({ html: parts.root, className: "", iconSize: [0, 0] }), keyboard: false, interactive: !!onPick, zIndexOffset: 1000 - i }).addTo(pinLayer);
        return parts;
      });
      pins.push(copies);
      if (i > 0 && places[0].pt) {
        const arc = gcArc(places[0].pt, p.pt, 48);
        for (const shift of COPIES) L.polyline(arc.map(([la, lo]) => [la, lo + shift]), { color: "#ffffff", weight: 2, opacity: shift ? 0.4 : 0.75, dashArray: "2 7", lineCap: "round", interactive: false }).addTo(lines);
      }
    });
  }

  /** A pin in the right half of the map writes its label to the left of the dot, so it is never cut off by the edge. */
  function flipPins() {
    const w = host.clientWidth;
    for (const copies of pins) for (const { root, marker } of copies || []) root.classList.toggle("flip", map.latLngToContainerPoint(marker.getLatLng()).x > w * 0.55);
  }
  map.on("moveend zoomend resize", flipPins);

  function fit() {
    if (!points.length) { map.setView([25, 15], 2, { animate: false }); return; }
    const wide = host.clientWidth > 700;
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lon], 4, { animate: false });
      map.panBy([wide ? 60 : 70, 20], { animate: false });                  // the pin sits left of centre and a little low, so its label and the search box clear it
      return;
    }
    const span = lonSpan(points.map(q => q.lon)), lats = points.map(q => q.lat);
    map.fitBounds([[Math.min(...lats), span.west], [Math.max(...lats), span.east]], {
      paddingTopLeft: [wide ? 60 : 30, wide ? 100 : 150], paddingBottomRight: [wide ? 90 : 50, 90], maxZoom: 6, animate: false,  
    });
  }

  return {
    /** view = { places: [{ name, pt: {lat, lon, approx} | null, tier: 0-3, time, day, tip }], sunMs }. Rebuilds the pins when the set of places changed
     *  (and fits them in view), else only updates their text and the shadow, which is what dragging the meeting needs. */
    update(view) {
      const key = view.places.map(p => `${p.name}|${p.pt ? p.pt.lat + "," + p.pt.lon : "-"}`).join(";");
      const changed = key !== built;
      if (changed) { built = key; rebuild(view.places); fit(); }
      view.places.forEach((p, i) => (pins[i] || []).forEach(({ root, tm, dd }) => {
        root.className = `pin t${p.tier}${p.pt && p.pt.approx ? " approx" : ""}`;
        tm.textContent = p.time; dd.textContent = p.day || ""; root.setAttribute("aria-label", `${p.tip || `${p.name}, ${p.time}`}. Show it in other time zones`);
      }));
      flipPins(); sun = sunAt(view.sunMs); redraw();
    },
    fit, redraw,
    zoomIn() { map.zoomIn(); }, zoomOut() { map.zoomOut(); },
    setNight(on) { nightOn = !!on; if (nightOn) night.addTo(map); else map.removeLayer(night); return nightOn; },
    get night() { return nightOn; },
    invalidate() { map.invalidateSize(); },
    get hasPins() { return points.length > 0; },
  };
}
