import { FONT, svg, uidFor } from "../lib/kit.js";

export function keycaps() {
  const g = uidFor("key");
  const keys = [
    { x: 40, w: 72, label: "⌘", press: false },
    { x: 122, w: 72, label: "K", press: true },
    { x: 220, w: 88, label: "esc", press: false },
    { x: 318, w: 100, label: "return", press: false },
  ];
  const caps = keys
    .map(
      (k) => `<g transform="translate(${k.x},48)">
         <rect y="4" width="${k.w}" height="56" rx="8" fill="#0a0a0c"/>
         <g>
           <rect width="${k.w}" height="54" rx="8" fill="url(#${g})"/>
           <text x="${k.w / 2}" y="34" text-anchor="middle" ${FONT} font-size="${k.label.length > 1 ? 13 : 20}" fill="#e8e8e8">${k.label}</text>
           ${k.press ? `<animateTransform attributeName="transform" type="translate" values="0,0; 0,3; 0,0" dur="1.6s" repeatCount="indefinite"/>` : ""}
         </g></g>`,
    )
    .join("");
  return svg(
    640,
    160,
    `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0" stop-color="#3a3a3e"/><stop offset="1" stop-color="#2a2a2e"/></linearGradient></defs>
     <rect width="640" height="160" rx="12" fill="#07080a"/>${caps}`,
  );
}

export default {
  id: "keys",
  title: "Keycaps",
  subtitle: "⌘ K · one key presses",
  group: "Motion",
  glyph: "keys",
  tag: "brand",
  tagColor: "#8a8a8a",
  note: "<strong>You should see:</strong> ⌘ K esc return; K presses.",
  render() {
    return `<div class="frame">${keycaps()}</div>`;
  },
};
