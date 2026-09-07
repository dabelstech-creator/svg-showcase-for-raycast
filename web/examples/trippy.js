import { svg, theme } from "../lib/kit.js";

export function trippy() {
  const colors = [theme.accent, theme.accent2, theme.accent3, theme.accent4];
  const rings = Array.from({ length: 10 }, (_, i) => {
    const r = 24 + i * 26;
    const dash = 16 + (i % 3) * 8;
    return `<circle cx="320" cy="140" r="${r}" fill="none" stroke="${colors[i % 4]}" stroke-width="2" stroke-dasharray="${dash} ${dash}" opacity="0.7">
      <animate attributeName="stroke-dashoffset" from="0" to="${-dash * 2}" dur="${4 + i * 0.35}s" repeatCount="indefinite"/>
      <animateTransform attributeName="transform" type="rotate" from="0 320 140" to="${i % 2 ? -360 : 360} 320 140" dur="${18 + i}s" repeatCount="indefinite"/>
    </circle>`;
  }).join("");
  return svg(
    640,
    280,
    `<rect width="640" height="280" fill="#05060c"/>${rings}
     <rect x="260" y="80" width="120" height="120" fill="none" stroke="${theme.accent4}" stroke-width="1.5" opacity="0.5">
       <animateTransform attributeName="transform" type="rotate" from="0 320 140" to="360 320 140" dur="10s" repeatCount="indefinite"/>
     </rect>`,
  );
}

export default {
  id: "trippy",
  title: "Trippy",
  subtitle: "SMIL rings and dashes, no rebuild",
  group: "Motion",
  glyph: "trippy",
  tag: "SMIL",
  tagColor: "#ff6363",
  note: "<strong>You should see:</strong> spinning dashed rings and a rotating square.",
  render() {
    return `<div class="frame">${trippy()}</div>`;
  },
};
