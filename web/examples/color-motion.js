import { frames, svg, theme } from "../lib/kit.js";

export function colorOrbs() {
  const palette = ["#ff6363", "#f5c542", "#3ecf8e", "#5b8def", "#9b59b6", "#ff6363"];
  const values = palette.join(";");
  const orbs = Array.from({ length: 7 }, (_, i) => {
    const x = 56 + i * 88;
    return `<circle cx="${x}" cy="88" r="${28 + (i % 3) * 4}" fill="${palette[i % 5]}">
              <animate attributeName="fill" values="${values}" dur="${3 + (i % 4) * 0.7}s" begin="${i * 0.25}s" repeatCount="indefinite"/>
            </circle>`;
  }).join("");
  return svg(640, 176, `<rect width="640" height="176" rx="12" fill="#0a0a0f"/>${orbs}`);
}

export function colorField(tick) {
  const cols = 20;
  const rows = 10;
  const cw = 640 / cols;
  const rh = 200 / rows;
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const x = i % cols;
    const y = Math.floor(i / cols);
    const v =
      0.5 + 0.5 * Math.sin(x * 0.4 + tick * 0.35) * Math.cos(y * 0.45 - tick * 0.28) * Math.sin((x + y) * 0.2 + tick * 0.15);
    const hue = (tick * 14 + v * 200 + x * 8) % 360;
    return `<rect x="${x * cw}" y="${y * rh}" width="${cw + 0.5}" height="${rh + 0.5}" fill="hsl(${hue.toFixed(0)},82%,${(32 + v * 36).toFixed(0)}%)"/>`;
  }).join("");
  return svg(640, 200, cells);
}

export default {
  id: "color-motion",
  title: "Color Motion",
  subtitle: "Cycling orbs + the shifting color field",
  group: "Type & color",
  glyph: "colorMotion",
  tag: "live",
  tagColor: "#9b59b6",
  note: "<strong>You should see:</strong> orbs cycling out of sync (SMIL) and a rippling hsl field (1s rebuild).",
  render(state) {
    return frames([colorOrbs(), { id: "field", svg: colorField(state.tick) }]);
  },
  tick(state) {
    const field = document.getElementById("field");
    if (field) field.innerHTML = colorField(state.tick);
  },
};
