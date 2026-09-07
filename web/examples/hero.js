import { FONT, svg, uidFor } from "../lib/kit.js";

export function hero() {
  const g = uidFor("heroRed");
  const stripe = (x, opacity) =>
    `<rect x="${x}" y="-80" width="72" height="420" rx="4" fill="url(#${g})" opacity="${opacity}" transform="rotate(-22 320 40)"/>`;
  return svg(
    640,
    360,
    `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#ff5757"/><stop offset="1" stop-color="#a1131a"/></linearGradient></defs>
     <rect width="640" height="360" fill="#07080a"/>
     <g>
       ${stripe(188, 0.55)}${stripe(268, 0.85)}${stripe(348, 1)}
       <animateTransform attributeName="transform" type="translate" values="-18,0; 18,0; -18,0" dur="10s" repeatCount="indefinite"/>
     </g>
     <rect x="70" y="168" width="500" height="168" rx="12" fill="#101111" stroke="#242728"/>
     <rect x="86" y="184" width="468" height="36" rx="8" fill="#18191b"/>
     <text x="128" y="207" ${FONT} font-size="13" fill="#6b6e73">Search for apps and commands…</text>
     <rect x="86" y="232" width="4" height="28" rx="2" fill="#ff5757"/>
     <text x="102" y="252" ${FONT} font-size="13" fill="#e8e8e8">Store</text>
     <text x="102" y="284" ${FONT} font-size="13" fill="#8a8a8a">Clipboard History</text>
     <text x="102" y="316" ${FONT} font-size="13" fill="#8a8a8a">Window Management</text>`,
  );
}

export default {
  id: "hero",
  title: "Raycast Home",
  subtitle: "The red diagonal hero stripes + command bar",
  group: "Motion",
  glyph: "hero",
  tag: "brand",
  tagColor: "#ff5757",
  note: "<strong>You should see:</strong> three diagonal coral→maroon ribbons drifting, plus a dark command bar.",
  render() {
    return `<div class="frame">${hero()}</div>`;
  },
};
