/* A calendar file for the meeting. One event, written in UTC, so every calendar shows it in its owner's own zone and the daylight
 * saving of each person is the calendar's job, not ours. The description carries each place's own wording (9:00 am EST...) for the
 * reader who wants to check. Not recurring: a weekly rule written in UTC would drift against a place that changes its clocks, and
 * a correct one needs time zone definitions inside the file; see the clock-change watch on the page for the weekly case. */

const pad = n => String(n).padStart(2, "0");
export const utcStamp = ms => { const d = new Date(ms); return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`; };

/** RFC 5545 text escaping: backslash, semicolon, comma and line breaks. */
export const esc = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Lines may not pass 75 octets: fold with CRLF + one space, never inside a UTF-8 character. */
export function fold(line) {
  const enc = new TextEncoder(), out = [];
  let cur = "", n = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; n = 0; }
    cur += ch; n += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}

/** Only http(s) links go in the file; anything else is dropped. */
const safeUrl = u => { try { const x = new URL(u); return x.protocol === "https:" || x.protocol === "http:" ? x.href : ""; } catch { return ""; } };

export function buildIcs({ title, startMs, durMin, description = "", url = "", uid, now = Date.now() }) {
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Samesun//Meeting planner//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid || `${utcStamp(startMs)}-${Math.abs(hash(title + startMs))}@samesun`}`,
    `DTSTAMP:${utcStamp(now)}`,
    `DTSTART:${utcStamp(startMs)}`,
    `DTEND:${utcStamp(startMs + durMin * 60000)}`,
    `SUMMARY:${esc(title)}`,
    description ? `DESCRIPTION:${esc(description)}` : null,
    safeUrl(url) ? `URL:${esc(safeUrl(url))}` : null,
    "END:VEVENT", "END:VCALENDAR",
  ].filter(Boolean);
  return lines.map(fold).join("\r\n") + "\r\n";
}

function hash(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }
