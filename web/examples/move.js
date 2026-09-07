import { FONT, frames, svg, theme } from "../lib/kit.js";

export function slide() {
  return svg(
    640,
    160,
    `<rect width="640" height="160" rx="12" fill="${theme.card}"/>
     <line x1="40" y1="88" x2="600" y2="88" stroke="${theme.faint}" stroke-width="4" stroke-linecap="round"/>
     <g>
       <rect width="48" height="48" rx="12" fill="${theme.accent}"/>
       <text x="24" y="31" text-anchor="middle" ${FONT} font-size="16" font-weight="700" fill="white">A</text>
       <animateTransform attributeName="transform" type="translate" from="40 64" to="560 64" dur="4s" repeatCount="indefinite"/>
     </g>`,
  );
}

export function spin() {
  return svg(
    640,
    160,
    `<rect width="640" height="160" rx="12" fill="${theme.card}"/>
     <g>
       <circle cx="320" cy="88" r="28" fill="${theme.accent2}"/>
       <rect x="308" y="48" width="24" height="12" rx="3" fill="${theme.accent4}"/>
       <animateTransform attributeName="transform" type="rotate" from="0 320 88" to="360 320 88" dur="6s" repeatCount="indefinite"/>
     </g>`,
  );
}

export function bounce() {
  return svg(
    640,
    160,
    `<rect width="640" height="160" rx="12" fill="${theme.card}"/>
     <rect x="36" y="120" width="88" height="8" rx="4" fill="${theme.faint}"/>
     <g>
       <circle r="22" fill="${theme.accent3}"/>
       <text y="6" text-anchor="middle" ${FONT} font-size="14" font-weight="700" fill="white">B</text>
       <animateTransform attributeName="transform" type="translate" values="80,48; 80,98; 80,48" keyTimes="0;0.55;1" dur="1.4s" repeatCount="indefinite"/>
     </g>`,
  );
}

export default {
  id: "move",
  title: "How Things Move",
  subtitle: "Slide, spin, bounce. The basic SVG animation tags",
  group: "Motion",
  glyph: "anatomy",
  tag: "SMIL",
  tagColor: "#f5c542",
  note: "<strong>You should see:</strong> A slides, the disc spins, B bounces. If they move here and not in Raycast, SMIL is the limit.",
  render() {
    return frames([slide(), spin(), bounce()]);
  },
};
