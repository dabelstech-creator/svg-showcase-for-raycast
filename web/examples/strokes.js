import { FONT, frames, svg, theme } from "../lib/kit.js";

export function strokeDraw() {
  const d = "M 40 90 C 120 20, 200 160, 280 70 S 440 20, 520 100 S 580 140, 600 80";
  return svg(
    640,
    160,
    `<rect width="640" height="160" rx="12" fill="${theme.card}"/>
     <path d="${d}" fill="none" stroke="${theme.track}" stroke-width="10" stroke-linecap="round"/>
     <path d="${d}" fill="none" stroke="${theme.accent}" stroke-width="10" stroke-linecap="round" stroke-dasharray="720" stroke-dashoffset="720">
       <animate attributeName="stroke-dashoffset" from="720" to="0" dur="3.2s" repeatCount="indefinite"/>
     </path>`,
  );
}

export function strokeCaps() {
  const caps = ["butt", "round", "square"];
  const rows = caps
    .map((cap, i) => {
      const y = 40 + i * 40;
      return `<text x="24" y="${y + 5}" ${FONT} font-size="12" fill="${theme.muted}">${cap}</text>
              <line x1="100" y1="${y}" x2="280" y2="${y}" stroke="${theme.accent2}" stroke-width="14" stroke-linecap="${cap}"/>
              <line x1="320" y1="${y}" x2="560" y2="${y}" stroke="${theme.accent}" stroke-width="8" stroke-dasharray="18 14" stroke-linecap="${cap}"/>`;
    })
    .join("");
  return svg(640, 150, `<rect width="640" height="150" rx="12" fill="${theme.card}"/>${rows}`);
}

export default {
  id: "strokes",
  title: "Strokes",
  subtitle: "A line that draws itself · caps and dashes",
  group: "Motion",
  glyph: "stroke",
  tag: "SMIL",
  tagColor: "#ff6363",
  note: "<strong>You should see:</strong> a red signature drawing itself; three different line caps.",
  render() {
    return frames([strokeDraw(), strokeCaps()]);
  },
};
