/* Small line icons drawn as SVG from path data (no innerHTML, no images). The faces say how someone's hour is for a meeting:
 * happy (working hours), content (early or evening), tired (very early or late), asleep (night). The routines override them:
 * a school run, dinner or a child's bedtime shows its own icon instead. */
const SVG_NS = "http://www.w3.org/2000/svg";
const FACE = "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z";
export const ICONS = {
  sun: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"],
  moon: ["M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"],
  sunrise: ["M17 18a5 5 0 0 0-10 0", "M12 3v6M9 6l3-3 3 3", "M2 18h20M4.9 11.1l1.4 1.4M19.1 11.1l-1.4 1.4"],
  sunset: ["M17 18a5 5 0 0 0-10 0", "M12 9V3M9 6l3 3 3-3", "M2 18h20M4.9 11.1l1.4 1.4M19.1 11.1l-1.4 1.4"],
  school: ["M22 10 12 5 2 10l10 5 10-5z", "M6 12v5c3 2.5 9 2.5 12 0v-5"],
  dinner: ["M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 11v10", "M17 3c-2 2-2.5 5-2.5 8H17v10"],
  bed: ["M2 19V8M2 15h20v4M22 19v-6a3 3 0 0 0-3-3h-8v5", "M6.5 12.5h.01"],
  star: ["M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"],
  happy: [FACE, "M9 10h.01M15 10h.01", "M8.5 14.5a4.5 4.5 0 0 0 7 0"],
  content: [FACE, "M9 10h.01M15 10h.01", "M9.5 15c1.6.9 3.4.9 5 0"],
  tired: [FACE, "M8 10h2M14 10h2", "M10.5 16a1.5 2 0 1 0 3 0 1.5 2 0 1 0-3 0"],
  asleep: [FACE, "M8 10.5c.8.9 1.7.9 2.5 0M13.5 10.5c.8.9 1.7.9 2.5 0", "M10.5 15.5h3", "M17 2.5h3.5l-3.5 4h3.5"],
};
/** Which face (or routine icon) for how someone's hour is: tier 0 working, 1 early or evening, 2 very early or late, 3 night. */
export const moodOf = (tier, routine = "") => (routine && ICONS[routine] ? routine : ["happy", "content", "tired", "asleep"][tier] || "content");
export function icon(name, cls = "ic") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", cls); svg.setAttribute("aria-hidden", "true");
  for (const d of ICONS[name] || ICONS.sun) { const p = document.createElementNS(SVG_NS, "path"); p.setAttribute("d", d); svg.append(p); }
  return svg;
}
