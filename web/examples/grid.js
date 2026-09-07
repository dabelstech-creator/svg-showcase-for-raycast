import { svg, theme } from "../lib/kit.js";

export function tile(seed) {
  const size = 48;
  const c = 24;
  const hues = [theme.accent, theme.accent2, theme.accent3, theme.accent4, theme.text];
  const kind = seed % 5;
  let art = "";
  if (kind === 0) art = [16, 11, 6].map((r, i) => `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${hues[i]}" stroke-width="2"/>`).join("");
  else if (kind === 1)
    art = Array.from({ length: 5 }, (_, i) => {
      const h = 10 + ((seed * 7 + i * 13) % 22);
      return `<rect x="${8 + i * 7}" y="${size - 8 - h}" width="5" height="${h}" rx="1" fill="${hues[i % 5]}"/>`;
    }).join("");
  else if (kind === 2) art = `<polygon points="${c},8 ${size - 8},${size - 10} 8,${size - 10}" fill="${hues[seed % 5]}"/>`;
  else if (kind === 3)
    art = `<circle cx="18" cy="20" r="8" fill="${theme.accent}"/><circle cx="30" cy="20" r="8" fill="${theme.accent2}"/><circle cx="24" cy="30" r="8" fill="${theme.accent3}"/>`;
  else
    art = Array.from({ length: 9 }, (_, i) =>
      (i + seed) % 3 !== 0
        ? `<rect x="${8 + (i % 3) * 12}" y="${8 + Math.floor(i / 3) * 12}" width="9" height="9" rx="2" fill="${hues[(i + seed) % 5]}"/>`
        : "",
    ).join("");
  return svg(size, size, `<rect width="${size}" height="${size}" rx="10" fill="${theme.card}"/>${art}`);
}

export default {
  id: "grid",
  title: "Icon Grid",
  subtitle: "12 generated tiles that stay still",
  group: "Images & limits",
  glyph: "grid",
  note: "<strong>You should see:</strong> 12 static tiles. They do not pulse.",
  render() {
    return `<div class="grid-tiles">${Array.from({ length: 12 }, (_, i) => tile(i + 2)).join("")}</div>`;
  },
};
