import { FONT, svg, theme } from "./kit.js";

const marks = {
  parallax: `<rect x="3" y="8" width="26" height="16" rx="3" fill="${theme.accent2}" opacity="0.35"/><polygon points="4,22 12,12 18,16 28,8 28,22" fill="${theme.accent3}"/>`,
  trippy: `<circle cx="16" cy="16" r="11" fill="none" stroke="${theme.accent}" stroke-width="2" stroke-dasharray="4 3"/><circle cx="16" cy="16" r="5" fill="${theme.accent4}"/>`,
  image: `<rect x="5" y="7" width="22" height="18" rx="3" fill="${theme.card}" stroke="${theme.accent2}" stroke-width="2"/><circle cx="12" cy="14" r="3" fill="${theme.accent}"/>`,
  grid: `<rect x="6" y="6" width="8" height="8" rx="2" fill="${theme.accent2}"/><rect x="18" y="6" width="8" height="8" rx="2" fill="${theme.accent3}"/><rect x="6" y="18" width="8" height="8" rx="2" fill="${theme.accent4}"/><rect x="18" y="18" width="8" height="8" rx="2" fill="${theme.accent}"/>`,
  limits: `<rect x="5" y="14" width="22" height="6" rx="3" fill="#c0392b"/><rect x="5" y="14" width="11" height="6" rx="3" fill="#27ae60"/>`,
  watch: `<circle cx="16" cy="16" r="11" fill="none" stroke="${theme.text}" stroke-width="2"/><line x1="16" y1="16" x2="16" y2="9" stroke="${theme.accent}" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="16" x2="22" y2="16" stroke="${theme.accent2}" stroke-width="1.5" stroke-linecap="round"/>`,
  graphs: `<rect x="6" y="16" width="5" height="10" fill="${theme.accent2}"/><rect x="14" y="10" width="5" height="16" fill="${theme.accent3}"/><rect x="22" y="6" width="5" height="20" fill="${theme.accent}"/>`,
  type: `<text x="16" y="22" text-anchor="middle" ${FONT} font-size="18" font-weight="700" fill="${theme.text}">A</text>`,
  color: `<rect x="5" y="8" width="8" height="16" fill="${theme.accent}"/><rect x="13" y="8" width="8" height="16" fill="${theme.accent2}"/><rect x="21" y="8" width="6" height="16" fill="${theme.accent3}"/>`,
  intro: `<circle cx="16" cy="16" r="10" fill="none" stroke="${theme.accent}" stroke-width="2"/><text x="16" y="20" text-anchor="middle" ${FONT} font-size="12" font-weight="700" fill="${theme.accent}">?</text>`,
  anatomy: `<rect x="6" y="14" width="20" height="6" rx="3" fill="${theme.faint}"/><circle cx="10" cy="17" r="5" fill="${theme.accent}"/>`,
  hero: `<rect x="8" y="4" width="5" height="24" fill="#ff5757" transform="rotate(-20 10 16)"/><rect x="15" y="4" width="5" height="24" fill="#e23a3a" transform="rotate(-20 17 16)"/><rect x="22" y="4" width="5" height="24" fill="#a1131a" transform="rotate(-20 24 16)"/>`,
  stroke: `<path d="M6 22 C12 6, 20 26, 26 10" fill="none" stroke="${theme.accent}" stroke-width="2.5" stroke-linecap="round"/>`,
  keys: `<rect x="5" y="10" width="10" height="12" rx="2" fill="${theme.faint}"/><rect x="17" y="10" width="10" height="12" rx="2" fill="${theme.card}" stroke="${theme.muted}"/>`,
  colorMotion: `<circle cx="9" cy="16" r="6" fill="${theme.accent}"/><circle cx="16" cy="16" r="6" fill="${theme.accent4}"/><circle cx="23" cy="16" r="6" fill="${theme.accent2}"/>`,
  form: `<rect x="6" y="8" width="20" height="6" rx="2" fill="${theme.faint}"/><rect x="6" y="16" width="14" height="6" rx="2" fill="${theme.accent}"/><rect x="22" y="16" width="4" height="6" rx="1" fill="${theme.accent2}"/>`,
  space: `<polygon points="16,6 26,12 26,22 16,28 6,22 6,12" fill="none" stroke="${theme.accent2}" stroke-width="1.6"/><polygon points="16,10 22,14 16,18 10,14" fill="${theme.accent}"/>`,
};

export function glyph(kind) {
  return svg(32, 32, marks[kind] || marks.intro);
}
