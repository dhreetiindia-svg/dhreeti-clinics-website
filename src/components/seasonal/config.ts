/** Quick disable: set enabled to false. */
export const SEASON = {
  enabled: true,
  start: { month: 12, day: 15 },
  end: { month: 1, day: 7 },
};
export const HIDE_KEY = "dhreeti-season-hidden";
export const NUDGE_KEY = "dhreeti-season-nudged";

export const seasonId = (d = new Date()) =>
  String(d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear());

/** Testing: add ?season=on or ?season=off to any URL. */
export function isSeasonActive(d = new Date()) {
  if (!SEASON.enabled) return false;
  const q = new URLSearchParams(window.location.search).get("season");
  if (q === "on") return true;
  if (q === "off") return false;
  const md = (d.getMonth() + 1) * 100 + d.getDate();
  const { start, end } = SEASON;
  return md >= start.month * 100 + start.day || md <= end.month * 100 + end.day;
}

export const store = {
  get(s: "localStorage" | "sessionStorage", k: string) {
    try { return window[s].getItem(k); } catch { return null; }
  },
  set(s: "localStorage" | "sessionStorage", k: string, v: string) {
    try { window[s].setItem(k, v); } catch { /* storage blocked */ }
  },
};
