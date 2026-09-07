import { FONT, contrastInk, frames, svg, theme } from "../lib/kit.js";

export function tokens() {
  const list = [
    ["text", theme.text],
    ["muted", theme.muted],
    ["card", theme.card],
    ["accent", theme.accent],
    ["blue", theme.accent2],
    ["green", theme.accent3],
    ["gold", theme.accent4],
  ];
  const sw = 82;
  return svg(
    list.length * sw,
    118,
    list
      .map(([name, hex], i) => {
        const x = i * sw;
        const ink = contrastInk(hex);
        return `<rect x="${x}" y="0" width="${sw}" height="78" fill="${hex}"/>
                <text x="${x + sw / 2}" y="44" text-anchor="middle" ${FONT} font-size="13" font-weight="700" fill="${ink}">${name[0].toUpperCase()}</text>
                <text x="${x + sw / 2}" y="98" text-anchor="middle" ${FONT} font-size="10" fill="${theme.muted}">${hex}</text>`;
      })
      .join(""),
  );
}

export function ramp() {
  const sw = 72;
  return svg(
    theme.cell.length * sw,
    64,
    theme.cell
      .map(
        (hex, i) =>
          `<rect x="${i * sw}" y="0" width="${sw}" height="64" fill="${hex}"/>
           <text x="${i * sw + sw / 2}" y="38" text-anchor="middle" ${FONT} font-size="16" font-weight="700" fill="${contrastInk(hex)}">${i}</text>`,
      )
      .join(""),
  );
}

export function contrastBoard() {
  const grounds = [theme.accent, theme.accent2, theme.accent3, theme.accent4, theme.text, theme.card];
  return svg(
    600,
    grounds.length * 36,
    grounds
      .map((bg, i) => {
        const y = i * 36;
        const ink = contrastInk(bg);
        return `<rect x="0" y="${y}" width="600" height="36" fill="${bg}"/>
                <text x="16" y="${y + 24}" ${FONT} font-size="14" font-weight="600" fill="${ink}">${bg}  ·  The quick brown fox</text>
                <text x="584" y="${y + 24}" text-anchor="end" ${FONT} font-size="14" fill="${ink}">Aa</text>`;
      })
      .join(""),
  );
}

export default {
  id: "colors",
  title: "Colors",
  subtitle: "Token swatches with letters, heatmap ramp, contrast",
  group: "Type & color",
  glyph: "color",
  note: "<strong>You should see:</strong> letter-on-chip colors, a pale-to-deep red scale labeled 0-4, contrast bands with readable text.",
  render() {
    return frames([tokens(), ramp(), contrastBoard()]);
  },
};
