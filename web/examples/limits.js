import { FONT, PHOTO, svg, uidFor } from "../lib/kit.js";

const PASS = "#27ae60";
const FAIL = "#c0392b";

export function probes() {
  const g = uidFor("grad");
  const cls = uidFor("probe");
  const hex = uidFor("hexp");
  const hue = uidFor("hue");
  const inner = svg(100, 40, `<rect width="100" height="40" rx="6" fill="${PASS}"/>`);
  const nestedUri = `data:image/svg+xml;base64,${btoa(inner)}`;
  const items = [
    {
      title: "HTML inside SVG",
      note: "In a browser this should be a green bar. In Raycast it stays red.",
      svg: svg(
        520,
        56,
        `<rect width="520" height="56" rx="8" fill="${FAIL}"/>
         <text x="260" y="34" text-anchor="middle" fill="white" font-size="15" ${FONT}>foreignObject NOT rendered</text>
         <foreignObject x="0" y="0" width="520" height="56">
           <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;background:${PASS};border-radius:8px;color:white;font:15px -apple-system;text-align:center;line-height:56px;">foreignObject + HTML/CSS rendered</div>
         </foreignObject>`,
      ),
    },
    {
      title: "CSS style",
      note: "Green if a stylesheet engine exists.",
      svg: svg(
        520,
        40,
        `<style>.${cls} { fill: ${PASS}; }</style>
         <rect class="${cls}" width="520" height="40" rx="8" fill="${FAIL}"/>
         <text x="260" y="26" text-anchor="middle" fill="white" font-size="14" ${FONT}>green = CSS applied</text>`,
      ),
    },
    {
      title: "Gradient",
      note: "Red-to-green sweep.",
      svg: svg(
        520,
        32,
        `<defs><linearGradient id="${g}"><stop offset="0" stop-color="${FAIL}"/><stop offset="1" stop-color="${PASS}"/></linearGradient></defs>
         <rect width="520" height="32" rx="8" fill="url(#${g})"/>`,
      ),
    },
    {
      title: "SVG animation",
      note: "The dot should sweep forever.",
      svg: svg(
        520,
        40,
        `<line x1="10" y1="20" x2="510" y2="20" stroke="#666" stroke-width="2" stroke-dasharray="4 4"/>
         <circle cy="20" r="9" fill="${PASS}"><animate attributeName="cx" from="15" to="505" dur="2s" repeatCount="indefinite"/></circle>`,
      ),
    },
    {
      title: "Remote image href",
      note: "Browser fetches https. Left should show the GitHub favicon. Raycast stays red.",
      svg: svg(
        420,
        72,
        `<rect width="200" height="72" rx="8" fill="${FAIL}"/>
         <image href="https://github.githubassets.com/favicons/favicon.png" x="68" y="4" width="64" height="64"/>
         <text x="100" y="66" text-anchor="middle" fill="white" font-size="10" ${FONT}>remote href</text>
         <rect x="220" width="200" height="72" rx="8" fill="${PASS}"/>
         <image href="${PHOTO}" x="252" y="4" width="136" height="64" preserveAspectRatio="xMidYMid slice"/>
         <text x="320" y="66" text-anchor="middle" fill="white" font-size="10" ${FONT}>Covadonga</text>`,
      ),
    },
    {
      title: "Crop and rotate a photo",
      note: "Hex-cropped, tilted lakes. Works here. Often ignored as a markdown image in Raycast.",
      svg: svg(
        220,
        140,
        `<defs><clipPath id="${hex}"><polygon points="110,8 200,48 200,100 110,132 20,100 20,48"/></clipPath></defs>
         <rect width="220" height="140" fill="#111"/>
         <g clip-path="url(#${hex})">
           <image href="${PHOTO}" x="10" y="10" width="200" height="120" transform="rotate(-12 110 70)"/>
         </g>`,
      ),
    },
    {
      title: "Color filter on a photo",
      note: "Hue-shifted lakes means SVG filters apply to photos.",
      svg: svg(
        200,
        120,
        `<defs><filter id="${hue}"><feColorMatrix type="hueRotate" values="140"/><feColorMatrix type="saturate" values="1.8"/></filter></defs>
         <image href="${PHOTO}" x="0" y="0" width="200" height="120" preserveAspectRatio="xMidYMid slice" filter="url(#${hue})"/>`,
      ),
    },
    {
      title: "SVG inside SVG",
      note: "Green inner rect means one SVG can load another encoded SVG.",
      svg: svg(
        200,
        48,
        `<rect width="200" height="48" rx="8" fill="${FAIL}"/>
         <image href="${nestedUri}" x="50" y="4" width="100" height="40"/>`,
      ),
    },
    {
      title: "Blur and drop shadow",
      note: "Sharp, blurred, and shadowed means filters work.",
      svg: (() => {
        const blur = uidFor("b");
        const shadow = uidFor("s");
        return svg(
          260,
          72,
          `<defs>
             <filter id="${blur}"><feGaussianBlur stdDeviation="4"/></filter>
             <filter id="${shadow}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="3" dy="3" stdDeviation="3" flood-color="black" flood-opacity="0.6"/></filter>
           </defs>
           <circle cx="40" cy="36" r="20" fill="${PASS}"/>
           <circle cx="130" cy="36" r="20" fill="${PASS}" filter="url(#${blur})"/>
           <circle cx="220" cy="36" r="20" fill="${PASS}" filter="url(#${shadow})"/>`,
        );
      })(),
    },
    {
      title: "Crop to a shape",
      note: "A green circle means the square was cropped.",
      svg: (() => {
        const c = uidFor("c");
        return svg(
          80,
          80,
          `<defs><clipPath id="${c}"><circle cx="40" cy="40" r="36"/></clipPath></defs>
           <rect width="80" height="80" fill="${PASS}" clip-path="url(#${c})"/>`,
        );
      })(),
    },
    {
      title: "Type: weights, italics, spacing, emoji, text on a curve",
      note: "Check bold, italic, letter spacing, emoji, and text along an arc.",
      svg: (() => {
        const arc = uidFor("arc");
        return svg(
          520,
          100,
          `<text x="10" y="24" font-size="16" ${FONT} fill="#aaaaaa">
             <tspan font-weight="700">bold</tspan>
             <tspan dx="12" font-style="italic">italic</tspan>
             <tspan dx="12" letter-spacing="6">s p a c e d</tspan>
             <tspan dx="12">emoji: 🚀</tspan>
           </text>
           <defs><path id="${arc}" d="M 20 90 Q 260 30 500 90"/></defs>
           <text font-size="15" ${FONT} fill="${PASS}"><textPath href="#${arc}">this text should follow a curved path across the width of the image</textPath></text>`,
        );
      })(),
    },
    {
      title: "Reuse a defined shape",
      note: "Five green stars means referencing a defined shape works.",
      svg: (() => {
        const star = uidFor("star");
        return svg(
          240,
          40,
          `<defs><path id="${star}" d="M20 2 L25 15 L38 15 L28 24 L32 37 L20 29 L8 37 L12 24 L2 15 L15 15 Z" fill="${PASS}"/></defs>
           ${[0, 1, 2, 3, 4].map((i) => `<use href="#${star}" x="${i * 44}" y="0"/>`).join("")}`,
        );
      })(),
    },
    {
      title: "Dark mode CSS query",
      note: "Green means dark was detected. Red means the query is ignored (Raycast ignores it).",
      svg: (() => {
        const dm = uidFor("dm");
        return svg(
          520,
          32,
          `<style>@media (prefers-color-scheme: dark) { .${dm} { fill: ${PASS}; } }</style>
           <rect class="${dm}" width="520" height="32" rx="8" fill="${FAIL}"/>
           <text x="260" y="21" text-anchor="middle" fill="white" font-size="13" ${FONT}>green = dark detected, red = light or query ignored</text>`,
        );
      })(),
    },
    {
      title: "Blend modes",
      note: "New colors where circles overlap means blend modes work.",
      svg: svg(
        200,
        80,
        `<g style="isolation:isolate">
           <circle cx="70" cy="40" r="34" fill="#e74c3c" style="mix-blend-mode:screen"/>
           <circle cx="100" cy="40" r="34" fill="#27ae60" style="mix-blend-mode:screen"/>
           <circle cx="130" cy="40" r="34" fill="#2980b9" style="mix-blend-mode:screen"/>
         </g>`,
      ),
    },
  ];
  return items
    .map((p) => `<div class="probe"><h3>${p.title}</h3><p>${p.note}</p><div class="frame">${p.svg}</div></div>`)
    .join("");
}

export default {
  id: "limits",
  wide: true,
  render() {
    return probes();
  },
};
