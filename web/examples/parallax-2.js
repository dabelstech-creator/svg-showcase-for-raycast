import { FONT, svg, theme } from "../lib/kit.js";

function scroll(dur, span, body) {
  return `<g>${body}<g transform="translate(${span},0)">${body}</g>
    <animateTransform attributeName="transform" type="translate" from="0 0" to="${-span} 0" dur="${dur}" repeatCount="indefinite"/></g>`;
}

export function parallax2() {
  const strip = (y, h, color, count, gap) =>
    Array.from({ length: count }, (_, i) => `<rect x="${16 + i * gap}" y="${y}" width="${gap - 12}" height="${h}" rx="8" fill="${color}"/>`).join("");
  return svg(
    640,
    280,
    `<rect width="640" height="280" fill="${theme.card}"/>
     ${scroll("20s", 640, `${strip(48, 48, theme.accent2, 6, 110)}<text x="24" y="78" ${FONT} font-size="12" fill="white">FAR 20s</text>`)}
     ${scroll("10s", 640, `${strip(118, 56, theme.accent3, 5, 130)}<text x="24" y="152" ${FONT} font-size="12" fill="white">MID 10s</text>`)}
     ${scroll("5s", 640, `${strip(196, 64, theme.accent, 4, 160)}<text x="24" y="234" ${FONT} font-size="12" fill="white">NEAR 5s</text>`)}`,
  );
}

export default {
  id: "p2",
  title: "Parallax 2",
  subtitle: "Basic: three strips, 20s / 10s / 5s",
  group: "Motion",
  glyph: "parallax",
  tag: "basic",
  tagColor: "#3ecf8e",
  note: "<strong>You should see:</strong> FAR / MID / NEAR strips, near fastest.",
  render() {
    return `<div class="frame">${parallax2()}</div>`;
  },
};
