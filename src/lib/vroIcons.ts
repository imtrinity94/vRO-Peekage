// Workflow schema icons for vRO Peekage.
// An original icon set drawn for Peekage (simple line glyphs on tiles, circles and diamonds).
// They are deliberately not copies of the Orchestrator client's artwork; only the meaning of each
// item type is kept, so a schema still reads the same way.

const INK = "#3d3530";
const ORANGE = "#c2410c";
const SLATE = "#4f6d8a";
const GREEN = "#2f7d4f";
const AMBER = "#b7791f";
const RED = "#b4321f";

const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">${body}</svg>`;
const g = (color: string, d: string, extra = "") =>
  `<g fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d.split("|").map((p) => `<path d="${p}"/>`).join("")}${extra}</g>`;
const dot = (x: number, y: number, color: string, r = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;

/** Rounded tile with a glyph inside. */
const tile = (color: string, glyph: string, dashed = false) =>
  svg(`<rect x="4" y="4" width="32" height="32" rx="9" fill="#ffffff" stroke="${color}" stroke-width="2"${dashed ? ' stroke-dasharray="4 3"' : ""}/><rect x="4" y="4" width="32" height="32" rx="9" fill="${color}" opacity="0.08"/>${glyph}`);
/** Diamond (decisions) with a glyph inside. */
const diamond = (color: string, glyph: string) =>
  svg(`<path d="M20 3.5 36.5 20 20 36.5 3.5 20Z" fill="#ffffff" stroke="${color}" stroke-width="2" stroke-linejoin="round"/><path d="M20 3.5 36.5 20 20 36.5 3.5 20Z" fill="${color}" opacity="0.1"/>${glyph}`);
/** Filled circle (start / end / exception) with a white glyph. */
const disc = (color: string, glyph: string) => svg(`<circle cx="20" cy="20" r="15.5" fill="${color}"/>${glyph}`);

// Glyphs
const BRACES = "M16.5 12.5c-2.6 0-3 1.6-3 3.4s-.6 3.6-2.5 4.1c1.9.5 2.5 2.3 2.5 4.1s.4 3.4 3 3.4|M23.5 12.5c2.6 0 3 1.6 3 3.4s.6 3.6 2.5 4.1c-1.9.5-2.5 2.3-2.5 4.1s-.4 3.4-3 3.4";
const BOLT = `<path d="M22.5 10.5 14 22h6l-2.5 7.5L26 18h-6z" fill="${ORANGE}" stroke="${ORANGE}" stroke-width="1.6" stroke-linejoin="round"/>`;
const NODES = (c: string) => g(c, "M14 15.5 20 25|M26 15.5 20 25|M14.5 13h11", dot(13, 13, c, 2.6) + dot(27, 13, c, 2.6) + dot(20, 27, c, 2.6));
const CLOCK = (c: string) => g(c, "M20 14.5V20l3.6 2.6", `<circle cx="20" cy="20" r="8.5" fill="none" stroke="${c}" stroke-width="2.4"/>`);
const BELL = (c: string) => g(c, "M13.5 25h13l-1.6-2.4v-4.4a4.9 4.9 0 0 0-9.8 0v4.4z|M18.4 27.8a1.7 1.7 0 0 0 3.2 0");
const LINES = (c: string) => g(c, "M13 14h14|M13 20h14|M13 26h9");
const WARN = (c: string) => g(c, "M20 11.5 29.5 28h-19z|M20 18v4.5", dot(20, 25.2, c, 1.4));
const CROSS = (c: string) => g(c, "M15 15l10 10|M25 15 15 25");
const GLOBE = (c: string) => g(c, "M11.5 20h17|M20 11.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5s1.2-6.1 3.8-8.5", `<circle cx="20" cy="20" r="8.5" fill="none" stroke="${c}" stroke-width="2.2"/>`);
const SHIELD = (c: string) => g(c, "M20 10.5 27.5 13.4v5.8c0 4.9-3.2 8.3-7.5 9.8-4.3-1.5-7.5-4.9-7.5-9.8v-5.8z|M20 15.5v5", dot(20, 24, c, 1.4));

const logIcon = (c: string) => tile(c, LINES(c));
const warnIcon = (c: string) => tile(c, WARN(c));
const errorIcon = (c: string) => tile(c, CROSS(c));
const httpIcon = (up: boolean) => tile(SLATE, GLOBE(SLATE) + g(ORANGE, up ? "M29 9.5v7|M26 12.5l3-3 3 3" : "M29 9.5v7|M26 13.5l3 3 3-3"));

export const VRO_ICONS: Record<string, string> = {
  start: disc(GREEN, `<path d="M17 13.2 26.5 20 17 26.8z" fill="#ffffff" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>`),
  end: disc("#5a5048", `<rect x="14.5" y="14.5" width="11" height="11" rx="2.2" fill="#ffffff"/>`),
  exception: disc(RED, `<path d="M20 12.5v9" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>${dot(20, 26.5, "#ffffff", 1.9)}`),

  "scriptable-task": tile(ORANGE, g(ORANGE, BRACES)),
  action: tile(ORANGE, BOLT),
  workflow: tile(SLATE, NODES(SLATE)),
  "workflow-async": tile(SLATE, NODES(SLATE), true),
  "workflow-schedule": tile(SLATE, CLOCK(SLATE)),
  multiple: tile(SLATE, g(SLATE, "M12 16.5h12v12H12z|M16 12.5h12v12", "")),
  input: tile(INK, g(INK, "M12.5 29c.9-4.8 4.2-7 7.5-7s6.6 2.2 7.5 7", `<circle cx="20" cy="15.5" r="4.2" fill="none" stroke="${INK}" stroke-width="2.4"/>`)),

  condition: diamond(AMBER, g(AMBER, "M16.6 16.3a3.5 3.5 0 1 1 4.9 3.2c-1.1.5-1.5 1.3-1.5 2.6", dot(20, 25.8, AMBER, 1.5))),
  "decision-activity": diamond(AMBER, NODES(AMBER).replace(/r="2.6"/g, 'r="2.1"')),
  switch: diamond(AMBER, g(AMBER, "M20 12.5v6|M20 18.5l-5.5 7|M20 18.5v7.5|M20 18.5l5.5 7")),
  foreach: tile(INK, g(INK, "M27 16.5a7.4 7.4 0 1 0 1 5.5|M27.5 10.5v6h-6")),

  "waiting-timer": tile(INK, CLOCK(INK)),
  sleep: tile(INK, CLOCK(INK)),
  "wait-until-date": tile(INK, g(INK, "M12 14.5h16v14H12z|M12 19h16|M16 11.5v4|M24 11.5v4", dot(16.5, 23.5, INK) + dot(20, 23.5, INK) + dot(23.5, 23.5, INK))),
  "waiting-event": tile(INK, BELL(INK)),
  "wait-custom-event": tile(INK, BELL(INK)),
  "send-custom-event": tile(INK, g(INK, "M11 20 29 12l-6.5 17-3.2-6.4z|M19.3 22.6 29 12")),

  "change-credential": tile(INK, g(INK, "M19 20h11|M26.5 20v4|M29.5 20v3", `<circle cx="15" cy="20" r="4.3" fill="none" stroke="${INK}" stroke-width="2.4"/>`)),
  "increase-counter": tile(INK, g(INK, "M20 13v14|M13 20h14")),
  "decrease-counter": tile(INK, g(INK, "M13 20h14")),

  "system-log": logIcon(INK),
  "server-log": logIcon(INK),
  "system-server-log": logIcon(INK),
  "system-warning": warnIcon(AMBER),
  "server-warning": warnIcon(AMBER),
  "system-server-warning": warnIcon(AMBER),
  "system-error": errorIcon(RED),
  "server-error": errorIcon(RED),
  "system-server-error": errorIcon(RED),

  "http-get": httpIcon(false),
  "http-post": httpIcon(true),

  "error-handler": tile(RED, SHIELD(RED)),
};
