import { FONT, frames, svg, theme, uidFor } from "../lib/kit.js";

export function typeSpecimen() {
  return svg(
    600,
    220,
    `<rect width="600" height="220" rx="16" fill="${theme.card}"/>
     <text x="28" y="118" ${FONT} font-size="96" font-weight="700" fill="${theme.text}">Aa</text>
     <text x="200" y="52" ${FONT} font-size="13" fill="${theme.muted}">weights · styles · tracking</text>
     <text x="200" y="84" ${FONT} font-size="22" fill="${theme.text}">Regular 22</text>
     <text x="200" y="116" ${FONT} font-size="22" font-weight="700" fill="${theme.text}">Bold 22</text>
     <text x="200" y="148" ${FONT} font-size="22" font-style="italic" fill="${theme.text}">Italic 22</text>
     <text x="200" y="186" ${FONT} font-size="16" letter-spacing="5" fill="${theme.muted}">S P A C E D</text>
     <text x="430" y="100" ${FONT} font-size="14" fill="${theme.accent}">accent</text>
     <text x="430" y="128" ${FONT} font-size="14" fill="${theme.accent2}">accent 2</text>
     <text x="430" y="156" ${FONT} font-size="14" fill="${theme.accent3}">accent 3</text>
     <text x="430" y="184" ${FONT} font-size="14" fill="${theme.accent4}">accent 4</text>`,
  );
}

export function avatars() {
  const letters = "ABCDEFGH".split("");
  const colors = [theme.accent, theme.accent2, theme.accent3, theme.accent4, "#9b59b6", "#1abc9c", "#e67e22", "#3498db"];
  const size = 64;
  const gap = 10;
  return svg(
    letters.length * (size + gap) - gap,
    size,
    letters
      .map(
        (L, i) =>
          `<rect x="${i * (size + gap)}" y="0" width="${size}" height="${size}" rx="16" fill="${colors[i]}"/>
           <text x="${i * (size + gap) + size / 2}" y="${size / 2 + 10}" text-anchor="middle" ${FONT} font-size="28" font-weight="700" fill="white">${L}</text>`,
      )
      .join(""),
  );
}

export function alphabet() {
  return svg(
    600,
    56,
    `<rect width="600" height="56" rx="10" fill="${theme.card}"/>
     <text x="300" y="36" text-anchor="middle" ${FONT} font-size="18" fill="${theme.text}">ABCDEFGHIJKLMNOPQRSTUVWXYZ</text>`,
  );
}

export function curvedType() {
  const pid = uidFor("arc");
  return svg(
    600,
    90,
    `<rect width="600" height="90" rx="10" fill="${theme.card}"/>
     <defs><path id="${pid}" d="M 40 70 Q 300 10 560 70"/></defs>
     <text font-size="16" ${FONT} fill="${theme.accent}"><textPath href="#${pid}">letters following a curve</textPath></text>`,
  );
}

export default {
  id: "letters",
  title: "Letters",
  subtitle: "Specimen, letter avatars, alphabet, textPath",
  group: "Type & color",
  glyph: "type",
  note: "<strong>In the browser you should see:</strong> bold looks heavier than regular, italic leans, spaced letters, colored words, avatars A-H, alphabet, text on a curve.",
  render() {
    return frames([typeSpecimen(), avatars(), alphabet(), curvedType()]);
  },
};
